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
      "Cortex is built by MOCA (Museum of Crypto Art), a Creative Lab building at the intersection of art and technology. We built it for our own archive and released it as open source so others can use it with theirs.",
  },
  {
    question: "Why did MOCA need Cortex?",
    answer:
      "Our archive grew across collections, exhibitions, essays, and research. Running The Library showed us the limits of conventional document search: answers did not always show their source, and context was easily lost when a conversation or model changed. We built Cortex to keep that history connected and checkable.",
  },
  {
    question: "How can I run my own copy?",
    answer:
      "Cortex is Apache-2.0 and self-hosted: one process over one SQLite file. There is no account, no invoices, and no telemetry. Two commands start it — npx @mocaos/cortex init and npx @mocaos/cortex serve — and Docker or Coolify work if you want containers.",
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
    title: "Knowledge should outlast the conversation",
    description:
      "Sessions end, models change, and tools come and go. The record of what a team learned should stay useful.",
  },
  {
    icon: ShieldCheck,
    title: "Always credit the source",
    description:
      "Every claim keeps its author and source attached, so anyone can follow an answer back to the passage it used and check it for themselves.",
  },
  {
    icon: Globe,
    title: "Knowledge should belong to you",
    description:
      "Cortex is Apache-2.0, built on open standards, and works with any model, framework, or harness. Your knowledge graph is one file you own, with no telemetry.",
  },
  {
    icon: Users,
    title: "Leave room for different perspectives",
    description:
      "When two sources disagree, both accounts stay visible. When something changes, record a correction and your agent can carry it forward next time.",
  },
];

const historyMilestones = [
  {
    date: "April 2025",
    title: "Release of The Library",
    description:
      "We introduced The Library to help people explore years of writing and history around crypto art. Exhibitions, essays, and community archives came together in one searchable place, with sources shown alongside the story so anyone could check how it was told.",
    href: "https://museumofcrypto.substack.com/p/moca-proudly-introduces-the-library",
    linkLabel: "Read the original announcement",
  },
  {
    date: "Late 2025",
    title: "Cortex is being born",
    description:
      "Running The Library in production showed us the limits of conventional document search. We began shaping Cortex as an open-source way to keep research connected, preserve corrections, and attach every source — and soon had a product of our own.",
    href: "https://docs.cortex.eco/v1-vs-v2",
    linkLabel: "Read the v1 \u2192 v2 history",
  },
  {
    date: "July 2026",
    title: "Launching the Cortex Cloud",
    description:
      "We launched Cortex Cloud alongside the public release of Cortex, giving builders and teams an open memory layer and a managed way to run it. Knowledge stayed portable in one file, so teams could host it themselves or start on Cloud without losing ownership.",
    href: "https://x.com/MuseumofCrypto/status/2077391777489641733",
    linkLabel: "View the July 2026 launch post",
  },
  {
    date: "December 2026",
    title: "Launch of Cortex V2",
    description:
      "Suppose an exhibition catalogue and an artist\u2019s notes disagree on a date. Cortex v2 lets you compare both accounts, trace each date to its source, and carry a correction forward. The stack also became light and powerful enough that Cortex Cloud was unnecessary, making local-first the default.",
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
                Our Story
              </span>
              <h1 className="text-display-sm md:text-display text-foreground mb-6">
                Why a museum
                <br />
                <span className="text-accent">built Cortex</span>
              </h1>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We&rsquo;re the Museum of Crypto Art (MOCA). Over the years,
                we&rsquo;ve grown into a Creative Lab building at the
                intersection of art and technology.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Where was a work first shown? How did the artist describe it at
                the time? We started The Library to help people explore
                questions like these across years of writing about crypto art.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                When we began researching our archive with AI agents, starting a
                new conversation or switching models often meant piecing the same
                story together again.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We built Cortex so we could pick up where we left off, with the
                sources still close at hand. Today it is open source, so anyone
                can build that kind of memory for their own work.
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="border border-border p-8 bg-muted">
                <p className="text-lg text-foreground leading-relaxed mb-6">
                  &ldquo;We will ensure that sources of information are
                  communicated as clearly as the information itself.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-accent" />
                  <a
                    href="https://museumofcrypto.substack.com/p/moca-proudly-introduces-the-library"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground font-mono hover:text-accent transition-colors"
                  >
                    Maxwell Cohen &middot; Museum of Crypto Art &middot; April 2025
                  </a>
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
                Four ideas behind Cortex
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
                About MOCA
              </span>
              <h2 className="text-display-sm text-foreground mb-6">
                A Creative Lab at the intersection of art and technology
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We&rsquo;re{" "}
                <a
                  href="https://museumofcryptoart.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-accent transition-colors"
                >
                  MOCA
                </a>{" "}
                (Museum of Crypto Art), a Creative Lab building at the
                intersection of art and technology. Our work brings collections,
                research, and new tools together, with{" "}
                <a
                  href="https://museumofcryptoart.com/library"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-accent transition-colors"
                >
                  The Library
                </a>{" "}
                as one place to explore the history and ideas of crypto art.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Cortex began as the memory layer we needed for our own archive.
                As we built it, we realized other people and organizations faced
                the same problem, so we made it open source.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-4">
              <div className="border border-border p-6 bg-muted">
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-2">
                  Explore MOCA
                </h3>
                <ul className="space-y-2">
                  {[
                    { href: "https://museumofcryptoart.com", label: "MOCA" },
                    { href: "https://museumofcryptoart.com/library", label: "The Library" },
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
                From The Library to an open memory layer
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Cortex grew out of work we still do every day: caring for a
                collection, keeping its history connected, and helping people
                find the sources behind the story. Here is how it took shape.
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
        subtitle="Where Cortex came from, and why we made it open source."
      />
      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Give your agents somewhere to remember.
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Cortex is open source under Apache-2.0. Run it yourself, with no
            telemetry, and see what happens when every answer comes with a
            source.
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
