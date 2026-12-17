"use client";

import { useState } from "react";
import { History, Plus, Trash2, X } from "lucide-react";
import { Source } from "@/types/chat";
import { useCortexChat } from "@/lib/chat/use-cortex-chat";
import { MessageList } from "@/components/chat/message-list";
import { ChatInput } from "@/components/chat/chat-input";
import { SourceModal } from "@/components/chat/source-modal";
import { cn } from "@/lib/utils";

const SUGGESTIONS = [
  "How can Cortex help a small team share what it knows?",
  "How do the modular Tiers A to D work?",
  "How do AI agents connect to Cortex?",
  "How does Cortex keep answers accountable?",
];

export function AskContent() {
  const chat = useCortexChat({
    initialMode: "chat",
    resetModeOnNewChat: true,
  });
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);

  const sessionList = (onClose?: () => void) => (
    <>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          Conversations
        </span>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              chat.newChat();
              setHistoryOpen(false);
            }}
            className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent transition-colors duration-150 hover:text-foreground"
          >
            <Plus className="h-3 w-3" strokeWidth={2} />
            New chat
          </button>
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close history"
              className="flex h-6 w-6 items-center justify-center text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {chat.sessions.length === 0 ? (
          <p className="px-4 py-6 text-xs text-muted-foreground">
            Your conversations are stored locally in this browser.
          </p>
        ) : (
          chat.sessions.map((s) => (
            <div
              key={s.id}
              className={cn(
                "group flex items-center gap-2 border-b border-border/50 transition-colors duration-150",
                s.id === chat.activeSessionId
                  ? "border-l-2 border-l-accent bg-muted"
                  : "border-l-2 border-l-transparent hover:bg-muted/50"
              )}
            >
              <button
                onClick={() => {
                  chat.selectSession(s.id);
                  setHistoryOpen(false);
                }}
                className="min-w-0 flex-1 px-4 py-3 text-left"
              >
                <p className="truncate text-[13px] text-foreground">
                  {s.title || "Untitled chat"}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {new Date(s.updatedAt).toLocaleDateString()}
                </p>
              </button>
              <button
                onClick={() => chat.deleteSession(s.id)}
                title="Delete conversation"
                aria-label={`Delete conversation ${s.title || "Untitled chat"}`}
                className="mr-2 flex h-7 w-7 flex-shrink-0 items-center justify-center text-muted-foreground opacity-0 transition-all duration-150 hover:bg-border hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          ))
        )}
      </div>
    </>
  );

  return (
    // Fixed under the sticky navbar instead of a 100dvh box in normal flow:
    // with nothing for the body to scroll, the mobile browser can't leave the
    // page scrolled (a black gap under the composer) after the on-screen
    // keyboard pushed the focused input into view and closed again.
    <div className="fixed inset-x-0 bottom-0 top-16 flex md:top-20">
      {/* Desktop history sidebar */}
      <aside className="hidden w-72 flex-shrink-0 flex-col border-r border-border lg:flex">
        {sessionList()}
      </aside>

      {/* Mobile history drawer — anchored below the sticky navbar (z-40), which
          always paints above this page's fixed container. Starting the drawer
          at the same top offset keeps its header from sliding behind the bar. */}
      {historyOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 md:top-20 lg:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setHistoryOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-[min(20rem,85vw)] flex-col border-r border-border bg-background">
            {sessionList(() => setHistoryOpen(false))}
          </div>
        </div>
      )}

      {/* Chat column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Slim toolbar (mobile history access + always-reachable new chat) */}
        <div className="flex items-center justify-between border-b border-border px-4 py-2 lg:hidden">
          <button
            onClick={() => setHistoryOpen(true)}
            className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors duration-150 hover:text-foreground"
          >
            <History className="h-3.5 w-3.5" strokeWidth={1.5} />
            History
          </button>
          <button
            onClick={() => chat.newChat()}
            className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent transition-colors duration-150 hover:text-foreground"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
            New chat
          </button>
        </div>

        <div className="min-h-0 flex-1">
          <MessageList
            messages={chat.messages}
            onSourceClick={setSelectedSource}
            emptyState={
              // min-h-full + justify-center (instead of centering the scroll
              // container itself) keeps the top reachable when the content is
              // taller than the viewport slice on phones.
              <div className="h-full overflow-y-auto px-5 py-6 sm:px-6 sm:py-8">
                <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col items-center justify-center text-center">
                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent sm:mb-4">
                    Ask Cortex
                  </p>
                  <h1 className="text-display-sm mb-4 max-w-3xl">
                    What would you like to know?
                  </h1>
                  <p className="mb-6 max-w-xl text-sm leading-normal text-muted-foreground sm:mb-10 sm:text-base">
                    Ask us anything about Cortex. This conversation draws on
                    our own documentation and handbook, with sources you can
                    explore. Start with Chat for a quick answer. Switch to Deep
                    Research for questions that span several sources.
                  </p>
                  <div className="grid w-full gap-2.5 sm:grid-cols-2 sm:gap-3">
                    {SUGGESTIONS.map((q) => (
                      <button
                        key={q}
                        onClick={() => chat.send(q)}
                        className="border border-border bg-card px-4 py-2.5 text-left text-sm text-muted-foreground transition-colors duration-150 hover:border-border-hover hover:text-foreground sm:py-3"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            }
          />
        </div>

        <div className="border-t border-border">
          <ChatInput
            onSend={chat.send}
            onStop={chat.stop}
            isLoading={chat.isLoading}
            mode={chat.mode}
            onModeChange={chat.setMode}
            modeOrder={["chat", "deep-research"]}
            autoFocus
          />
        </div>
      </div>

      {selectedSource && (
        <SourceModal
          source={selectedSource}
          onClose={() => setSelectedSource(null)}
        />
      )}
    </div>
  );
}
