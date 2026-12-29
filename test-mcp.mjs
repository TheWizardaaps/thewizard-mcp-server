#!/usr/bin/env node
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const BIN_PATH = join(__dirname, "bin", "thewizard-mcp.mjs");

function runNewlineFramingSession(requests) {
  return new Promise((resolve, reject) => {
    const proc = spawn(process.execPath, [BIN_PATH], {
      stdio: ["pipe", "pipe", "pipe"],
    });

    let stdout = "";
    let stderr = "";
    proc.stdout.setEncoding("utf8");
    proc.stderr.setEncoding("utf8");
    proc.stdout.on("data", (d) => (stdout += d));
    proc.stderr.on("data", (d) => (stderr += d));
    proc.on("error", reject);
    proc.on("close", (code) => {
      if (code !== 0) {
        return reject(new Error(`Server exited with code ${code}: ${stderr}`));
      }
      const lines = stdout
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => JSON.parse(l));
      resolve({ responses: lines, stderr });
    });

    for (const req of requests) {
      proc.stdin.write(`${JSON.stringify(req)}\n`);
    }
    proc.stdin.end();
  });
}

function runContentLengthFramingSession(requests) {
  return new Promise((resolve, reject) => {
    const proc = spawn(process.execPath, [BIN_PATH], {
      stdio: ["pipe", "pipe", "pipe"],
    });

    let outBuf = Buffer.alloc(0);
    let stderr = "";
    proc.stdout.on("data", (chunk) => {
      outBuf = Buffer.concat([outBuf, chunk]);
    });
    proc.stderr.setEncoding("utf8");
    proc.stderr.on("data", (d) => (stderr += d));
    proc.on("error", reject);
    proc.on("close", (code) => {
      if (code !== 0) {
        return reject(new Error(`Server exited with code ${code}: ${stderr}`));
      }
      const responses = [];
      let cursor = outBuf;
      while (cursor.length > 0) {
        const sep = cursor.indexOf("\r\n\r\n");
        assert(sep !== -1, "Expected Content-Length header separator \\r\\n\\r\\n");
        const header = cursor.subarray(0, sep).toString("ascii");
        const m = header.match(/Content-Length:\s*(\d+)/i);
        assert(m, `Expected Content-Length number in header: ${header}`);
        const byteLen = Number.parseInt(m[1], 10);
        const bodyStart = sep + 4;
        const rawJson = cursor.subarray(bodyStart, bodyStart + byteLen).toString("utf8");
        responses.push(JSON.parse(rawJson));
        cursor = cursor.subarray(bodyStart + byteLen);
      }
      resolve({ responses, stderr });
    });

    // Deliberately write chunked Content-Length frames to verify streaming buffer assembly
    for (const req of requests) {
      const json = JSON.stringify(req);
      const byteLen = Buffer.byteLength(json, "utf8");
      const frame = Buffer.from(`Content-Length: ${byteLen}\r\n\r\n${json}`, "utf8");
      const mid = Math.floor(frame.length / 2);
      proc.stdin.write(frame.subarray(0, mid));
      proc.stdin.write(frame.subarray(mid));
    }
    proc.stdin.end();
  });
}

