import { AskRequest, Source, StreamStatus } from "@/types/chat";
import type { AnswerFlags } from "@/lib/chat/answer-flags";

// One id per user action, forwarded as X-Request-ID through the proxy so log
// lines across the site and the Cortex backend share one id.
function newRequestId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// Retry-After can be delta-seconds or an HTTP date.
function parseRetryAfter(res: Response): number | null {
  const raw = res.headers.get("Retry-After");
  if (!raw) return null;
  const secs = Number(raw);
  if (Number.isFinite(secs)) return Math.max(0, Math.ceil(secs));
  const date = Date.parse(raw);
  if (Number.isNaN(date)) return null;
  return Math.max(0, Math.ceil((date - Date.now()) / 1000));
}

export function rateLimitMessage(retryAfterSeconds: number | null): string {
  if (retryAfterSeconds && retryAfterSeconds > 0) {
    return `You’re sending questions a little too fast. Please wait ~${retryAfterSeconds}s and try again.`;
  }
  return "You’re sending questions a little too fast. Please wait a moment and try again.";
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface DocumentContent {
  id: string;
  filename: string;
  chunks: { id: string; content: string; chunk_index: number }[];
}

/** Full chunk content of a document — used to highlight a citation in context. */
export async function fetchDocumentContent(
  documentId: string
): Promise<DocumentContent> {
  const res = await fetch(
    `/api/documents/${encodeURIComponent(documentId)}/content`,
    { headers: { "X-Request-ID": newRequestId() } }
  );
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export interface StreamCallbacks {
  onContent: (token: string) => void;
  onSources: (sources: Source[]) => void;
  onThinking: (step: string) => void;
  onSubQuestions: (questions: string[]) => void;
  onRetrieval: (info: string) => void;
  onStatus: (status: StreamStatus) => void;
  onMemoryUpdate: (memory: unknown) => void;
  // Fired on the `done` frame with the answer-quality flags seen so far
  // (`refused` / `truncated`, backend 2026-09-03+; both false on older ones).
  onDone: (flags: AnswerFlags) => void;
  onError: (error: string) => void;
  // Burst rate limit (429). retryAfterSeconds from the Retry-After header.
  onRateLimited?: (retryAfterSeconds: number | null) => void;
  // The backend ended the stream with `event: shutdown` (rolling restart) and
  // we are transparently resubmitting — reset any partial assistant output.
  onReconnect?: () => void;
}

// Resubmit at most this many times after a shutdown frame.
const MAX_RECONNECTS = 2;

export async function askQuestionStream(
  req: AskRequest,
  callbacks: StreamCallbacks,
  signal?: AbortSignal
) {
  // One request id across reconnects, so all attempts correlate in the logs.
  const requestId = newRequestId();

  for (let attempt = 0; attempt <= MAX_RECONNECTS; attempt++) {
    if (attempt > 0) {
      callbacks.onReconnect?.();
      await sleep(1000);
      if (signal?.aborted) return;
    }

    let res: Response;
    try {
      res = await fetch("/api/ask/stream", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Request-ID": requestId,
        },
        body: JSON.stringify(req),
        signal,
      });
    } catch (err) {
      // Connect failure before any response — retry; rethrow aborts so the
      // caller's cancel handling still works.
      if (signal?.aborted || attempt >= MAX_RECONNECTS) throw err;
      continue;
    }

    if (res.status === 429) {
      const retryAfter = parseRetryAfter(res);
      if (callbacks.onRateLimited) callbacks.onRateLimited(retryAfter);
      else callbacks.onError(`API error: ${res.status}`);
      return;
    }

    if (!res.ok) {
      callbacks.onError(`API error: ${res.status}`);
      return;
    }

    const reader = res.body?.getReader();
    if (!reader) {
      callbacks.onError("No response body");
      return;
    }

    const decoder = new TextDecoder();
    let buffer = "";
    let shutdown = false;
    // Answer-quality flags for this attempt — a shutdown-reconnect restarts
    // the answer, so they reset with it.
    let refused = false;
    let truncated = false;

    readLoop: while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        const trimmed = line.trim();

        // On rolling restarts the backend ends active streams with
        // `event: shutdown` + data {"reason": ...} instead of a dead socket.
        // Reconnect/resubmit transparently rather than surfacing an error.
        if (trimmed.startsWith("event:")) {
          if (trimmed.slice(6).trim() === "shutdown") {
            shutdown = true;
            break readLoop;
          }
          continue;
        }

        if (!trimmed.startsWith("data: ")) continue;

        const jsonStr = trimmed.slice(6);
        if (!jsonStr) continue;

        try {
          const data = JSON.parse(jsonStr);

          if (data.content !== undefined) {
            callbacks.onContent(data.content);
          }
          // Ignore an empty `sources` frame: the backend can emit a populated
          // sources event mid-stream and a trailing `sources: []` afterwards,
          // which would otherwise clobber the real sources we already have.
          if (data.sources && data.sources.length) {
            callbacks.onSources(data.sources);
          }
          if (data.thinking) {
            callbacks.onThinking(data.thinking);
          }
          // Agentic deep research emits skill activity as `skill_tool`
          // (+ optional `skill_name`). Surface it in the thinking stream.
          if (data.skill_tool) {
            callbacks.onThinking(
              data.skill_name
                ? `${data.skill_name}: ${data.skill_tool}`
                : String(data.skill_tool)
            );
          }
          if (data.sub_questions) {
            callbacks.onSubQuestions(data.sub_questions);
          }
          if (data.retrieval) {
            callbacks.onRetrieval(data.retrieval);
          }
          if (data.status) {
            callbacks.onStatus(data.status);
          }
          if (data.memory_update) {
            callbacks.onMemoryUpdate(data.memory_update);
          }
          // A refusal stream flags its content AND done frames; a token-capped
          // writer flags only done. Accumulate so onDone sees either.
          if (data.refused === true) refused = true;
          if (data.truncated === true) truncated = true;
          if (data.done) {
            // `done` is not necessarily the last frame: newer backends send
            // `done` first and `memory_update` a few seconds later (post-answer
            // compaction). Do NOT break/return here — keep reading until the
            // stream actually ends or memory continuity is silently lost.
            callbacks.onDone({ refused, truncated });
          }
          if (data.error) {
            callbacks.onError(data.error);
          }
        } catch {
          // skip malformed JSON lines
        }
      }
    }

    if (shutdown && attempt < MAX_RECONNECTS) {
      try {
        await reader.cancel();
      } catch {}
      continue;
    }
    if (shutdown) {
      callbacks.onError("Connection lost while the server was restarting");
    }
    return;
  }
}
