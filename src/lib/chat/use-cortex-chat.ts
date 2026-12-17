"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { ChatMessage, ChatSession, Mode, StreamStatus } from "@/types/chat";
import { askQuestionStream, rateLimitMessage } from "@/lib/chat/api";
import { isRefusalText } from "@/lib/chat/answer-flags";
import {
  listChats,
  getChat,
  createChat,
  updateChatMessages,
  updateChatTitle,
  deleteChat,
  getActiveChatId,
  setActiveChatId,
} from "@/lib/chat/history";

function uid(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// The backend emits one `status` event per pipeline step, and in Deep Research
// mode several steps share a stage and each carry a per-step count, e.g.
// "Found 8 sources" then "Found 7 sources". Shown verbatim these read as a
// regression (8 → 7). Accumulate the count per stage and substitute the
// running total back into the backend's own message: "Found 8" → "Found 15".
function aggregateStatusCount(
  status: StreamStatus,
  counts: Record<string, number>
): StreamStatus {
  const match = status.message.match(/\d+/);
  if (!match) return status;
  const n = Number(match[0]);
  if (!Number.isFinite(n)) return status;
  const total = (counts[status.stage] ?? 0) + n;
  counts[status.stage] = total;
  // First event for this stage — the per-step number is already the total.
  if (total === n) return status;
  return { ...status, message: status.message.replace(/\d+/, String(total)) };
}

/**
 * All Ask Cortex chat state and behavior, shared by the floating widget and
 * the /ask page. Both surfaces read/write the same localStorage history and
 * the same "active chat" pointer, so going fullscreen from the widget lands
 * on the very conversation the visitor was having.
 */
interface UseCortexChatOptions {
  initialMode?: Mode;
  resetModeOnNewChat?: boolean;
}

export function useCortexChat({
  initialMode = "deep-research",
  resetModeOnNewChat = false,
}: UseCortexChatOptions = {}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<Mode>(initialMode);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  // Opaque conversation_memory blob for the active session. Held in a ref so
  // the async send always reads the latest value and updating it mid-stream
  // doesn't re-render. Replayed verbatim each turn, replaced from the
  // memory_update event, persisted with the session in localStorage.
  const memoryRef = useRef<unknown>(undefined);

  const refreshSessions = useCallback(() => {
    setSessions(listChats());
  }, []);

  // Hydrate history and resume the shared active conversation on mount.
  // localStorage can't be read during SSR/hydration render, so this one-time
  // sync from the external store has to live in an effect.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSessions(listChats());
    const activeId = getActiveChatId();
    if (activeId) {
      const session = getChat(activeId);
      if (session) {
        setActiveSessionId(session.id);
        // A reload can strand a message in isStreaming: true — settle it.
        setMessages(
          (session.messages ?? []).map((m) =>
            m.isStreaming ? { ...m, isStreaming: false } : m
          )
        );
        memoryRef.current = session.memory;
      }
    }
  }, []);

  const selectSession = useCallback((id: string) => {
    const session = getChat(id);
    if (session) {
      setActiveSessionId(id);
      setActiveChatId(id);
      setMessages(
        (session.messages ?? []).map((m) =>
          m.isStreaming ? { ...m, isStreaming: false } : m
        )
      );
      memoryRef.current = session.memory;
      setIsLoading(false);
    }
  }, []);

  const deleteSession = useCallback(
    (id: string) => {
      deleteChat(id);
      refreshSessions();
      if (activeSessionId === id) {
        setActiveSessionId(null);
        setMessages([]);
        memoryRef.current = undefined;
      }
    },
    [activeSessionId, refreshSessions]
  );

  const newChat = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setActiveSessionId(null);
    setActiveChatId(null);
    setMessages([]);
    memoryRef.current = undefined;
    setIsLoading(false);
    if (resetModeOnNewChat) {
      setMode(initialMode);
    }
  }, [initialMode, resetModeOnNewChat]);

  const send = useCallback(
    async (question: string) => {
      if (!question.trim() || isLoading) return;

      // Lazily create a localStorage-backed session on the first message.
      let sessionId = activeSessionId;
      if (!sessionId) {
        const created = createChat();
        sessionId = created.id;
        setActiveSessionId(sessionId);
        refreshSessions();
      }
      setActiveChatId(sessionId);

      if (messages.length === 0) {
        updateChatTitle(sessionId, question.slice(0, 80));
        refreshSessions();
      }

      const userMsg: ChatMessage = {
        id: uid(),
        role: "user",
        content: question,
      };

      const assistantId = uid();
      const assistantMsg: ChatMessage = {
        id: assistantId,
        role: "assistant",
        content: "",
        sources: [],
        thinking: [],
        subQuestions: [],
        isStreaming: true,
      };

      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      setIsLoading(true);

      const conversationHistory = messages
        .filter((m) => !m.isStreaming)
        .map((m) => ({ role: m.role, content: m.content }));

      const request = {
        question,
        use_agentic: mode === "deep-research",
        use_graph: true,
        use_reranking: true,
        conversation_history: conversationHistory,
        collection_id: null,
        // Replay the opaque memory blob (or {} on turn 1). The backend returns
        // an updated one via memory_update; we never construct or mutate it.
        conversation_memory: memoryRef.current ?? {},
      };

      const finalize = (finalMessages: ChatMessage[]) => {
        if (sessionId) {
          updateChatMessages(sessionId, finalMessages, memoryRef.current);
          refreshSessions();
        }
      };

      // Per-stage running source counts for the live status label, scoped to
      // this turn so it resets on every send. See aggregateStatusCount.
      const statusCounts: Record<string, number> = {};

      const controller = new AbortController();
      abortRef.current = controller;

      // Newer backends emit `done` BEFORE the post-answer memory compaction,
      // so `memory_update` can arrive after we've already finalized the turn.
      // Track that so the late blob triggers one more persist.
      let doneSeen = false;

      await askQuestionStream(
        request,
        {
          onContent: (token) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: m.content + token } : m
              )
            );
          },
          onSources: (sources) => {
            setMessages((prev) =>
              prev.map((m) => (m.id === assistantId ? { ...m, sources } : m))
            );
          },
          onThinking: (step) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, thinking: [...(m.thinking || []), step] }
                  : m
              )
            );
          },
          onSubQuestions: (questions) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, subQuestions: questions } : m
              )
            );
          },
          onRetrieval: (info) => {
            // Zero-result lines ("Found 0 relevant communities") add no
            // information and read as if the search came back empty.
            if (/^Found 0\b/i.test(info)) return;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? { ...m, retrieval: [...(m.retrieval || []), info] }
                  : m
              )
            );
          },
          onStatus: (status) => {
            const aggregated = aggregateStatusCount(status, statusCounts);
            if (/^Found 0\b/i.test(aggregated.message)) return;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, status: aggregated } : m
              )
            );
          },
          onMemoryUpdate: (memory) => {
            // Store verbatim; replayed as conversation_memory next turn.
            memoryRef.current = memory;
            // When the blob lands after `done`, the turn was already persisted
            // with the stale blob — persist again with the fresh one.
            if (doneSeen) {
              setMessages((prev) => {
                finalize(prev);
                return prev;
              });
            }
          },
          onDone: (flags) => {
            doneSeen = true;
            setMessages((prev) => {
              const updated = prev.map((m) => {
                if (m.id !== assistantId) return m;
                // Older backends send no flag — recognise the canned refusal
                // text so the notice shows there too.
                const refused = flags.refused || isRefusalText(m.content);
                return {
                  ...m,
                  isStreaming: false,
                  ...(refused ? { refused: true } : {}),
                  ...(flags.truncated ? { truncated: true } : {}),
                };
              });
              finalize(updated);
              return updated;
            });
            setIsLoading(false);
          },
          onError: (error) => {
            setMessages((prev) => {
              const updated = prev.map((m) =>
                m.id === assistantId
                  ? { ...m, content: `Error: ${error}`, isStreaming: false }
                  : m
              );
              finalize(updated);
              return updated;
            });
            setIsLoading(false);
          },
          onRateLimited: (retryAfterSeconds) => {
            setMessages((prev) => {
              const updated = prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      content: rateLimitMessage(retryAfterSeconds),
                      isStreaming: false,
                    }
                  : m
              );
              finalize(updated);
              return updated;
            });
            setIsLoading(false);
          },
          onReconnect: () => {
            // Server is restarting and the request is being resubmitted —
            // clear the partial answer so the regenerated one streams clean.
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId
                  ? {
                      ...m,
                      content: "",
                      sources: [],
                      thinking: [],
                      subQuestions: [],
                      retrieval: [],
                      status: undefined,
                      isStreaming: true,
                    }
                  : m
              )
            );
          },
        },
        controller.signal
      ).catch(() => {
        setMessages((prev) => {
          const updated = prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content: m.content || "Request cancelled.",
                  isStreaming: false,
                }
              : m
          );
          finalize(updated);
          return updated;
        });
        setIsLoading(false);
      });
    },
    [isLoading, messages, mode, activeSessionId, refreshSessions]
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  return {
    messages,
    isLoading,
    mode,
    setMode,
    sessions,
    activeSessionId,
    send,
    stop,
    newChat,
    selectSession,
    deleteSession,
  };
}
