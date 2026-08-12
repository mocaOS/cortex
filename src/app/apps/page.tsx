"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Download, ShieldCheck, RefreshCw, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { builtinApps, registryApps, standaloneApps } from "@/data/apps";
import { ButtonLink } from "@/components/ui/button";
import { PageFAQ } from "@/components/sections/page-faq";

const appsFaqs = [
  {
    question: "What are Cortex apps?",
    answer:
      "Small applications that install into your own Cortex instance with one click — the same way you'd install an app on your phone. Most of them connect a place where your knowledge already lives (Dropbox, Nextcloud, YouTube, a document archive) and keep it flowing into your knowledge graph automatically. Web Import and Git Integration are built into the platform itself; the installable apps come from the public Cortex Registry.",
  },
  {
    question: "Where do apps run, and what happens with my data?",
    answer:
      "Apps run inside your own Cortex instance — not on someone else's servers. Your documents and credentials never leave your deployment. Every app declares up front exactly what it may touch (which API areas, which external services), and your admin sees that declaration before installing. An app can never reach beyond what it declared.",
  },
  {
    question: "Are apps free?",
    answer:
      "Yes — every app in the registry today is free and open source: all eight of them, from the sync apps for Google Drive, OneDrive, SharePoint, Dropbox, Nextcloud, WebDAV, and paperless-ngx to the YT Transcriber. Each one links to its public source repository.",
  },
  {
    question: "How do syncing apps work?",
    answer:
      "You pick folders (or channels, or an archive), choose a schedule — hourly, every 6 hours, daily — and the sync runs inside Cortex from then on. Close the browser, shut the laptop: new and edited files still arrive in your knowledge graph, and updated files replace their previous version instead of creating duplicates.",
  },
  {
    question: "Can I build my own app?",
    answer:
      "Yes, and you don't need to be a developer in the classic sense: point an AI coding assistant at the builder skills on cortexskills.org and describe what you want. The skills teach the agent the whole process — scaffolding from the open template, declaring permissions, packaging, and publishing to the registry. Enterprise clients can also have custom apps built as part of their plan.",
  },
  {
    question:
      "How do I run the beta standalone apps (Cortex Trainings, Cortex Videogen)?",
    answer:
      "Both are open source and self-hosted while in beta — they're not launched on the Cortex cloud offering yet. The easiest path is to let an agent do it: tell your coding agent (Claude Code, Codex, opencode, Hermes, or any other) to spin up Cortex Trainings or Cortex Videogen and give it the URL cortexskills.org — it finds full context there and understands how to set everything up. The agent then helps you connect the app to your Cortex cloud instance with a scoped API key. The only thing you provide beyond that is a Venice.ai API key, which is used to access and pay for the media generation models (MiniMax H3 and others).",
  },
  {
    question: "What is the Cortex Registry?",
    answer:
      "The public app catalog at registry.cortex.eco. Every listed release is pinned by checksum and re-verified continuously, and your instance verifies the download again before anything is unpacked — so what you install is exactly what was reviewed and published. You can also browse it right inside Cortex under Settings → Apps.",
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

const registryPillars = [
  {
    icon: Download,
    title: "One-click install",
    text: "Browse the registry inside Cortex (Settings → Apps) or on the web, hit install, done. Updates show up in the same place and never lose your settings.",
  },
  {
    icon: ShieldCheck,
    title: "Your instance, your data",
    text: "Apps run inside your own Cortex — documents and credentials never leave it. Each app declares exactly what it may access, visible before you install, enforced after.",
  },
  {
    icon: RefreshCw,
    title: "Set it, forget it",
    text: "Sync apps keep working with the browser closed: pick folders, pick a schedule, and new or edited files keep flowing into your knowledge graph on their own.",
  },
];

export default function AppsPage() {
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
              App Ecosystem
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              An app store for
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
              Install apps into your own Cortex with one click. Connect the
              places where your knowledge already lives &mdash; cloud drives,
              archives, YouTube &mdash; and it flows into your graph
              automatically, on your schedule, on your infrastructure.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <ButtonLink
                href="https://registry.cortex.eco"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Browse the Registry
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How the app system works */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              The App System
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Like an app store &mdash;
              <br />
              <span className="text-muted-foreground">
                except everything is yours
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Cortex apps don&apos;t run in someone else&apos;s cloud. They
              install from the public registry into your own instance and work
              there &mdash; sandboxed, permission-scoped, and checksum-verified
              from publication to install.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {registryPillars.map((pillar) => (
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

      {/* Registry Apps */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              In the Registry
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Available today.
              <br />
              <span className="text-muted-foreground">Free and open source.</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Every app links to its public source repository, and each listing
              shows exactly what the app may access before you install it.
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {registryApps.map((app) => (
              <motion.div key={app.id} variants={itemVariants}>
                <div className="border border-border bg-background p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <app.icon
                      className="h-8 w-8 md:h-10 md:w-10 text-accent"
                      strokeWidth={1.5}
                    />
                    <span className="text-xs font-mono uppercase tracking-wider px-2 py-1 bg-foreground/5 text-muted-foreground">
                      Free &amp; Open Source
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                    {app.name}
                  </h3>
                  <p className="text-sm text-accent mb-4">{app.tagline}</p>
                  <p className="text-muted-foreground leading-relaxed flex-1">
                    {app.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-border">
                    <a
                      href={app.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-accent transition-colors duration-150"
                    >
                      Source on GitHub &rarr;
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ButtonLink
              href="https://registry.cortex.eco"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
            >
              Browse the Registry
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="https://docs.cortex.eco/features/apps"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
            >
              How installing works
            </ButtonLink>
          </motion.div>
        </div>
      </section>

      {/* Built in */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Built In
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Already part of
              <br />
              <span className="text-muted-foreground">every Cortex</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Some ingestion paths ship with the platform itself &mdash;
              nothing to install, just connect and go.
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {builtinApps.map((app) => (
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

      {/* Standalone apps */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Standalone Apps
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Apps beyond the instance.
              <br />
              <span className="text-muted-foreground">
                Seamlessly connected.
              </span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Not every app lives inside Cortex. Standalone apps are full
              applications with their own deployment and their own users
              &mdash; connected to your knowledge graph through the REST API
              with scoped keys. Cortex Chat leads the lineup; anything you
              can build against 100+ API endpoints can be next.
            </p>
            <p className="text-sm text-muted-foreground mt-4 border-l border-accent/40 pl-4">
              Cortex Trainings and Cortex Videogen are still in beta: open
              source and ready to self-host today, but not yet launched on
              the Cortex cloud offering. Spinning one up is an agent task,
              not a DevOps project &mdash; tell your coding agent (Claude
              Code, Codex, opencode, Hermes, &hellip;) to set it up and point
              it at{" "}
              <a
                href="https://cortexskills.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                cortexskills.org
              </a>
              , where it gets full context. The agent walks you through
              connecting the app to your Cortex cloud instance; the only
              thing you bring is a Venice.ai API key, which pays for the
              media generation models (MiniMax H3 and friends).
            </p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {standaloneApps.map((app) => (
              <motion.div key={app.id} variants={itemVariants}>
                <div className="border border-border p-6 md:p-8 hover:border-border-hover transition-colors duration-150 h-full">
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

      {/* Build your own */}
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
              Build Your Own
            </motion.span>
            <motion.h2
              className="text-display-sm md:text-display text-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Describe an app.
              <br />
              <span className="text-muted-foreground">
                Your AI assistant builds it.
              </span>
            </motion.h2>
            <motion.p
              className="text-muted-foreground text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              The whole app system is open. Point any AI coding assistant at
              the{" "}
              <a
                href="https://cortexskills.org/builder/SKILL.md"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-semibold"
              >
                builder skills
              </a>{" "}
              and describe what you want &mdash; the skills teach it to
              scaffold from the open template, declare the right permissions,
              and package a working app for your instance. Publishing to the
              public registry is one pull request away. Every app on this page
              was built exactly this way.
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
              Prefer to have it done for you? Describe the app you need &mdash;
              a proprietary data source, a custom dashboard, a bespoke workflow
              &mdash; and we build it for your team. Enterprise plans can
              include custom app development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Request a Custom App
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink
                href="https://github.com/mocaOS/cortex-app-template"
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="lg"
              >
                Explore the Template
              </ButtonLink>
            </div>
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
            Register now and connect your first source &mdash; the registry
            apps are free, open source, and a click away. Or try Cortex Chat:
            the demo is connected to the Cortex GitHub repo and knows
            everything about it through the handbook and documentation &mdash;
            ask it anything about Cortex.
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
