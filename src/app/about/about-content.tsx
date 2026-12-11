"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Brain, Globe, Users, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { PageFAQ } from "@/components/sections/page-faq";

const aboutFaqs = [
  {
    question: "Who built Cortex?",
    answer:
      "Cortex is built by the Museum of Crypto Art (MOCA), which pioneered AI infrastructure through managing one of the world\u2019s largest digital art collections. The need to give AI agents genuine understanding of institutional knowledge led to Cortex.",
  },
  {
    question: "Is Cortex open source?",
    answer:
      "Yes. Cortex is Apache-2.0 and self-hosted: one process over one SQLite file. There is no account, no invoices, and no telemetry. Two commands start it — npx @mocaos/cortex init and npx @mocaos/cortex serve — and Docker or Coolify work if you want containers.",
  },
  {
    question: "How does Cortex relate to MOCA?",
    answer:
      "MOCA (Museum of Crypto Art) is the parent organization. Cortex emerged from MOCA\u2019s need to manage institutional knowledge across a complex digital art ecosystem. It is now an open-source memory layer any organization can run.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const values = [
  {
    icon: Brain,
    title: "Memory is infrastructure",
    description:
      "The gap between a useful agent and a dangerous one is not model size — it is what the agent knows about your world. We make institutional knowledge a first-class infrastructure layer, small enough to run anywhere.",
  },
  {
    icon: ShieldCheck,
    title: "Accountability by default",
    description:
      "Every claim carries a signature, an author, and a source. Conflicting claims stay visible instead of being silently overwritten, and forgetting reaches every derived artifact. Memory should survive an audit.",
  },
  {
    icon: Globe,
    title: "Open ecosystem",
    description:
      "Cortex is Apache-2.0 and built on open standards. Any framework, any model, any harness. No vendor lock-in, no external database, no telemetry. Your knowledge graph is a file you own.",
  },
  {
    icon: Users,
    title: "Built for teams",
    description:
      "Every department — engineering, sales, support, legal — has institutional knowledge that agents need. Cortex surfaces it all through one accountable graph, with scoped access and visible provenance.",
  },
];

const historyMilestones = [
  {
    date: "2025",
    title: "MOCA launches The Library",
    description:
      "The Museum of Crypto Art originally launched The Library in 2025 on R2R to make years of crypto art history, exhibitions, essays, and community archives searchable in one place.",
    href: "https://museumofcrypto.substack.com/p/moca-proudly-introduces-the-library",
    linkLabel: "Read the original Substack announcement",
  },
  {
    date: "Late 2025",
    title: "Starting our own knowledge graph stack",
    description:
      "Running The Library in production made the limits of conventional document search obvious. Later in 2025, MOCA began building Cortex — an open-source knowledge graph stack engineered specifically for structured institutional memory.",
  },
  {
    date: "July 2026",
    title: "Cortex launches",
    description:
      "MOCA publicly launched Cortex in July 2026, proving that builders and teams wanted an open, self-hosted knowledge graph they actually owned rather than another black-box retrieval service.",
    href: "https://x.com/MuseumofCrypto/status/2077391777489641733",
    linkLabel: "View the July 2026 launch post",
  },
  {
    date: "December 2026",
    title: "Cortex v2",
    description:
      "Rebuilt from the ground up into a single process over one embedded SQLite file (< 60 MB RAM, < 300 ms cold start). Cortex v2 introduced Ed25519 signed provenance, bi-temporal contested beliefs, crypto-shred forgetting, poisoning defense, honest abstention, keyless-to-full-stack modular Tiers A–D with automatic agent self-setup, native MCP and SDKs, and 13 zero-dependency connectors.",
    href: "https://github.com/mocaOS/cortex-app",
    linkLabel: "Explore the repository on GitHub",
  },
];

export function AboutContent() {
  return (
    <>
      {/* Hero — image only */}
      <section className="relative overflow-hidden border-b border-border h-[42vh] min-h-[320px] md:h-[52vh]">
        <Image
          src="/Background_05.jpg"
          alt="Abstract Cortex visual for the mission behind the AI agent memory layer"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center -z-10 select-none pointer-events-none"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/60 via-transparent to-background" />
      </section>

      {/* Mission */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <motion.div
            className="grid lg:grid-cols-[1.6fr_1fr] gap-16 items-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 block">
                Our Mission
              </span>
              <h1 className="text-display-sm md:text-display text-foreground mb-6">
                Institutional memory
                <br />
                <span className="text-accent">for the agentic era</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Cortex gives every AI agent in your organization a living,
                accountable knowledge graph built from your own sources &mdash;
                turning scattered institutional knowledge into an asset you can
                query, cite, and audit.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Your AI agents know what the internet knows. They don&apos;t know
                what your institution knows — your processes, your history, your
                decisions, your people.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Cortex closes that gap. Connectors, repositories, and direct
                writes feed one typed graph with signed provenance. FTS5, vector,
                and structural retrieval run in the same process, and modular
                tiers add capability without re-indexing. The whole thing is one
                SQLite file any agent can read, write, and reason over.
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="border border-border p-8 bg-muted">
                <p className="text-lg text-foreground leading-relaxed mb-6">
                  &ldquo;The difference between a useful agent and a dangerous
                  one is not model size but what it knows about your
                  world.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-accent" />
                  <span className="text-sm text-muted-foreground font-mono">
                    Cortex founding principle
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="mb-16">
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 block">
                What We Believe
              </span>
              <h2 className="text-display-sm text-foreground">
                Principles that guide every decision
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="border border-border p-8 bg-background"
                >
                  <value.icon
                    className="h-8 w-8 text-accent mb-4"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* MOCA origin */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <motion.div
            className="grid lg:grid-cols-[1.6fr_1fr] gap-16 items-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 block">
                Our Origin
              </span>
              <h2 className="text-display-sm text-foreground mb-6">
                Built by the Museum of Crypto Art
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Cortex is built by{" "}
                <a
                  href="https://museumofcryptoart.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-accent transition-colors"
                >
                  MOCA
                </a>
                , the Museum of Crypto Art — an organization that has spent
                years building infrastructure at the intersection of culture,
                technology, and community.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The challenge MOCA faced — preserving and surfacing decades of
                institutional knowledge across a distributed team — is the
                challenge every organization faces. Cortex is the solution we
                built for ourselves, and now offer to the world.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="border border-border p-6 bg-muted">
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-2">
                  MOCA Ecosystem
                </h3>
                <ul className="space-y-2">
                  {[
                    { href: "https://museumofcryptoart.com", label: "The Museum" },
                    { href: "https://codex.decc0s.com", label: "Art DeCC0s" },
                    { href: "https://vibe.museumofcryptoart.com", label: "Vibe Studio" },
                  ].map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-foreground hover:text-accent transition-colors flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* History */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="mb-16 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 block">
                Our History
              </span>
              <h2 className="text-display-sm text-foreground mb-4">
                From MOCA&apos;s Library to an open memory layer
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Cortex grew out of real production archives &mdash; evolving from
                an R2R-powered museum library into a compact, accountable
                knowledge graph built for the agentic era.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {historyMilestones.map((milestone) => (
                <motion.div
                  key={milestone.date}
                  variants={itemVariants}
                  className="border border-border p-8 bg-background flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-mono uppercase tracking-widest text-accent">
                        {milestone.date}
                      </span>
                      <div className="h-px flex-1 bg-border" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">
                      {milestone.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                  {milestone.href && milestone.linkLabel && (
                    <div className="mt-6 pt-4 border-t border-border">
                      <a
                        href={milestone.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-foreground hover:text-accent transition-colors"
                      >
                        {milestone.linkLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </a>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <PageFAQ
        faqs={aboutFaqs}
        sectionLabel="About FAQ"
        title="About Cortex"
        subtitle="Background on the team and technology behind Cortex."
      />
      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Ready to give your agents real memory?
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Apache-2.0, self-hosted, zero telemetry. See what happens when agents
            can cite your institution instead of guessing at it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink
              href="https://github.com/mocaOS/cortex-app" target="_blank" rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Get Cortex on GitHub
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Get in Touch
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
