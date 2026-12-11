import { getCortexUrl, getCortexKey } from "@/lib/cortex";

export const dynamic = "force-dynamic";

interface CortexEvidence {
  id: string;
  content?: string;
  sourceUri?: string;
  metadata?: Record<string, unknown> | null;
}

/**
 * Read-only proxy for a cited document's full chunk content in Cortex v2.
 * Resolves the cited evidence id -> sourceUri -> all ordered chunks from that
 * source so SourceModal highlights the cited passage inside its whole document.
 */
export async function GET(
  _request: Request,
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
  if (!/^[\w.-]+$/.test(documentId)) {
    return new Response(JSON.stringify({ error: "Invalid document id" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const baseUrl = getCortexUrl();
  const headers = { "X-API-Key": apiKey };

  try {
    const evRes = await fetch(
      `${baseUrl}/v1/evidence/${encodeURIComponent(documentId)}`,
      { headers }
    );
    if (!evRes.ok) {
      return new Response(
        JSON.stringify({ error: `Evidence lookup failed (${evRes.status})` }),
        { status: evRes.status, headers: { "Content-Type": "application/json" } }
      );
    }

    const evPayload = (await evRes.json()) as { evidence?: CortexEvidence };
    const evidence = evPayload.evidence;
    if (!evidence) {
      return new Response(JSON.stringify({ error: "Evidence not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    const sourceUri = evidence.sourceUri;
    let items: CortexEvidence[] = [evidence];

    if (sourceUri) {
      const bySrcRes = await fetch(
        `${baseUrl}/v1/evidence/by-source?sourceUri=${encodeURIComponent(sourceUri)}&limit=200`,
        { headers }
      );
      if (bySrcRes.ok) {
        const bySrc = (await bySrcRes.json()) as { items?: CortexEvidence[] };
        if (Array.isArray(bySrc.items) && bySrc.items.length > 0) {
          items = bySrc.items;
        }
      }
    }

    const filename =
      (typeof evidence.metadata?.filename === "string" &&
        evidence.metadata.filename) ||
      (sourceUri
        ? sourceUri
            .replace(/^upload:\/\//, "")
            .replace(/^git:\/\/[^/]+\/[^/]+\/[^/]+\//, "")
        : documentId);

    const chunks = items
      .map((item, idx) => ({
        id: item.id,
        content: item.content ?? "",
        chunk_index:
          typeof item.metadata?.startLine === "number"
            ? item.metadata.startLine
            : typeof item.metadata?.chunk_index === "number"
              ? item.metadata.chunk_index
              : idx,
      }))
      .sort((a, b) => a.chunk_index - b.chunk_index);

    return Response.json({
      id: documentId,
      filename,
      chunks,
    });
  } catch (err) {
    console.error("Document content proxy error:", err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }
}
