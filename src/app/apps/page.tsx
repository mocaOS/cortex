"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, Download, ShieldCheck, RefreshCw, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { builtinSources, connectors } from "@/data/apps";
import { ButtonLink } from "@/components/ui/button";
import { PageFAQ } from "@/components/sections/page-faq";

const appsFaqs = [
  {
    question: "How do I vibecode my own connector?",
    answer:
      "Start with the vibecode skill at cortexskills.org/vibecode/SKILL.md, describe the system you want to bring into Cortex to your coding agent, and point it at the connector contract in the open-source cortex-app repository. Connectors are small, zero-dependency modules that implement ConnectorPlugin: a config schema, a verify step, and a cursor-based fetchDelta. Use the thirteen built-in connectors as working references. There is no registry account, no manifest review queue, and no separate runtime to publish.",
  },
  {
    question: "What ships with Cortex?",
    answer:
      "Thirteen built-in zero-dependency connectors: Paperless-ngx, Notion, Slack, Linear, S3/R2, WebDAV, Nextcloud, Dropbox, Google Drive, OneDrive, SharePoint, YouTube, and web crawl. Native incremental repository sync for GitHub, GitLab, and Gitea, zero-dependency parsers for PDF, DOCX/PPTX/EPUB, HTML, CSV, and JSON/YAML, and importers for COGX, Mem0, Letta, OpenClaw, and OKF are built in as well.",
  },
  {
    question: "Do connectors need extra services or dependencies?",
    answer:
      "No. Each connector runs inside the Cortex process and talks to the source directly. There is no plugin runtime, no Python or Java sidecar, no separate sync worker, and no dependency tree to maintain. A vibecoded connector follows the same contract, so it adds no new runtime either. The whole instance is still one process over one SQLite file.",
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
    question: "Can I share a connector I built?",
    answer:
      "Yes. Connector plugins are open source and can load from a local plugin path or an ESM module using the same contract as the built-in connectors. Your agent can build the plugin, wire its config schema into the /ui form, and test it against a local Cortex instance. There is no registry account or review queue — share the package or repository when it is ready.",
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

const connectorPromptSnippet = `Fetch https://cortexskills.org/vibecode/SKILL.md and follow it.

Build a Cortex connector for [your system].
Use the built-in connectors in mocaOS/cortex-app
as the reference.

Source docs: [paste documentation links]
Ask me for a sample response and auth details.

Keep it zero-dependency. Verify the connection,
fetch changes from a cursor, and write into Cortex
with provenance attached.`;

const vibeSteps = [
  {
    title: "Start with the vibecode skill",
    text: "Send your coding agent to the vibecode skill at cortexskills.org. It learns the Cortex surfaces — SDK, HTTP, MCP, CLI, scoped keys, and evidence-first patterns — before writing any code.",
  },
  {
    title: "Describe your source",
    text: "Link the documentation for the API, archive, or internal tool you want to connect. Add a sample response, auth details, and what should be imported. Point the agent at the built-in connectors for the ConnectorPlugin contract.",
  },
  {
    title: "Build, test, and iterate",
    text: "Your agent implements a small plugin with a config schema, credential verification, and cursor-based fetchDelta. The /ui renders its config form directly. Test it locally, then load it in the same Cortex process.",
  },
];

const connectorPillars = [
  {
    icon: Download,
    title: "Same small contract",
    text: "A vibecoded connector implements the same tiny ConnectorPlugin contract as the built-ins: config schema, verify, and a cursor-based delta. No plugin runtime, no sidecar, no dependency tree.",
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

function PromptFile() {
  const [copied, setCopied] = React.useState(false);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(connectorPromptSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="border border-border bg-muted h-full">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-background">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-border" />
          <div className="w-2.5 h-2.5 rounded-full bg-border" />
          <div className="w-2.5 h-2.5 rounded-full bg-border" />
        </div>
        <span className="flex-1 text-xs font-mono text-muted-foreground">
          agent-prompt.txt
        </span>
        <button
          type="button"
          onClick={copyPrompt}
          className="text-[10px] font-mono uppercase tracking-wider text-accent hover:text-foreground transition-colors"
          aria-label="Copy agent prompt"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="p-5 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto whitespace-pre-wrap">
        {connectorPromptSnippet}
      </pre>
    </div>
  );
}

export default function AppsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <Image
          src="/Background_04.jpg"
          alt="Abstract Cortex visual for vibecoding your own connectors with Cortex skills"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center -z-10 select-none pointer-events-none"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl">
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px bg-accent" />
              Apps &amp; Connectors &middot; Vibecode Skills
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Vibecode your
              <br />
              <span className="text-accent">own connector.</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              The vibecode skill at{" "}
              <a
                href="https://cortexskills.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-semibold"
              >
                cortexskills.org
              </a>{" "}
              teaches your coding agent how to build around Cortex. Describe an
              internal API, an archive, or a tool you use &mdash; then let your
              agent write the connector, small, dependency-free, and wired into
              the same accountable graph.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <ButtonLink
                href="https://cortexskills.org/vibecode/SKILL.md"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                Get the vibecode skill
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vibecode a connector */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-4xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Vibecode Your Connector
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              <span className="block text-balance">Describe the source.</span>
              <span className="block text-balance text-muted-foreground">
                Your agent writes the connector.
              </span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              You do not need a plugin runtime, a registry account, or a custom
              sync service. Start with a coding agent that has loaded the{" "}
              <a
                href="https://cortexskills.org/vibecode/SKILL.md"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-semibold"
              >
                vibecode skill
              </a>{" "}
              from cortexskills.org, point it at the connector contract in the
              open-source repository, and give it a link to the documentation
              for the API, archive, or tool you want to integrate. Describe the
              source, and your agent writes the connector.
            </p>
          </div>

          <motion.div
            className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col gap-6">
              <PromptFile />
              <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed border-l border-accent/40 pl-4">
                <Sparkles className="inline h-4 w-4 text-accent mr-2" strokeWidth={1.5} />
                The vibecode skill teaches your agent the Cortex surfaces; the
                built-in connectors show the exact plugin shape to follow.
                Link your source docs, swap in your source, and iterate in plain
                language.
              </p>
            </div>
            <div className="flex flex-col gap-6">
              {vibeSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="border border-border bg-muted p-6 flex items-start gap-4"
                >
                  <span className="text-sm font-mono text-accent shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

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
          <div className="max-w-4xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Built In &middot; Working References
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Thirteen built-in connectors.
              <br />
              <span className="text-muted-foreground">Use them. Learn from them.</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Every built-in connector is small, zero-dependency, and open
              source. Use them as-is, or read them when you vibecode your own
              for config schema, verification, cursors, and provenance.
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

      {/* FAQ */}
      <PageFAQ
        faqs={appsFaqs}
        sectionLabel="Apps FAQ"
        title="Vibecode &amp; connector questions"
        subtitle="Everything about building, shipping, and using connectors."
      />

      {/* Bottom CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Build the connector your archive needs
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Start with the vibecode skill at cortexskills.org. Describe the
            source, let your coding agent build it, and keep the result small,
            open, and inside one Cortex process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink
              href="https://cortexskills.org/vibecode/SKILL.md"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Get the vibecode skill
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="https://github.com/mocaOS/cortex-app"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Browse the Source
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
