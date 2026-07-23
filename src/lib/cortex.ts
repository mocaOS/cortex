import "server-only";

// The Ask Cortex chat talks to a single Cortex backend with one read-only API
// key — a public, anonymous experience with no per-user key minting.
// Configure with CORTEX_API_URL + CORTEX_API_KEY (see .env.example).

export function getCortexUrl(): string {
  return process.env.CORTEX_API_URL || "http://localhost:8000";
}

// The single read-only key injected as X-API-Key on every Cortex request.
// Returns null when unset so callers can return a clean "not configured" 503.
export function getCortexKey(): string | null {
  return process.env.CORTEX_API_KEY || null;
}
