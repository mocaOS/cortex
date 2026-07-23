"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { ChatMessage, Source } from "@/types/chat";
import { MessageBubble } from "./message-bubble";

interface Props {
  messages: ChatMessage[];
  onSourceClick: (source: Source) => void;
  /** Rendered when there are no messages yet. */
  emptyState: React.ReactNode;
  compact?: boolean;
}

// Within this distance (px) of the bottom the view counts as "pinned" and
// follows the stream; further up, the user is reading and we never yank them.
const PIN_THRESHOLD = 120;

export function MessageList({
  messages,
  onSourceClick,
  emptyState,
  compact,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef(true);
  const [showJump, setShowJump] = useState(false);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const pinned =
      el.scrollHeight - el.scrollTop - el.clientHeight < PIN_THRESHOLD;
    pinnedRef.current = pinned;
    setShowJump(!pinned);
  }, []);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior });
    pinnedRef.current = true;
    setShowJump(false);
  }, []);

  // Follow the conversation only while pinned to the bottom — streaming tokens
  // arrive as rapid message updates, and yanking a reader who scrolled up to
  // study an earlier answer is the worst thing a chat view can do.
  const lastMessageId =
    messages.length > 0 ? messages[messages.length - 1].id : null;
  useEffect(() => {
    if (pinnedRef.current) scrollToBottom("auto");
  }, [messages, scrollToBottom]);
  // A genuinely new message (user just sent) always re-pins.
  useEffect(() => {
    if (lastMessageId) scrollToBottom("smooth");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastMessageId]);

  const isStreaming = useMemo(
    () => messages.some((m) => m.isStreaming),
    [messages]
  );

  // Conversation-wide source pool keyed by `sid`, so a message can resolve
  // `[src_N]` citations that point at documents first retrieved on an earlier
  // turn. First occurrence of a `sid` wins.
  const sourceLedger = useMemo(() => {
    const ledger = new Map<string, Source>();
    for (const msg of messages) {
      for (const source of msg.sources ?? []) {
        if (source.sid && !ledger.has(source.sid)) {
          ledger.set(source.sid, source);
        }
      }
    }
    return ledger;
  }, [messages]);

  if (messages.length === 0) {
    return <>{emptyState}</>;
  }

  return (
    <div className="relative h-full">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className={`h-full overflow-y-auto ${compact ? "px-3 py-4" : "px-4 py-6"}`}
      >
        <div className="mx-auto max-w-3xl space-y-4 pb-8">
          {messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              onSourceClick={onSourceClick}
              sourceLedger={sourceLedger}
              compact={compact}
            />
          ))}
        </div>
      </div>

      {/* Jump back to the live end of the conversation */}
      {showJump && (
        <button
          onClick={() => scrollToBottom("smooth")}
          aria-label="Jump to latest"
          className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 border border-border bg-background/85 px-3 py-1.5 text-xs backdrop-blur transition-colors hover:bg-muted"
        >
          <ArrowDown className="h-3.5 w-3.5" />
          {isStreaming ? "Generating…" : "Jump to latest"}
        </button>
      )}
    </div>
  );
}