async function main() {
  console.log("1/2 Testing MCP 2025-03-26 / 2024-11-05 newline-delimited JSON-RPC stdio transport...");
  const newlineRequests = [
    {
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "mcp-test-runner", version: "1.0.0" },
      },
    },
    {
      jsonrpc: "2.0",
      method: "notifications/initialized",
    },
    {
      jsonrpc: "2.0",
      id: 2,
      method: "tools/list",
      params: {},
    },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: {
        name: "search_ai_prompts",
        arguments: {
          query: "85mm portrait",
          category: "image",
          lighting_mood: "golden hour",
          limit: 3,
        },
      },
    },
    {
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: {
        name: "enhance_director_prompt",
        arguments: {
          idea: "Matte black supercar drifting through rain-lit Tokyo neon street",
          mode: "video",
          aspect_ratio: "9:16",
        },
      },
    },
    {
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: {
        name: "get_android_oled_specs",
        arguments: {
          device: "Galaxy S25 Ultra",
        },
      },
    },
    {
      jsonrpc: "2.0",
      id: 6,
      method: "tools/call",
      params: {
        name: "recommend_android_utility",
        arguments: {
          use_case: "all",
          prefer_offline: true,
        },
      },
    },
  ];

  const { responses } = await runNewlineFramingSession(newlineRequests);
  // 6 requests with IDs + 1 notification (must NOT produce a response!)
  assert.equal(responses.length, 6, `Expected 6 JSON-RPC responses, got ${responses.length}`);

  // 1. initialize
  const initRes = responses.find((r) => r.id === 1);
  assert.equal(initRes.result.protocolVersion, "2025-03-26");
  assert.equal(initRes.result.serverInfo.name, "@thewizardapps/mcp-server");
  assert.equal(initRes.result.serverInfo.version, "1.2.0");

  // 2. tools/list
  const listRes = responses.find((r) => r.id === 2);
  const toolNames = listRes.result.tools.map((t) => t.name);
  assert.deepEqual(toolNames, [
    "search_ai_prompts",
    "enhance_director_prompt",
    "get_android_oled_specs",
    "recommend_android_utility",
    "identify_mystery_file",
    "get_gaming_radar_pulse",
  ]);

  // 3. search_ai_prompts
  const searchRes = responses.find((r) => r.id === 3);
  assert.equal(searchRes.result.isError, false);
  const searchPayload = JSON.parse(searchRes.result.content[0].text);
  assert(searchPayload.totalVaultSize >= 54, "Vault must contain 54 prompts");
  assert(searchPayload.prompts.length >= 1, "Expected matching 85mm golden hour prompt");
  assert.equal(searchPayload.links.interactivePromptVault, "https://thewizardapps.com/prompts");
  assert(searchPayload.links.photofixGooglePlay.includes("com.thewizard.photoenhancer"));
  assert(searchPayload.links.vibeaiGooglePlay.includes("com.thewizard.aivideo"));

  // 4. enhance_director_prompt
  const enhanceRes = responses.find((r) => r.id === 4);
  assert.equal(enhanceRes.result.isError, false);
  const enhancePayload = JSON.parse(enhanceRes.result.content[0].text);
  assert(enhancePayload.upgradedPrompt.length > 80);
  assert(enhancePayload.safeZoneGuidance.targetCanvas.includes("9:16"));
  assert(enhancePayload.links.photofixAndroid.includes("com.thewizard.photoenhancer"));
  assert(enhancePayload.links.vibeaiAndroid.includes("com.thewizard.aivideo"));

  // 5. get_android_oled_specs
  const oledRes = responses.find((r) => r.id === 5);
  assert.equal(oledRes.result.isError, false);
  const oledPayload = JSON.parse(oledRes.result.content[0].text);
  assert.equal(oledPayload.exactMatchFound, true);
  assert.equal(oledPayload.devices[0].model, "Galaxy S25 Ultra");
  assert.equal(oledPayload.devices[0].nativeResolution, "1440x3120");
  assert.equal(oledPayload.links.oledTrueBlackCheckerWeb, "https://thewizardapps.com/tools/oled-checker");
  assert(oledPayload.links.wallpaperRotatorGooglePlay.includes("com.aistudio.wallpaperrotator.wprrot"));

  // 6. recommend_android_utility (verify all 18 studio apps & 19 browser tools present!)
  const recRes = responses.find((r) => r.id === 6);
  assert.equal(recRes.result.isError, false);
  const recPayload = JSON.parse(recRes.result.content[0].text);
  assert.equal(recPayload.totalStudioAppsAvailable, 18);
  assert.equal(recPayload.recommendedAndroidApps.length, 18);
  assert.equal(recPayload.matchingZeroSignupWebTools.length, 19);
  assert.ok(
    recPayload.recommendedAndroidApps.some((app) => app.packageId === "com.thewizard.routepilot"),
    "Expected com.thewizard.routepilot in recommendedAndroidApps"
  );
  assert.ok(
    recPayload.recommendedAndroidApps.some(
      (app) => app.packageId === "com.aistudio.gamerhub.x8q9z" && app.name === "TheWizard Gamer: Deals & Hub"
    ),
    "Expected TheWizard Gamer: Deals & Hub in recommendedAndroidApps"
  );
  assert.ok(
    recPayload.recommendedAndroidApps.some((app) => app.packageId === "com.thewizard.elioAi"),
    "Expected com.thewizard.elioAi in recommendedAndroidApps"
  );
  assert.ok(
    recPayload.recommendedAndroidApps.some((app) => app.packageId === "com.thewizard.game.overkillbrigade"),
    "Expected com.thewizard.game.overkillbrigade in recommendedAndroidApps"
  );

  // 7. v1.1.0 tools: identify_mystery_file + get_gaming_radar_pulse
  const { handleJsonRpcMessage } = await import("./src/server.mjs");

  const winmailRes = await handleJsonRpcMessage({
    jsonrpc: "2.0",
    id: 901,
    method: "tools/call",
    params: {
      name: "identify_mystery_file",
      arguments: { extension_or_filename: "winmail.dat" },
    },
  });
  const winmailPayload = winmailRes.result.structuredContent;
  assert.equal(winmailRes.result.isError, false);
  assert.ok(winmailPayload.matches.length >= 1);
  assert.equal(winmailPayload.matches[0].slug, "winmail-dat");
  assert.equal(winmailPayload.matches[0].guideUrl, "https://thewizardapps.com/files/winmail-dat");

  const pdfHexRes = await handleJsonRpcMessage({
    jsonrpc: "2.0",
    id: 902,
    method: "tools/call",
    params: {
      name: "identify_mystery_file",
      arguments: { hex_prefix: "25 50 44 46" },
    },
  });
  const pdfHexPayload = pdfHexRes.result.structuredContent;
  assert.equal(pdfHexRes.result.isError, false);
  assert.ok(pdfHexPayload.matches.length >= 1);
  assert.equal(pdfHexPayload.matches[0].slug, "pdf");

  const pulseRes = await handleJsonRpcMessage({
    jsonrpc: "2.0",
    id: 903,
    method: "tools/call",
    params: {
      name: "get_gaming_radar_pulse",
      arguments: { focus: "all" },
    },
  });
  const pulsePayload = pulseRes.result.structuredContent;
  assert.equal(pulseRes.result.isError, false);
  assert.equal(pulsePayload.sourcePublication, "https://thewizardgamer.com");
  assert.equal(
    pulsePayload.permanentHubLinks.allTimeLowDeals,
    "https://thewizardgamer.com/deals/all-time-low"
  );
  assert.equal(pulsePayload.companionAndroidApp.packageId, "com.aistudio.gamerhub.x8q9z");
  assert.ok(["live", "offline_fallback"].includes(pulsePayload.mode));
  const expectedPackages = [
    "com.thewizard.photoenhancer",
    "com.thewizard.aivideo",
    "com.aistudio.wallpaperrotator.wprrot",
    "qrmagic.thewizard.com.qrmagic",
    "com.aistudio.gamerhub.x8q9z",
    "com.thewizard.fileopener",
    "com.aistudio.earsafe.guard",
    "com.aistudio.midnightnote.zeroglow",
    "com.thewizard.screenofftimer",
    "com.aistudio.warrantytracker.wrtqxz",
    "com.thewizard.sudoku",
    "com.thewizard.routepilot",
    "com.thewizard.simplyplay.iptv",
    "com.thewizard.game.clack",
    "com.thewizard.dirtyhands",
    "com.thewizard.elioAi",
    "com.thewizard.game.overkillbrigade",
    "com.thewizard.game.boomblocks",
  ];
  for (const pkg of expectedPackages) {
    assert(
      recPayload.recommendedAndroidApps.some((a) => a.packageId === pkg),
      `Missing expected studio packageId: ${pkg}`
    );
  }

  console.log("2/2 Testing Content-Length header framed JSON-RPC 2.0 transport (including UTF-8 multi-byte payloads)...");
  const clRequests = [
    {
      jsonrpc: "2.0",
      id: "cl-init",
      method: "initialize",
      params: { protocolVersion: "2024-11-05" },
    },
    {
      jsonrpc: "2.0",
      id: "cl-file",
      method: "tools/call",
      params: {
        name: "recommend_android_utility",
        arguments: {
          use_case: "open mysterious .bin file header — €1.39 ad-free",
          prefer_offline: true,
        },
      },
    },
    {
      jsonrpc: "2.0",
      id: "cl-pixel",
      method: "tools/call",
      params: {
        name: "get_android_oled_specs",
        arguments: { device: "Pixel 9 Pro XL" },
      },
    },
  ];

  const { responses: clResponses } = await runContentLengthFramingSession(clRequests);
  assert.equal(clResponses.length, 3);
  assert.equal(clResponses[0].result.protocolVersion, "2024-11-05");
  const fileToolPayload = JSON.parse(clResponses[1].result.content[0].text);
  assert.equal(fileToolPayload.recommendedAndroidApps[0].slug, "smart-file-opener");
  const pixelPayload = JSON.parse(clResponses[2].result.content[0].text);
  assert.equal(pixelPayload.devices[0].model, "Pixel 9 Pro XL");

  console.log("✅ ALL MCP SERVER TESTS PASSED (100% — Newline + Content-Length framing, initialize, tools/list, and all 6 tools/call)!");
}

main().catch((err) => {
  console.error("❌ MCP Test Suite Failed:", err);
  process.exit(1);
});
