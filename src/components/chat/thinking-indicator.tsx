"use client";

import { useEffect, useState } from "react";
import { ChatMessage } from "@/types/chat";

/**
 * Pre-token "is it alive, not stuck?" indicator.
 *
 * Shown while an assistant message is streaming but no answer text has arrived
 * yet — exactly the window where the backend can be silent for several seconds
 * (search + reranking in Chat mode; planning in Deep Research). A blinking
 * accent dot, a staged label that advances as real events arrive, and a live
 * elapsed-seconds counter prove time is moving.
 */
export function ThinkingIndicator({ message }: { message: ChatMessage }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => {
      setElapsed(Math.floor((performance.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Prefer the backend's authoritative status message when present. Otherwise
  // infer the stage from which fields have arrived so far.
  let label: string;
  if (message.status?.message) {
    label = message.status.message;
  } else if (message.sources && message.sources.length > 0) {
    label = "Generating response";
  } else if (
    (message.retrieval && message.retrieval.length > 0) ||
    (message.subQuestions && message.subQuestions.length > 0)
  ) {
    label = "Researching";
  } else if (message.thinking && message.thinking.length > 0) {
    label = "Searching the knowledge graph";
  } else {
    label = "Connecting";
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2.5 text-muted-foreground">
        <span className="chat-live-dot" aria-hidden />
        <span className="text-[13px]">{label}&hellip;</span>
        {elapsed >= 2 && (
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground/60">
            {elapsed}s
          </span>
        )}
      </div>
      {elapsed >= 12 && (
        <span className="pl-[18px] text-[11.5px] text-muted-foreground/60">
          Deep Research takes a little longer &mdash; still working.
        </span>
      )}
    </div>
  );
}
