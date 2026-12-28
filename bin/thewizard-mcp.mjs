#!/usr/bin/env node
import { handleJsonRpcMessage, SERVER_INFO, TOOLS } from "../src/server.mjs";

const argv = process.argv.slice(2);
if (argv.includes("--version") || argv.includes("-v")) {
  process.stdout.write(`${SERVER_INFO.name} v${SERVER_INFO.version}\n`);
  process.exit(0);
}
if (argv.includes("--help") || argv.includes("-h")) {
  process.stdout.write(
    [
      `${SERVER_INFO.name} v${SERVER_INFO.version}`,
      "Zero-dependency stdio Model Context Protocol (MCP) server by TheWizard Studio (https://thewizardapps.com).",
      "",
      "Supported transports:",
      "  - Standard MCP newline-delimited JSON-RPC 2.0 (2024-11-05 / 2025-03-26)",
      "  - Content-Length header framed JSON-RPC 2.0",
      "",
      `Tools exposed (${TOOLS.length}):`,
      ...TOOLS.map((t) => `  - ${t.name}: ${t.description.slice(0, 96)}...`),
      "",
      "Usage:",
      "  npx -y github:TheWizardaaps/thewizard-mcp-server",
      "",
    ].join("\n")
  );
  process.exit(0);
}

let buffer = Buffer.alloc(0);
let dispatchChain = Promise.resolve();

function writeResponse(responseObj, framing) {
  if (responseObj === null || responseObj === undefined) return;
  const serialized = JSON.stringify(responseObj);
  if (framing === "content-length") {
    const byteLen = Buffer.byteLength(serialized, "utf8");
    process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${serialized}`);
  } else {
    process.stdout.write(`${serialized}\n`);
  }
}

async function processRawJson(rawJson, framing) {
  let parsed;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    writeResponse(
      {
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32700,
          message: `Parse error: ${err instanceof Error ? err.message : "invalid JSON"}`,
        },
      },
      framing
    );
    return;
  }

  if (Array.isArray(parsed)) {
    if (parsed.length === 0) {
      writeResponse(
        {
          jsonrpc: "2.0",
          id: null,
          error: { code: -32600, message: "Invalid Request: empty batch." },
        },
        framing
      );
      return;
    }
    const resolved = await Promise.all(parsed.map((item) => handleJsonRpcMessage(item)));
    const responses = resolved.filter(Boolean);
    if (responses.length > 0) {
      writeResponse(responses, framing);
    }
    return;
  }

  const response = await handleJsonRpcMessage(parsed);
  if (response) {
    writeResponse(response, framing);
  }
}

function dispatchRawJson(rawJson, framing) {
  dispatchChain = dispatchChain
    .then(() => processRawJson(rawJson, framing))
    .catch((err) => {
      writeResponse(
        {
          jsonrpc: "2.0",
          id: null,
          error: {
            code: -32603,
            message: err instanceof Error ? err.message : "Internal stdio dispatch error",
          },
        },
        framing
      );
    });
}

function drainBuffer(flushTrailing = false) {
  while (buffer.length > 0) {
    // Strip leading CR/LF/whitespace before inspecting next frame header
    let ws = 0;
    while (
      ws < buffer.length &&
      (buffer[ws] === 0x0d || buffer[ws] === 0x0a || buffer[ws] === 0x20 || buffer[ws] === 0x09)
    ) {
      ws++;
    }
    if (ws > 0) {
      buffer = buffer.subarray(ws);
    }
    if (buffer.length === 0) break;

    const firstByte = buffer[0];
    // JSON object '{' (0x7b) or array '[' (0x5b) => newline-delimited JSON-RPC
    if (firstByte !== 0x7b && firstByte !== 0x5b) {
      const preview = buffer.subarray(0, Math.min(buffer.length, 32)).toString("ascii");
      if ("content-length:".startsWith(preview.toLowerCase()) && preview.length < 15 && !flushTrailing) {
        break; // wait for rest of Content-Length prefix
      }
      if (/^content-length:/i.test(preview) || /^(content-type|content-length):/i.test(preview)) {
        const crlfIdx = buffer.indexOf("\r\n\r\n");
        const lfIdx = buffer.indexOf("\n\n");
        let sepIdx = -1;
        let sepLen = 0;
        if (crlfIdx !== -1 && (lfIdx === -1 || crlfIdx < lfIdx)) {
          sepIdx = crlfIdx;
          sepLen = 4;
        } else if (lfIdx !== -1) {
          sepIdx = lfIdx;
          sepLen = 2;
        }
        if (sepIdx === -1) break; // wait for complete header block

        const headerText = buffer.subarray(0, sepIdx).toString("ascii");
        const match = headerText.match(/Content-Length:\s*(\d+)/i);
        if (!match) {
          buffer = buffer.subarray(sepIdx + sepLen);
          continue;
        }
        const contentLength = Number.parseInt(match[1], 10);
        const bodyStart = sepIdx + sepLen;
        if (buffer.length < bodyStart + contentLength) {
          break; // wait for full byte payload
        }
        const rawJson = buffer.subarray(bodyStart, bodyStart + contentLength).toString("utf8");
        buffer = buffer.subarray(bodyStart + contentLength);
        dispatchRawJson(rawJson, "content-length");
        continue;
      }
    }

    // Standard MCP newline-delimited JSON-RPC
    const nlIdx = buffer.indexOf(0x0a);
    if (nlIdx === -1) {
      if (flushTrailing) {
        const trailing = buffer.toString("utf8").trim();
        buffer = Buffer.alloc(0);
        if (trailing.length > 0) {
          dispatchRawJson(trailing, "newline");
        }
      }
      break;
    }

    const line = buffer.subarray(0, nlIdx).toString("utf8").trim();
    buffer = buffer.subarray(nlIdx + 1);
    if (line.length > 0) {
      dispatchRawJson(line, "newline");
    }
  }
}

process.stdin.on("data", (chunk) => {
  const bufChunk = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, "utf8");
  buffer = buffer.length === 0 ? bufChunk : Buffer.concat([buffer, bufChunk]);
  drainBuffer(false);
});

process.stdin.on("end", () => {
  drainBuffer(true);
});

process.stdin.resume();
