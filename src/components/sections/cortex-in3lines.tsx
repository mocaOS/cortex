"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function CortexIn3Lines() {
  const codeLines = [
    "pip install cortex-sdk      # or use the MCP server",
    'cortex.ingest("./docs")     # entity extraction, graph build, all of it',
    'cortex.ask("what changed?") # hybrid search + graph traversal in one call',
  ];

  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
            <span className="w-8 h-px bg-accent" />
            Cortex in 3 lines
          </span>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <pre className="bg-muted border border-border p-6 md:p-8 font-mono text-sm md:text-base text-foreground overflow-x-auto">
              <code>
                {codeLines.map((line, i) => (
                  <div key={i} className="leading-relaxed">
                    {line}
                  </div>
                ))}
              </code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function BuiltForBuilders() {
  const bullets = [
    "MCP server out of the box — plugs into Claude Desktop, Cursor, your custom agent",
    "Free tier sized for real building: 3 apps, 50K events, 7-day warm window",
    "The Cortex Apps marketplace turns every channel (YouTube, GitHub, Slack, your custom source) into ingest",
    "Your graph is portable. Switch frameworks; keep your memory.",
  ];

  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
            <span className="w-8 h-px bg-accent" />
            Built for builders, not buyers
          </span>
          <ul className="space-y-4">
            {bullets.map((bullet, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-4 text-lg md:text-xl text-foreground"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="w-2 h-2 mt-3 bg-accent shrink-0" />
                {bullet}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function PricingForShipping() {
  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
            <span className="w-8 h-px bg-accent" />
            Pricing for shipping
          </span>
          <motion.p
            className="text-xl md:text-2xl text-foreground leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Free forever for solo builders. Pro at $49 when you ship to users.
            Business when your users want SSO.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export function ClosingCTA() {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("npx cortex init");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = "npx cortex init";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-6">
            <span className="w-8 h-px bg-accent" />
            Get started
          </span>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <ButtonLink href="#signup" variant="secondary" size="lg">
              Start building free
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 text-sm font-mono text-foreground border border-border px-4 py-3 hover:border-accent transition-colors"
            >
              <code className="text-accent">npx cortex init</code>
              {copied ? (
                <Check className="h-4 w-4 text-accent" strokeWidth={1.5} />
              ) : (
                <Copy className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
              )}
            </button>
            <ButtonLink
              href="https://github.com/cortex-so/cortex-sdk"
              variant="ghost"
              size="lg"
            >
              Read the SDK on GitHub
            </ButtonLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}