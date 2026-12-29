export interface McpToolDefinition {
  name:
    | "search_ai_prompts"
    | "enhance_director_prompt"
    | "get_android_oled_specs"
    | "recommend_android_utility"
    | "identify_mystery_file"
    | "get_gaming_radar_pulse";
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: {
    title?: string;
    readOnlyHint?: boolean;
    destructiveHint?: boolean;
    idempotentHint?: boolean;
    openWorldHint?: boolean;
  };
}

export interface SearchAiPromptsArgs {
  query?: string;
  category?: "all" | "image" | "video";
  lighting_mood?: string;
  limit?: number;
}

export interface EnhanceDirectorPromptArgs {
  idea: string;
  mode?: "image" | "video";
  lens?: "24mm" | "35mm" | "50mm" | "85mm" | "100mm-macro" | "anamorphic";
  lighting?:
    | "golden-hour"
    | "midnight-neon"
    | "studio-clamshell"
    | "candid-flash"
    | "overcast-window"
    | "alpenglow";
  motion?:
    | "gimbal-push-in"
    | "handheld-drift"
    | "low-angle-tracking"
    | "dolly-orbit"
    | "locked-tripod";
  aspect_ratio?: "9:16" | "16:9" | "4:5" | "1:1";
}

export interface GetAndroidOledSpecsArgs {
  device: string;
}

export interface RecommendAndroidUtilityArgs {
  use_case: string;
  category?: "all" | "ai-creative" | "utilities" | "gaming";
  prefer_offline?: boolean;
}

export interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

export interface JsonRpcResponse {
  jsonrpc: "2.0";
  id: string | number | null;
  result?: Record<string, unknown>;
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

export declare const SERVER_INFO: {
  readonly name: "@thewizardapps/mcp-server";
  readonly version: "1.2.0";
};

export declare const SUPPORTED_PROTOCOL_VERSIONS: readonly string[];
export declare const TOOLS: readonly McpToolDefinition[];

export declare function searchAiPrompts(args?: SearchAiPromptsArgs): Record<string, unknown>;
export declare function enhanceDirectorPrompt(
  args: EnhanceDirectorPromptArgs
): Record<string, unknown>;
export declare function getAndroidOledSpecs(
  args: GetAndroidOledSpecsArgs
): Record<string, unknown>;
export declare function recommendAndroidUtility(
  args: RecommendAndroidUtilityArgs
): Record<string, unknown>;
export declare function callToolByName(
  name: string,
  rawArgs?: Record<string, unknown>
): Record<string, unknown> | null;
export declare function handleJsonRpcMessage(
  msg: JsonRpcRequest
): JsonRpcResponse | null;
