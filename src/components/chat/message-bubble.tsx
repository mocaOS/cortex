"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Check,
  ChevronRight,
  Copy,
  FileText,
  Info,
  Loader2,
  Sparkles,
} from "lucide-react";
import { ChatMessage, Source } from "@/types/chat";
import { ThinkingIndicator } from "./thinking-indicator";

interface Props {
  message: ChatMessage;
  onSourceClick: (source: Source) => void;
  // Conversation-wide source pool keyed by `sid`, accumulated across all
  // turns. Lets a message resolve `[src_N]` markers that point at documents
  // first retrieved on an earlier turn (the backend's additive source ledger).
  sourceLedger?: Map<string, Source>;
  /** Tighter type + spacing for the floating widget. */
  compact?: boolean;
}

// A resolved citation: which source `[src_N]` points to, and the compact
// 1-based number we actually render for it within this message.
type CitationMap = Map<string, { displayIndex: number; source: Source }>;

function CitationBadge({
  index,
  source,
  onClick,
}: {
  index: number;
  source: Source;
  onClick: () => void;
}) {
  return (
    <span
      className="chat-citation"
      title={source.metadata.filename}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      {index}
    </span>
  );
}

// Marker that survives markdown parsing (not a link, not a comment)
const CITE_PREFIX = "\u200Bcite:";
const CITE_SPLIT = /(\u200Bcite:\d+\u200B)/g;

