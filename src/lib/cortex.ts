import "server-only";

// The Ask Cortex chat talks to a Cortex backend with one read-only API key
// and synthesizes cited streaming answers via an OpenAI-compatible LLM
// (e.g. Venice.ai or a local router). Secrets stay strictly server-side.

export function getCortexUrl(): string {
  return (process.env.CORTEX_API_URL || "http://localhost:8787").replace(/\/+$/, "");
}

export function getCortexKey(): string | null {
  return process.env.CORTEX_API_KEY?.trim() || null;
}

export interface ChatLlmConfig {
  baseUrl: string;
  apiKey: string;
  model: string;
  isVenice: boolean;
}

export function getChatLlmConfig(): ChatLlmConfig | null {
  const apiKey =
    process.env.CORTEX_CHAT_LLM_API_KEY?.trim() ||
    process.env.VENICE_API_KEY?.trim() ||
    null;
  if (!apiKey) return null;
  const baseUrl = (
    process.env.CORTEX_CHAT_LLM_BASE_URL?.trim() ||
    "https://api.venice.ai/api/v1"
  ).replace(/\/+$/, "");
  const model =
    process.env.CORTEX_CHAT_LLM_MODEL?.trim() ||
    "deepseek-v4-1-flash-1017-uncensored";
  return {
    baseUrl,
    apiKey,
    model,
    isVenice: /(?:^|\/\/|\.)venice\.ai(?:\/|:|$)/i.test(baseUrl),
  };
}
