"use client";

import * as React from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PageFAQProps {
  faqs: Array<{ question: string; answer: string }>;
  sectionLabel?: string;
  title?: string;
  subtitle?: string;
}

export function PageFAQ({
  faqs,
  sectionLabel = "FAQ",
  title = "Questions",
  subtitle = "Can't find what you're looking for? Reach out.",
}: PageFAQProps) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="border-b border-border">
      <div className="section-container py-20 md:py-28">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Section Header */}
          <div className="lg:col-span-2">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              {sectionLabel}
            </span>
            <h2 className="text-display-sm text-foreground mb-4">
              {title}
            </h2>
            <p className="text-muted-foreground">
              {subtitle}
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