// Citation patterns. The writer is instructed to cite as [src_1], [src_2], but
// models frequently group sources inside a single bracket: [src_1, src_3] or
// [src_1, 3, 6] — and often fold prose into the bracket too: [Handbook,
// src_6]. Match ANY bracket that contains at least one src_N (capturing
// leading space, and not a markdown link `[...](url)`), then pull only the
// citation ids out of it — the prose is dropped.
const CITATION_GROUP_REGEX = /(\s?)(\[[^\]]*?src_\d+[^\]]*\])(?!\()/g;

// Extract citation ids from a matched bracket group (brackets included). Keep
// only pure `src_N` / bare-number tokens, so folded prose is never mistaken
// for a source id.
function citationIdsFrom(group: string): string[] {
  const inner = group.replace(/^\[\s*/, "").replace(/\s*\]$/, "");
  const ids: string[] = [];
  for (const part of inner.split(/\s*[,;&]\s*|\s+and\s+/i)) {
    const mm = part.trim().match(/^(?:src_)?(\d+)$/i);
    if (mm) ids.push(mm[1]);
  }
  return ids;
}

export function MessageBubble({
  message,
  onSourceClick,
  sourceLedger,
  compact,
}: Props) {
  const [thinkingExpanded, setThinkingExpanded] = useState(false);
  const [userCollapsed, setUserCollapsed] = useState(false);
  const [copied, setCopied] = useState(false);
  const thinkingScrollRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isUser = message.role === "user";

  const handleCopy = () => {
    // Copy the prose without the inline citation brackets.
    const text = (message.content || "").replace(CITATION_GROUP_REGEX, "");
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 1500);
    });
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Thinking panel: auto-expanded while streaming (unless the user collapsed
  // it), collapsed by default once the answer settles. Derived, not synced —
  // `userCollapsed` governs the streaming phase, `thinkingExpanded` the
  // settled phase, so no effect is needed when streaming flips off.
  const thinkingCount = message.thinking?.length ?? 0;
  const isStreaming = message.isStreaming ?? false;
  const showThinkingSteps = isStreaming
    ? thinkingCount > 0 && !userCollapsed
    : thinkingExpanded;
  const toggleThinking = () => {
    if (isStreaming) setUserCollapsed(!userCollapsed);
    else setThinkingExpanded(!thinkingExpanded);
  };

  // Auto-scroll thinking steps to bottom
  useEffect(() => {
    if (thinkingScrollRef.current && isStreaming) {
      thinkingScrollRef.current.scrollTop =
        thinkingScrollRef.current.scrollHeight;
    }
  }, [thinkingCount, isStreaming]);

  // Resolve every `[src_N]` in the answer. N is the backend's
  // conversation-stable `sid`, not a positional index — look it up by `sid`,
  // first in this message's own sources, then in the conversation-wide ledger,
  // and finally fall back to positional (`src_N` → sources[N-1]) for legacy
  // responses that carry no `sid`. Cited sources are renumbered compactly
  // (1..k in order of first appearance) so the inline badges and the source
  // strip share one consistent numbering.
  const { processedContent, citedSources, citationMap } = useMemo(() => {
    const content = message.content || "";
    const empty = {
      processedContent: content,
      citedSources: [] as Source[],
      citationMap: new Map() as CitationMap,
    };
    if (!content) return empty;

    const resolve = (sid: string): Source | undefined => {
      const local = message.sources?.find((s) => s.sid === sid);
      if (local) return local;
      const fromLedger = sourceLedger?.get(sid);
      if (fromLedger) return fromLedger;
      const idx = parseInt(sid, 10) - 1;
      return message.sources?.[idx];
    };

    const map: CitationMap = new Map();
    const cited: Source[] = [];
    let m: RegExpExecArray | null;
    const scan = new RegExp(CITATION_GROUP_REGEX.source, "g");
    while ((m = scan.exec(content)) !== null) {
      const nums = citationIdsFrom(m[2]);
      for (const sid of nums) {
        if (map.has(sid)) continue;
        const source = resolve(sid);
        if (source) map.set(sid, { displayIndex: cited.push(source), source });
      }
    }

    // Only markers we can actually resolve become citation badges. A group
    // whose numbers all resolve to nothing is stripped — along with any space
    // in front of it — so it never renders as literal "[src_1]" text.
    const processed = content.replace(
      CITATION_GROUP_REGEX,
      (full, ws, group) => {
        const nums = citationIdsFrom(group);
        const markers = nums
          .filter((sid) => map.has(sid))
          .map((sid) => `${CITE_PREFIX}${sid}\u200B`)
          .join("");
        return markers ? `${ws}${markers}` : "";
      }
    );

    return { processedContent: processed, citedSources: cited, citationMap: map };
  }, [message.content, message.sources, sourceLedger]);

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div
          className={`max-w-[85%] whitespace-pre-wrap bg-accent px-4 py-2.5 leading-snug text-accent-foreground ${
            compact ? "text-[13px]" : "text-sm md:max-w-[70%]"
          }`}
        >
          {message.content}
        </div>
      </div>
    );
  }

  const hasThinking = message.thinking && message.thinking.length > 0;
  const hasSources = citedSources.length > 0;

  return (
    <div className="flex justify-start">
      <div className="w-full max-w-[95%] space-y-2 md:max-w-[85%]">
        {/* Thinking steps card */}
        {hasThinking && (
          <div className="overflow-hidden border border-border bg-card text-xs">
            <button
              onClick={toggleThinking}
              className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-muted-foreground transition-colors hover:text-foreground"
            >
              <Sparkles className="h-3.5 w-3.5 flex-shrink-0 text-accent" />
              <span className="flex-1 font-mono text-[10.5px] font-medium uppercase tracking-wider">
                {isStreaming
                  ? "Thinking…"
                  : `Thinking · ${message.thinking!.length} steps`}
              </span>
              {isStreaming ? (
                <Loader2 className="h-3.5 w-3.5 flex-shrink-0 animate-spin" />
              ) : (
                <ChevronRight
                  className={`h-3 w-3 transition-transform ${
                    showThinkingSteps ? "rotate-90" : ""
                  }`}
                />
              )}
            </button>
            {showThinkingSteps && (
              <div
                ref={thinkingScrollRef}
                className="max-h-[200px] overflow-y-auto px-3.5 pb-2.5"
              >
                {message.thinking!.map((step, i) => (
                  <div key={i} className="flex gap-3 py-0.5 leading-relaxed">
                    <span className="w-4 flex-shrink-0 select-none text-right font-mono tabular-nums text-muted-foreground/60">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground">{step}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Sub-questions (Deep Research research areas) */}
        {message.subQuestions && message.subQuestions.length > 0 && (
          <div className="border border-border bg-card px-3.5 py-2.5 text-xs text-muted-foreground">
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-wider">
              Research areas
            </span>
            <ul className="ml-3 mt-1.5 list-disc space-y-0.5 text-foreground">
              {message.subQuestions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Retrieval progress */}
        {message.isStreaming &&
          message.retrieval &&
          message.retrieval.length > 0 && (
            <div className="flex items-center gap-2 px-1 font-mono text-xs text-muted-foreground">
              <Loader2 className="h-3 w-3 flex-shrink-0 animate-spin" />
              <span>{message.retrieval[message.retrieval.length - 1]}</span>
            </div>
          )}

        {/* Main answer card */}
        <div
          className={`group/answer relative border border-border bg-card px-4 py-3.5 leading-relaxed ${
            compact ? "text-[13px]" : "text-sm"
          } ${!message.content && message.isStreaming ? "w-fit" : ""}`}
        >
          {/* Copy answer — appears on hover once the answer settled */}
          {!message.isStreaming && message.content && (
            <button
              onClick={handleCopy}
              title={copied ? "Copied" : "Copy answer"}
              aria-label={copied ? "Copied" : "Copy answer"}
              className={`absolute right-2 top-2 flex h-7 w-7 items-center justify-center opacity-0 transition-all hover:bg-muted focus-visible:opacity-100 group-hover/answer:opacity-100 ${
                copied ? "text-accent" : "text-muted-foreground"
              }`}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          )}
          {message.content ? (
            <div className="chat-markdown">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  p: ({ children, ...props }) => (
                    <p {...props}>
                      {injectCitations(children, citationMap, onSourceClick)}
                    </p>
                  ),
                  li: ({ children, ...props }) => (
                    <li {...props}>
                      {injectCitations(children, citationMap, onSourceClick)}
                    </li>
                  ),
                  strong: ({ children, ...props }) => (
                    <strong {...props}>
                      {injectCitations(children, citationMap, onSourceClick)}
                    </strong>
                  ),
                  em: ({ children, ...props }) => (
                    <em {...props}>
                      {injectCitations(children, citationMap, onSourceClick)}
                    </em>
                  ),
                }}
              >
                {processedContent}
              </ReactMarkdown>
            </div>
          ) : message.isStreaming ? (
            <ThinkingIndicator message={message} />
          ) : null}

          {/* Sources strip inside the answer card */}
          {hasSources && !message.isStreaming && (
            <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-border pt-3">
              {citedSources.map((source, i) => (
                <button
                  key={`${source.chunk_id}-${i}`}
                  onClick={() => onSourceClick(source)}
                  className="inline-flex items-center gap-1.5 bg-muted px-2.5 py-1 text-[11.5px] text-foreground transition-colors hover:bg-border"
                >
                  <span className="font-mono text-[10px] leading-none text-muted-foreground">
                    [{i + 1}]
                  </span>
                  <FileText className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" />
                  <span className="max-w-[160px] truncate">
                    {source.metadata.filename}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Answer-quality notice — the backend flags a canned safety refusal
              (refused) or a token-capped answer (truncated) on its done frame;
              without this both read exactly like a complete answer. */}
          {!message.isStreaming && (message.refused || message.truncated) && (
            <div className="mt-3 flex items-start gap-2 border-t border-border pt-3 text-xs leading-snug text-muted-foreground">
              <Info
                className="mt-0.5 h-3.5 w-3.5 flex-shrink-0"
                aria-hidden="true"
              />
              <span>
                {message.refused
                  ? "This question was declined by the safety filter. Rephrase it as a plain question about the content."
                  : "This answer was cut short at the length limit. Ask again or narrow the question."}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function injectCitations(
  children: React.ReactNode,
  citationMap: CitationMap,
  onSourceClick: (source: Source) => void
): React.ReactNode {
  if (!children) return children;
  if (!citationMap.size) return children;

  const childArray = Array.isArray(children) ? children : [children];

  return childArray.flatMap((child, i) => {
    if (typeof child !== "string") return child;

    const parts = child.split(CITE_SPLIT);
    if (parts.length === 1) return child;

    return parts.map((part, j) => {
      const match = part.match(/\u200Bcite:(\d+)\u200B/);
      if (match) {
        const cite = citationMap.get(match[1]);
        if (cite) {
          return (
            <CitationBadge
              key={`c-${i}-${j}`}
              index={cite.displayIndex}
              source={cite.source}
              onClick={() => onSourceClick(cite.source)}
            />
          );
        }
        return null;
      }
      return part || null;
    });
  });
}
