"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Download, ShieldCheck, RefreshCw, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { builtinSources, companionApps, connectors } from "@/data/apps";
import { ButtonLink } from "@/components/ui/button";
import { PageFAQ } from "@/components/sections/page-faq";

const appsFaqs = [
  {
    question: "What ships with Cortex?",
    answer:
      "Thirteen built-in zero-dependency connectors: Paperless-ngx, Notion, Slack, Linear, S3/R2, WebDAV, Nextcloud, Dropbox, Google Drive, OneDrive, SharePoint, YouTube, and web crawl. Native incremental repository sync for GitHub, GitLab, and Gitea, zero-dependency parsers for PDF, DOCX/PPTX/EPUB, HTML, CSV, and JSON/YAML, and importers for COGX, Mem0, Letta, OpenClaw, and OKF are built in as well.",
  },
  {
    question: "Do connectors need extra services or dependencies?",
    answer:
      "No. Each connector runs inside the Cortex process and talks to the source directly. There is no plugin runtime, no Python or Java sidecar, no separate sync worker, and no dependency tree to maintain. The whole instance is still one process over one SQLite file.",
  },
  {
    question: "Where does the data go?",
    answer:
      "Into the same accountable graph, with provenance attached. Connector content enters as untrusted_external until its trust is established, so a planted instruction in a web page or a shared drive cannot silently become a trusted belief. Forget a source and the tombstone reaches every derived relation, summary, vector, export, and synced replica.",
  },
  {
    question: "How does incremental sync work?",
    answer:
      "Repositories and connectors keep their place between runs. Dropbox, OneDrive, and SharePoint use their own change feeds; Git sync compares revisions; WebDAV and S3-style stores compare object metadata. Changed files update the existing record instead of creating duplicates, and a re-run never re-ingests the whole corpus.",
  },
  {
    question: "What are the companion apps?",
    answer:
      "Cortex Chat, Cortex Explorer, Cortex Trainings, and Cortex Videogen are separate open-source deployments that connect to the instance over REST or MCP with scoped keys. They are not installed into the graph and never write to it unless granted a key that allows it. Chat adds a shared team workspace with streaming answers; Explorer visualizes the graph in 2D and 3D; Trainings and Videogen turn the knowledge base into courses and videos, both still in beta.",
  },
  {
    question: "Can I write a connector for my own system?",
    answer:
      "Yes. The repository is open source under Apache-2.0, and connectors are deliberately small. Tell a coding agent to follow the connector pattern in the repository, or describe the system you need and we will scope it with you. There is no registry account, no manifest review queue, and no separate runtime to publish.",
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

const connectorPillars = [
  {
    icon: Download,
    title: "Zero dependencies",
    text: "Connectors are part of the binary. No plugin runtime, no sidecar service, no dependency tree — adding a source never turns into an operations project.",
  },
  {
    icon: ShieldCheck,
    title: "Provenance attached",
    text: "Every record keeps its source and author as signed evidence. Untrusted content stays quarantined as untrusted_external until its trust is established.",
  },
  {
    icon: RefreshCw,
    title: "Incremental by default",
    text: "Change feeds and revision checks mean re-runs process what changed. Edited files update their existing record instead of piling up duplicates.",
  },
];

export default function AppsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <Image
          src="/Background_04.jpg"
          alt="Abstract Cortex visual for the connectors that feed the accountable knowledge graph"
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
              Connectors &amp; Apps
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Every source,
              <br />
              <span className="text-accent">
                one accountable graph
              </span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Thirteen connectors ship inside Cortex, alongside incremental Git
              sync, file parsers, and memory importers. Connect the places where
              knowledge already lives &mdash; archives, channels, issues, drives,
              buckets, repositories &mdash; and it lands in the graph with
              provenance attached.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <ButtonLink
                href="https://github.com/mocaOS/cortex-app"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Get Cortex on GitHub
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How the connector system works */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              The Connector System
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Sources, not
              <br />
              <span className="text-muted-foreground">
                integration projects
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Cortex connectors are small, built in, and boring in the best way.
              They read from a system, write into the same accountable graph, and
              keep their place on the next run.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {connectorPillars.map((pillar) => (
              <motion.div key={pillar.title} variants={itemVariants}>
                <div className="border border-border p-6 md:p-8 h-full hover:border-border-hover transition-colors duration-150">
                  <pillar.icon
                    className="h-8 w-8 text-accent mb-6"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Connectors */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Built In
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Thirteen connectors.
              <br />
              <span className="text-muted-foreground">No installation step.</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Each one is part of the binary and writes into the same graph, with
              the source kept as evidence.
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {connectors.map((connector) => (
              <motion.div key={connector.id} variants={itemVariants}>
                <div className="border border-border bg-background p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <connector.icon
                      className="h-8 w-8 md:h-10 md:w-10 text-accent"
                      strokeWidth={1.5}
                    />
                    <span className="text-xs font-mono uppercase tracking-wider px-2 py-1 bg-foreground/5 text-muted-foreground">
                      Built In
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                    {connector.name}
                  </h3>
                  <p className="text-sm text-accent mb-4">{connector.tagline}</p>
                  <p className="text-muted-foreground leading-relaxed flex-1">
                    {connector.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-border">
                    <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                      Zero dependencies
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Built-in ingestion paths */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Ingestion
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Repositories, files,
              <br />
              <span className="text-muted-foreground">and existing memory</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Some paths do not need a connector at all &mdash; they are part of
              the engine.
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {builtinSources.map((app) => (
              <motion.div key={app.id} variants={itemVariants}>
                <div className="border border-border p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <app.icon
                      className="h-8 w-8 md:h-10 md:w-10 text-accent"
                      strokeWidth={1.5}
                    />
                    <span className="text-xs font-mono uppercase tracking-wider px-2 py-1 bg-foreground/5 text-muted-foreground">
                      Built In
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

      {/* Companion apps */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Companion Apps
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Apps beyond the instance.
              <br />
              <span className="text-muted-foreground">
                Connected over REST and MCP.
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Not every app lives inside Cortex. The companion apps are separate
              open-source deployments with their own users &mdash; connected to
              your graph through the API with scoped keys.
            </p>
            <p className="text-sm text-muted-foreground mt-4 border-l border-accent/40 pl-4">
              Cortex Trainings and Cortex Videogen are still in beta: open source
              and ready to self-host. Spinning one up is an agent task, not a
              DevOps project &mdash; tell your coding agent (Claude Code, Codex,
              opencode, Hermes, &hellip;) to set it up and point it at{" "}
              <a
                href="https://cortexskills.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                cortexskills.org
              </a>
              , where it gets full context.
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {companionApps.map((app) => (
              <motion.div key={app.id} variants={itemVariants}>
                <div className="border border-border bg-background p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <app.icon
                      className="h-8 w-8 md:h-10 md:w-10 text-accent"
                      strokeWidth={1.5}
                    />
                    <div className="flex gap-2">
                      {app.beta && (
                        <span className="text-xs font-mono uppercase tracking-wider px-2 py-1 bg-accent/10 text-accent">
                          Beta
                        </span>
                      )}
                      <span className="text-xs font-mono uppercase tracking-wider px-2 py-1 bg-foreground/5 text-muted-foreground">
                        Standalone
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                    {app.name}
                  </h3>
                  <p className="text-sm text-accent mb-4">{app.tagline}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {app.description}
                  </p>

                  {(app.repo || app.demo) && (
                    <div className="mt-6 pt-4 border-t border-border flex flex-wrap gap-x-6 gap-y-2">
                      {app.demo && (
                        <a
                          href={app.demo.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono uppercase tracking-wider text-accent hover:text-foreground transition-colors duration-150"
                        >
                          {app.demo.label} &rarr;
                        </a>
                      )}
                      {app.repo && (
                        <a
                          href={app.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors duration-150"
                        >
                          Source on GitHub &rarr;
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Write your own */}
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
              Write Your Own
            </motion.span>
            <motion.h2
              className="text-display-sm md:text-display text-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Describe a source.
              <br />
              <span className="text-muted-foreground">
                Your agent writes the connector.
              </span>
            </motion.h2>
            <motion.p
              className="text-muted-foreground text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Point any coding agent at the repository and describe the system you
              need. Connectors are small, dependency-free, and follow one pattern
              &mdash; read from the source, attach provenance, write to the same
              graph. No registry account, no manifest review queue, no separate
              runtime to publish.
            </motion.p>
          </div>

          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed border-l border-accent/40 pl-4">
              <Sparkles className="inline h-4 w-4 text-accent mr-2" strokeWidth={1.5} />
              Prefer to have it done for you? Describe the source &mdash; a
              proprietary system, an internal API, a bespoke archive &mdash; and
              we will scope the connector with you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Request a Connector
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink
                href="https://github.com/mocaOS/cortex-app"
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="lg"
              >
                Browse the Source
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hermes Agent — recommended harness */}
      <section className="border-b border-border bg-muted">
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
              Harnesses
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
                The recommended pairing, wired in one command.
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
              is Nous Research&apos;s open-source, self-improving harness &mdash;
              our recommended way to run agents on top of Cortex. The same{" "}
              <code className="text-accent">npx @mocaos/cortex install all</code>{" "}
              also wires OpenClaw, Claude Code, OpenCode, and Pi.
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
              <div className="border border-border bg-background p-6 md:p-8 h-full hover:border-border-hover transition-colors duration-150">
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
                  sessions.
                </p>
              </div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="border border-border bg-background p-6 md:p-8 h-full hover:border-border-hover transition-colors duration-150">
                <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
                  The Memory
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                  Cortex Knowledge Graph
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  One SQLite file with signed evidence, bi-temporal beliefs, and
                  a typed graph. Hermes reads grounded context and writes back
                  what it learns, with the author and source recorded.
                </p>
              </div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="border border-border bg-background p-6 md:p-8 h-full hover:border-border-hover transition-colors duration-150">
                <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
                  The Wiring
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                  One Command
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  npx @mocaos/cortex install all configures every supported
                  harness against the same instance. Skills at cortexskills.org
                  teach each one how to use the graph.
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
              An open-source harness and an open-source memory layer &mdash;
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

      {/* FAQ */}
      <PageFAQ
        faqs={appsFaqs}
        sectionLabel="Apps FAQ"
        title="Connector questions"
        subtitle="Everything about sources, connectors, and companion apps."
      />

      {/* Bottom CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Connect your first source
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Connectors ship with the binary, so there is nothing to install and
            nothing to license. Or try Cortex Chat: the demo runs on our own
            instance, with the handbook and documentation ingested.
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
              href="https://chat-support.cortex.eco"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Try Cortex Chat
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
