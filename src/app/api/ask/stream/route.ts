import { getCortexUrl, getCortexKey } from "@/lib/cortex";

export const dynamic = "force-dynamic";

/**
 * SSE streaming proxy for the Ask Cortex chat. The site uses one read-only
 * Cortex key (CORTEX_API_KEY) for everyone — no auth, no per-user keys. The
 * key never reaches the browser.
 *
 * Browsers always send `Accept-Encoding: gzip` and this header cannot be
 * overridden from client-side fetch. When the backend compresses the SSE
 * stream the browser's decompressor buffers chunks until a full gzip block
 * is available, which defeats real-time streaming. We request upstream with
 * `Accept-Encoding: identity` so data arrives uncompressed.
 */
export async function POST(request: Request) {
  const apiKey = getCortexKey();
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: "Chat is not configured (missing CORTEX_API_KEY).",
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }

  const body = await request.text();

  // Correlation id: reuse the client's, or mint one, so one user action shares
  // a single id across the site proxy and the Cortex backend logs.
  const requestId = request.headers.get("x-request-id") ?? crypto.randomUUID();

  try {
    const upstream = await fetch(`${getCortexUrl()}/api/ask/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": apiKey,
        "Accept-Encoding": "identity",
        "X-Request-ID": requestId,
      },
      body,
      // NB: do NOT forward request.signal here — in the standalone Node server
      // the request signal aborts as soon as this handler returns the streaming
      // Response, which would cut the upstream stream off after its first event.
    });

    if (!upstream.ok) {
      const errorHeaders: Record<string, string> = {
        "X-Request-ID": requestId,
      };
      // Pass burst rate-limit hints through so the client can honor them.
      const retryAfter = upstream.headers.get("Retry-After");
      if (retryAfter) errorHeaders["Retry-After"] = retryAfter;

      return new Response(`Upstream error: ${upstream.status}`, {
        status: upstream.status,
        headers: errorHeaders,
      });
    }

    if (!upstream.body) {
      return new Response("No upstream body", { status: 502 });
    }

    return new Response(upstream.body, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
        "X-Request-ID": requestId,
      },
    });
  } catch (err) {
    console.error("Stream proxy error:", err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }
}
