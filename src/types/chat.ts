// Shared types for the Ask Cortex chat (floating widget + /ask page).
// The wire format mirrors the Cortex backend's /api/ask/stream SSE events.

export interface Source {
  document_id: string;
  chunk_id: string;
  content: string;
  score: number;
  // Conversation-stable source id from the backend's memory source ledger.
  // Lets a follow-up answer cite a document first retrieved on an earlier turn.
  sid?: string;
  metadata: {
    filename: string;
    chunk_index?: number;
    rerank_score?: number;
  };
}

/**
 * Structured pipeline status emitted by the backend on every mode.
 * `stage` is a stable machine key (analyzing | searching | reranking |
 * generating); `message` is human-friendly text to show directly.
 */
export interface StreamStatus {
  stage: string;
  message: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  thinking?: string[];
  subQuestions?: string[];
  retrieval?: string[];
  status?: StreamStatus;
  // Backend answer-quality flags (2026-09-03+), read off the done frame: the
  // answer was the prompt-injection safe refusal / the writer hit its
  // output-token cap. Persisted with the session in localStorage.
  refused?: boolean;
  truncated?: boolean;
  isStreaming?: boolean;
}

export interface AskRequest {
  question: string;
  use_graph?: boolean;
  use_reranking?: boolean;
  use_agentic?: boolean;
  conversation_history?: { role: "user" | "assistant"; content: string }[];
  collection_id?: string | null;
  // Opaque client-carried memory blob. Sent verbatim each turn, replaced from
  // the memory_update event — never constructed or mutated client-side.
  conversation_memory?: unknown;
}

export type Mode = "chat" | "deep-research";

export interface ChatSession {
  id: string;
  title: string;
  messages?: ChatMessage[];
  // Opaque conversation memory blob, replayed as conversation_memory on the
  // next turn so the backend keeps cross-turn recall.
  memory?: unknown;
  createdAt: number;
  updatedAt: number;
}
