"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, MessageSquare, SquarePen, X } from "lucide-react";
import { Source } from "@/types/chat";
import { useCortexChat } from "@/lib/chat/use-cortex-chat";
import { MessageList } from "./message-list";
import { ChatInput } from "./chat-input";
import { SourceModal } from "./source-modal";

const SUGGESTIONS = [
  "What is Cortex?",
  "How do AI agents connect to Cortex?",
  "How do modular Tiers A to D work?",
];

/**
 * Floating support chat, mounted globally in the root layout. The fullscreen
 * button hands the visitor over to /ask — both surfaces share the same
 * localStorage history and active conversation, so nothing is lost.
 */
export function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);
  const chat = useCortexChat();

  // The /ask page IS the fullscreen version of this widget.
  if (pathname === "/ask") return null;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.25, 0, 0, 1] }}
            className="fixed bottom-24 right-4 z-40 flex w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden border border-border bg-background shadow-2xl shadow-black/50 md:right-6"
            // Capped so the panel never slides under the sticky navbar
            // (4rem) on short viewports: 4rem nav + 1rem gap + 6rem launcher
            // clearance.
            style={{ height: "min(600px, calc(100dvh - 11rem))" }}
            role="dialog"
            aria-label="Ask Cortex support chat"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3">
              <span className="h-2 w-2 flex-shrink-0 bg-accent" aria-hidden />
              <span className="flex-1 font-mono text-xs font-medium uppercase tracking-wider">
                Ask Cortex
              </span>
              <button
                onClick={chat.newChat}
                title="New chat"
                aria-label="Start a new chat"
                className="flex h-7 w-7 items-center justify-center text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
              >
                <SquarePen className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <Link
                href="/ask"
                title="Open fullscreen"
                aria-label="Open the full Ask Cortex page"
                className="flex h-7 w-7 items-center justify-center text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
              <button
                onClick={() => setOpen(false)}
                title="Close"
                aria-label="Close chat"
                className="flex h-7 w-7 items-center justify-center text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Messages */}
            <div className="min-h-0 flex-1">
              <MessageList
                messages={chat.messages}
                onSourceClick={setSelectedSource}
                compact
                emptyState={
                  <div className="h-full overflow-y-auto px-5 py-5">
                    <div className="flex min-h-full flex-col items-center justify-center text-center">
                      <div className="accent-bar mb-5" />
                      <h2 className="mb-1.5 text-lg font-bold tracking-tight">
                        Questions? Ask Cortex.
                      </h2>
                      <p className="mb-6 text-[13px] leading-normal text-muted-foreground">
                        Answers come straight from our own knowledge graph
                        &mdash; the Cortex handbook and docs, with sources
                        cited.
                      </p>
                      <div className="flex w-full flex-col gap-2">
                        {SUGGESTIONS.map((q) => (
                          <button
                            key={q}
                            onClick={() => chat.send(q)}
                            className="border border-border px-3 py-2 text-left text-[13px] text-muted-foreground transition-colors duration-150 hover:border-border-hover hover:text-foreground"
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

            {/* Composer */}
            <div className="border-t border-border">
              <ChatInput
                onSend={chat.send}
                onStop={chat.stop}
                isLoading={chat.isLoading}
                mode={chat.mode}
                onModeChange={chat.setMode}
                compact
                autoFocus
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher bubble */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Ask Cortex chat" : "Open Ask Cortex chat"}
        aria-expanded={open}
        className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-black/40 transition-all duration-150 hover:bg-accent/90 active:translate-y-px md:bottom-6 md:right-6"
      >
        {open ? (
          <X className="h-5 w-5" strokeWidth={2} />
        ) : (
          <MessageSquare className="h-5 w-5" strokeWidth={2} />
        )}
      </button>

      {selectedSource && (
        <SourceModal
          source={selectedSource}
          onClose={() => setSelectedSource(null)}
        />
      )}
    </>
  );
}
