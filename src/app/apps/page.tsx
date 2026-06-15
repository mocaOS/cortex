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
      "Cortex apps extend the platform in two ways: Source apps ingest knowledge from external platforms like YouTube, the web, and your GitHub, GitLab, or Gitea repositories into your knowledge graph. Workflow apps \u2014 like the Chat Interface \u2014 provide purpose-built interfaces for interacting with your knowledge.",
  },
  {
    question: "Are apps free?",
    answer:
      "Some apps are free with any Cortex plan, including the Web Crawler, Chat Interface, and GitHub Connector. Premium apps like the Youtube Importer require additional payment.",
  },
  {
    question: "Can I build custom apps?",
    answer:
      "Yes. You can submit a request for custom apps tailored to your organization \u2014 proprietary data source integrations, custom dashboards, or bespoke workflows. Enterprise clients can include custom app development as part of their plan.",
  },
  {
    question: "How are MOCA and Nous Research aligned?",
    answer:
      "The Museum of Crypto Art and Nous Research share a long-term alignment \u2014 more than a partnership \u2014 built on a common timehorizon at the intersection of tech and culture. Nous Research builds open, self-improving agents; MOCA preserves the culture they emerge from. Where the two roadmaps converge, Hermes Agent is MOCA's recommended harness to experience SOULs in likely matter, with Art DeCC0s serving as the vehicle. SOULs draw their memory and context from the Cortex knowledge graph.",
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
              Browse free and premium apps, or request a custom build for your
              team.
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
              Harness knowledge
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
                        app.badge === "Premium"
                          ? "bg-accent/10 text-accent"
                          : "bg-foreground/5 text-muted-foreground"
                      }`}
                    >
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

      {/* MOCA x Nous Research — long-term alignment */}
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
              MOCA &amp; Nous Research.
              <br />
              <span className="text-muted-foreground">
                Two teams, one timehorizon.
              </span>
            </motion.h2>
            <motion.p
              className="text-muted-foreground text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              More than a partnership &mdash; a shared conviction, built
              quietly over years at the intersection of tech and culture. Nous
              Research builds open agents; the Museum of Crypto Art preserves
              the culture they emerge from. Where the work converges,{" "}
              <a
                href="https://github.com/nousresearch/hermes-agent"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline font-semibold"
              >
                Hermes Agent
              </a>{" "}
              is MOCA&apos;s recommended harness to experience SOULs in likely
              matter, and Art DeCC0s are the vehicle.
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
                  The Soul
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                  SOULs
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Living agentic personas with memory and character, grounded
                  in the Cortex knowledge graph. Running inside Hermes, a SOUL
                  persists, learns, and evolves &mdash; experienced in likely
                  matter rather than as a stateless chatbot. This is where the
                  two roadmaps meet.
                </p>
              </div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="border border-border p-6 md:p-8 h-full hover:border-border-hover transition-colors duration-150">
                <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
                  The Vehicle
                </p>
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                  Art DeCC0s
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  MOCA&apos;s Art DeCC0s are the vehicle: each one embodies a
                  SOUL, carrying it through the Hermes harness and anchoring
                  agentic identity in crypto art &mdash; where technology and
                  culture meet.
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
              No announcement cycle, no co-marketing push. Just two open-source
              teams whose roadmaps point at the same horizon &mdash; agents
              with memory, identity, and culture worth carrying forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <ButtonLink
                href="https://github.com/nousresearch/hermes-agent"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                Get Hermes Agent
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink
                href="https://codex.decc0s.com"
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="lg"
              >
                Explore Art DeCC0s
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
              Describe the app you need, receive a quote, and we build it for
              your team. Whether it&apos;s a proprietary data source, a custom
              dashboard, or a bespoke workflow — same seamless payment flow as
              premium apps.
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
              href="https://app.cortex.eco" target="_blank" rel="noopener noreferrer"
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
