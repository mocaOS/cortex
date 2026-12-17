"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ArrowUp, Square } from "lucide-react";
import { Mode } from "@/types/chat";
import { cn } from "@/lib/utils";

interface Props {
  onSend: (message: string) => void;
  onStop: () => void;
  isLoading: boolean;
  mode: Mode;
  onModeChange: (mode: Mode) => void;
  /** Tighter spacing for the floating widget. */
  compact?: boolean;
  autoFocus?: boolean;
  /** Order of the mode toggle buttons. Defaults to Deep Research first. */
  modeOrder?: Mode[];
}

const DEFAULT_MODE_ORDER: Mode[] = ["deep-research", "chat"];
const MODE_LABELS: Record<Mode, string> = {
  "deep-research": "Deep Research",
  chat: "Chat",
};

export function ChatInput({
  onSend,
  onStop,
  isLoading,
  mode,
  onModeChange,
  compact,
  autoFocus,
  modeOrder = DEFAULT_MODE_ORDER,
}: Props) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-grow the textarea with its content, up to ~6 lines.
  const resize = useCallback(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 144)}px`;
  }, []);

  const handleSubmit = () => {
    if (!input.trim() || isLoading) return;
    onSend(input.trim());
    setInput("");
    // Collapse back to a single line after sending.
    requestAnimationFrame(resize);
  };

  // Re-measure when the placeholder changes with the mode, so a mode switch
  // never leaves the empty composer at a stale two-row height.
  useEffect(() => {
    resize();
  }, [mode, resize]);

  // Enter sends; Shift+Enter inserts a newline (multi-line questions).
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === "Escape" && isLoading) {
      onStop();
    }
  };

  // Focus on mount (pointer devices only — avoid popping the keyboard on
  // phones) and re-focus once an answer finishes streaming.
  const wasLoading = useRef(false);
  useEffect(() => {
    if (
      autoFocus &&
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);
  useEffect(() => {
    if (wasLoading.current && !isLoading) {
      if (window.matchMedia("(pointer: fine)").matches) {
        inputRef.current?.focus();
      }
    }
    wasLoading.current = isLoading;
  }, [isLoading]);

  const canSend = !!input.trim() && !isLoading;

  return (
    <div
      className={
        compact ? "px-3 pb-3 pt-2" : "px-3 pb-3 pt-2 sm:px-4 sm:pb-5 sm:pt-3"
      }
    >
      <div className="mx-auto max-w-3xl space-y-2">
        {/* Mode toggle — sharp segmented control, mono eyebrow style */}
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center border border-border">
            {modeOrder.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={mode === value}
                onClick={() => onModeChange(value)}
                className={cn(
                  "px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors duration-150",
                  mode === value
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {MODE_LABELS[value]}
              </button>
            ))}
          </div>
          {!compact && (
            <span className="hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:block">
              {mode === "deep-research"
                ? "Multi-step research across the knowledge graph"
                : "Quick, single-pass answers"}
            </span>
          )}
        </div>

        {/* Composer row */}
        <div className="flex items-stretch border border-border bg-input transition-colors duration-150 focus-within:border-accent">
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              resize();
            }}
            onKeyDown={handleKeyDown}
            // Both placeholders must fit one line in the 400px widget —
            // Chrome includes wrapped placeholder text in scrollHeight, so a
            // long placeholder grows the empty composer to two rows.
            placeholder={
              mode === "deep-research"
                ? "Ask a broader research question…"
                : "Ask anything about Cortex…"
            }
            className={cn(
              "max-h-36 flex-1 resize-none bg-transparent px-4 outline-none placeholder:text-muted-foreground",
              compact ? "py-2.5 text-[13px] leading-5" : "py-3 text-sm leading-5"
            )}
          />

          {isLoading ? (
            <button
              onClick={onStop}
              title="Stop"
              aria-label="Stop generating"
              className={cn(
                "flex flex-shrink-0 items-center justify-center border-l border-border text-foreground transition-colors duration-150 hover:bg-muted",
                compact ? "w-10" : "w-12"
              )}
            >
              <Square className="h-3.5 w-3.5 fill-current" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canSend}
              aria-label="Send"
              className={cn(
                "flex flex-shrink-0 items-center justify-center transition-colors duration-150",
                compact ? "w-10" : "w-12",
                canSend
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : "border-l border-border text-muted-foreground opacity-40"
              )}
            >
              <ArrowUp className="h-4 w-4" strokeWidth={2.2} />
            </button>
          )}
        </div>

        {!compact && (
          <p className="hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground/60 sm:block">
            Answers are generated from the Cortex handbook &amp; docs
            knowledge graph
          </p>
        )}
      </div>
    </div>
  );
}
