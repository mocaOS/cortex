"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { apps } from "@/data/apps";
import { ButtonLink } from "@/components/ui/button";
import { PageFAQ } from "@/components/sections/page-faq";

const appsFaqs = [
  {
    question: "What are Cortex apps?",
    answer:
      "Cortex apps extend the platform in two ways: Source apps ingest knowledge from external platforms like YouTube into your knowledge graph (Web Import and Git Integration for GitHub, GitLab, and Gitea are built into Cortex). Workflow apps \u2014 like the companion Cortex Chat \u2014 provide purpose-built interfaces for interacting with your knowledge.",
  },
  {
    question: "Are apps free?",
    answer:
      "Yes. Every app available today is free with any Cortex plan, including Cortex Chat and Hermes Agent — and Web Import and Git Integration are built right into the platform. A tier of premium apps is on the way, like the upcoming YouTube Importer, built to give your Cortex instance additional reach and capabilities.",
  },
  {
    question: "Can I build custom apps?",
    answer:
      "Yes. You can submit a request for custom apps tailored to your organization \u2014 proprietary data source integrations, custom dashboards, or bespoke workflows. Enterprise clients can include custom app development as part of their plan.",
  },
  {
    question: "What is Hermes Agent and how does it work with Cortex?",
    answer:
      "Hermes Agent is Nous Research's open-source, self-improving agent harness \u2014 our recommended way to run agents on top of Cortex. Install the open-standard Cortex skill and Hermes gains your organization's knowledge graph as long-term memory: it reads grounded context for answers and writes back what it learns, so it persists and improves across sessions instead of starting cold.",
  },
  {
    question: "What is the Skills Hub?",
    answer:
      "The Skills Hub at cortexskills.org is a registry of agent skills powered by Cortex. It enables AI agents to discover and use organizational capabilities through the open skill standard, extending Cortex beyond document retrieval into actionable agent workflows.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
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

export default function AppsPage() {
  const sourceApps = apps.filter((app) => app.category === "source");
  const workflowApps = apps.filter((app) => app.category === "workflow");

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <Image
          src="/Background_04.jpg"
          alt="Abstract Cortex visual for the apps that feed your knowledge graph"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center -z-10 select-none pointer-events-none"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="section-container py-20 md:py-28">
          <div className="max-w-2xl">
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px bg-accent" />
              App Library
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Apps that multiply
              <br />
              <span className="text-accent">
                your knowledge graph
              </span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Ingest knowledge from more sources. Unlock better workflows.
              Explore the app library &mdash; with premium apps on the way &mdash;
              or request a custom build for your team.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Source Apps */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Source Integrations
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Import knowledge
              <br />
              <span className="text-muted-foreground">from any platform</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Source apps pull knowledge from external platforms into your
              knowledge graph. Connect the tools your team already uses.
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {sourceApps.map((app) => (
              <motion.div key={app.id} variants={itemVariants}>
                <div className="border border-border p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <app.icon
                      className="h-8 w-8 md:h-10 md:w-10 text-accent"
                      strokeWidth={1.5}
                    />
                    <span
                      className={`text-xs font-mono uppercase tracking-wider px-2 py-1 ${
                        app.comingSoon
                          ? "border border-border text-muted-foreground"
                          : app.badge === "Premium"
                            ? "bg-accent/10 text-accent"
                            : "bg-foreground/5 text-muted-foreground"
                      }`}
                    >
                      {app.comingSoon ? "Coming Soon" : app.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                    {app.name}
                  </h3>
                  <p className="text-sm text-accent mb-4">{app.tagline}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {app.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Workflow Apps */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Workflow Tools
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Better interfaces.
              <br />
              <span className="text-muted-foreground">
                Seamless integrations.
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Workflow apps give you better ways to interact with your knowledge
              graph and integrate Cortex into your existing processes.
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {workflowApps.map((app) => (
              <motion.div key={app.id} variants={itemVariants}>
                <div className="border border-border bg-background p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <app.icon
                      className="h-8 w-8 md:h-10 md:w-10 text-accent"
                      strokeWidth={1.5}
                    />
                    <span className="text-xs font-mono uppercase tracking-wider px-2 py-1 bg-foreground/5 text-muted-foreground">
                      {app.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                    {app.name}
                  </h3>
                  <p className="text-sm text-accent mb-4">{app.tagline}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {app.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Hermes Agent — recommended harness, integrates Cortex via the Cortex skill */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-12">
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px bg-accent" />
              Long-Term Alignment
            </motion.span>
            <motion.h2
              className="text-display-sm md:text-display text-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Hermes Agent &amp; Cortex.
              <br />
              <span className="text-muted-foreground">
                The recommended harness, with real memory.
              </span>
            </motion.h2>
            <motion.p
              className="text-muted-foreground text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <a
                href="https://hermes-agent.nousresearch.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-semibold"
              >
                Hermes Agent
              </a>{" "}
              is Nous Research&apos;s open-source, self-improving agent harness
              &mdash; our recommended way to run agents on top of Cortex.
              Install the Cortex skill and Hermes gains your organization&apos;s
              knowledge graph as long-term memory, so it persists, learns, and
              grows across sessions instead of starting cold.
            </motion.p>
          </div>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div variants={itemVariants}>
              <div className="border border-border p-6 md:p-8 h-full hover:border-border-hover transition-colors duration-150">
                <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
                  The Harness
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                  Hermes Agent
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nous Research&apos;s open-source, self-improving agent. A
                  closed learning loop &mdash; persistent memory, autonomous
                  skill creation, and a deepening model of who you are across
                  sessions. Built to last decades, not demo cycles.
                </p>
              </div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="border border-border p-6 md:p-8 h-full hover:border-border-hover transition-colors duration-150">
                <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
                  The Memory
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                  Cortex Knowledge Graph
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your organization&apos;s documents become a living,
                  traversable knowledge graph. Hermes queries it for grounded
                  context and writes back what it learns &mdash; the memory
                  layer that lets the agent genuinely understand your world
                  instead of running stateless.
                </p>
              </div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="border border-border p-6 md:p-8 h-full hover:border-border-hover transition-colors duration-150">
                <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
                  The Integration
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                  Cortex Skill
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Drop the open-standard Cortex skill into Hermes and the
                  connection is instant &mdash; no custom glue. The agent reads
                  from and writes to your graph through a single portable
                  SKILL.md, available from the Skills Hub.
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-col gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed border-l border-accent/40 pl-4">
              An open-source harness and an open memory layer &mdash; together,
              agents that remember, learn, and compound what they know across
              sessions, on a stack you control.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <ButtonLink
                href="https://hermes-agent.nousresearch.com/"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                Get Hermes Agent
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink
                href="https://cortexskills.org"
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="lg"
              >
                Explore cortexskills.org
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Custom Apps CTA */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px bg-accent" />
              Custom Apps
            </motion.span>
            <motion.h2
              className="text-display-sm md:text-display text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Don&apos;t see what you need?
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Describe the app you need and we build it for your team. Whether
              it&apos;s a proprietary data source, a custom dashboard, or a
              bespoke workflow — tailored to your knowledge graph.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Request a Custom App
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <PageFAQ
        faqs={appsFaqs}
        sectionLabel="Apps FAQ"
        title="App questions"
        subtitle="Everything about the Cortex app ecosystem."
      />

      {/* Bottom CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Ready to extend your knowledge graph?
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Register now to get early access to the full app library and
            start building your intelligence ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink
              href="https://app.cortex.eco/register" target="_blank" rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Register Now
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="https://museumofcryptoart.com/library"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Try Demo
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
