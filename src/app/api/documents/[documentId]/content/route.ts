import { getCortexUrl, getCortexKey } from "@/lib/cortex";

export const dynamic = "force-dynamic";

/**
 * Read-only proxy for a document's full chunk content, used by the source
 * modal to show a citation's chunk highlighted inside its whole document.
 * Same single read-only key as the chat proxy; it never reaches the browser.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ documentId: string }> }
) {
  const apiKey = getCortexKey();
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: "Chat is not configured (missing CORTEX_API_KEY).",
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }

  const { documentId } = await params;
  // The id is interpolated into the upstream URL — keep it to one path segment.
  if (!/^[\w.-]+$/.test(documentId)) {
    return new Response(JSON.stringify({ error: "Invalid document id" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const res = await fetch(
      `${getCortexUrl()}/api/documents/${documentId}/content`,
      { headers: { "X-API-Key": apiKey } }
    );

    return new Response(res.body, {
      status: res.status,
      headers: {
        "Content-Type": res.headers.get("Content-Type") || "application/json",
      },
    });
  } catch (err) {
    console.error("Document content proxy error:", err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }
}
