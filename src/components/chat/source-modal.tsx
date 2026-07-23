"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { FileText, Loader2, X } from "lucide-react";
import { Source } from "@/types/chat";
import { fetchDocumentContent } from "@/lib/chat/api";

interface Props {
  source: Source;
  onClose: () => void;
}

/**
 * The document behind a citation. Loads the full document content and shows
 * the cited chunk highlighted in context: surrounding text dimmed, the chunk
 * marked with an accent border and auto-scrolled into view. Falls back to
 * showing just the chunk if the document can't be loaded.
 */
export function SourceModal({ source, onClose }: Props) {
  const [fullContent, setFullContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const highlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;

    fetchDocumentContent(source.document_id)
      .then((doc) => {
        if (cancelled) return;
        const chunkContents = doc.chunks
          .sort((a, b) => a.chunk_index - b.chunk_index)
          .map((c) => c.content);
        setFullContent(chunkContents.join("\n\n"));
      })
      .catch(() => {
        /* fall back to the chunk we already have */
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [source.document_id]);

  // Scroll the highlighted chunk into view once the document has rendered.
  useEffect(() => {
    if (fullContent && highlightRef.current) {
      const id = setTimeout(() => {
        highlightRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);
      return () => clearTimeout(id);
    }
  }, [fullContent]);

  function renderContent() {
    if (loading) {
      return (
        <div className="flex items-center justify-center gap-2 py-12 text-[13px] text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading document…
        </div>
      );
    }

    // Document unavailable — show the chunk alone.
    if (!fullContent) {
      return (
        <div className="chat-markdown text-sm">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {source.content}
          </ReactMarkdown>
        </div>
      );
    }

    const chunkText = source.content.trim();
    const idx = fullContent.indexOf(chunkText);

    // Chunk not found verbatim (backend may normalize whitespace) — show the
    // whole document without a highlight rather than nothing.
    if (idx === -1) {
      return (
        <div className="chat-markdown text-sm">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {fullContent}
          </ReactMarkdown>
        </div>
      );
    }

    const before = fullContent.slice(0, idx);
    const after = fullContent.slice(idx + chunkText.length);

    return (
      <>
        {before && (
          <div className="chat-markdown text-sm opacity-55">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{before}</ReactMarkdown>
          </div>
        )}
        <div
          ref={highlightRef}
          className="chat-markdown my-2 border-l-2 border-accent py-2 pl-4 text-sm"
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{chunkText}</ReactMarkdown>
        </div>
        {after && (
          <div className="chat-markdown text-sm opacity-55">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{after}</ReactMarkdown>
          </div>
        )}
      </>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Source: ${source.metadata.filename}`}
    >
      <div
        className="flex max-h-[80dvh] w-full max-w-2xl flex-col border border-border bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <FileText className="h-4 w-4 flex-shrink-0 text-accent" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">
              {source.metadata.filename}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {`Relevance ${(source.score * 100).toFixed(0)}%`}
              {source.metadata.rerank_score !== undefined &&
                ` · Rerank ${(source.metadata.rerank_score * 100).toFixed(0)}%`}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">{renderContent()}</div>
      </div>
    </div>
  );
}
