"use client";

import * as React from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What is Cortex?",
    answer:
      "Cortex gives every AI agent in your organization a living, traversable knowledge graph built from your documents, continuously updated, and accessible from any framework, any model, any pipeline. It's the memory backend that closes the gap between what the internet knows and what your organization knows. Around the core graph is a growing library of apps that ingest knowledge from more sources and unlock better workflows.",
  },
  {
    question: "How is Cortex different from a vector database?",
    answer:
      "Vector databases store embeddings for similarity search — but they can't traverse relationships, discover communities, or reason across multiple documents. Cortex builds a full knowledge graph with entities, relationships, and semantic structure. Our hybrid search combines vector, keyword, and graph traversal in a single call, with cross-encoder re-ranking. The graph accumulates value over time — entity relationships, community clusters, cross-document connections — that cannot be replicated by a raw vector store.",
  },
  {
    question: "What file formats do you support?",
    answer:
      "Cortex supports PDF, DOCX (Word), TXT, and Markdown files. Documents are automatically processed, chunked, and embedded. We're constantly adding support for more formats including spreadsheets, presentations, and web pages.",
  },
  {
    question: "Can I use Cortex with my existing LLM?",
    answer:
      "Yes. Cortex works with OpenAI, Anthropic Claude, and any LLM via LiteLLM. You can also use our Turbo Mode with GPU-accelerated open-source models. Bring your own API key or use our hosted inference.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. Your data is encrypted at rest and in transit. We include built-in prompt injection protection, granular API key permissions, and audit logging. Enterprise plans include SOC 2 compliance, SSO, and dedicated infrastructure options.",
  },
  {
    question: "Do you offer self-hosted options?",
    answer:
      "Yes. Cortex is built on open-source MOCA Library, which you can deploy on your own infrastructure. The cloud offering provides managed infrastructure, automatic updates, and premium support. Enterprise customers can also get dedicated single-tenant deployments.",
  },
  {
    question: "What apps are available?",
    answer:
      "Cortex offers a growing library of apps in two categories. Source apps ingest knowledge from platforms like YouTube and the web into your knowledge graph. Workflow apps — like the Chat Interface and Research Dashboard — provide better interfaces and integrations. Some apps are free with any plan, while premium apps can be unlocked with a one-time payment. New apps are added continuously.",
  },
  {
    question: "Can I request a custom app?",
    answer:
      "Yes. If you need an app tailored to your organization — whether it's a proprietary data source integration, a custom dashboard, or a bespoke workflow — you can submit a request describing what you need. Our team will provide a quote, and once accepted, payment is handled seamlessly through the same Stripe pipeline used for premium apps. Enterprise clients can also include custom app development as part of their plan.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Section Header */}
          <div className="lg:col-span-2">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              FAQ
            </span>
            <h2 className="text-display-sm text-foreground mb-4">
              Questions
            </h2>
            <p className="text-muted-foreground">
              Can't find what you're looking for? Reach out.
            </p>
          </div>

          {/* FAQ List */}
          <div className="lg:col-span-3">
            <div className="divide-y divide-border">
              {faqs.map((faq, index) => (
                <div key={index} className="py-6">
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="flex items-start justify-between w-full text-left gap-4"
                  >
                    <span className="text-lg font-semibold text-foreground pr-4">
                      {faq.question}
                    </span>
                    <span className="shrink-0 mt-1">
                      {openIndex === index ? (
                        <Minus
                          className="h-[18px] w-[18px] text-accent"
                          strokeWidth={1.5}
                        />
                      ) : (
                        <Plus
                          className="h-[18px] w-[18px] text-muted-foreground"
                          strokeWidth={1.5}
                        />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
