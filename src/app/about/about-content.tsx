"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Globe, Users, Zap } from "lucide-react";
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
      "Cortex is built on the open-source MOCA Library, which you can deploy on your own infrastructure. The cloud offering provides managed infrastructure, automatic updates, and premium support.",
  },
  {
    question: "How does Cortex relate to MOCA?",
    answer:
      "MOCA (Museum of Crypto Art) is the parent organization. Cortex emerged from MOCA\u2019s need to manage institutional knowledge across a complex digital art ecosystem. It\u2019s now available as a standalone platform for any organization.",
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
      "The gap between a useful agent and a dangerous one is not model size — it is what the agent knows about your world. We make organizational knowledge a first-class infrastructure layer.",
  },
  {
    icon: Globe,
    title: "Open ecosystem",
    description:
      "Cortex is built on open standards and designed to work with any framework, any model, any agent. No vendor lock-in. Your knowledge graph, your rules.",
  },
  {
    icon: Users,
    title: "Built for teams",
    description:
      "Every department — engineering, sales, support, legal — has institutional knowledge that agents need. Cortex surfaces it all through one queryable graph.",
  },
  {
    icon: Zap,
    title: "Agents that act",
    description:
      "We believe AI agents should do more than answer questions. With full organizational context, they can reason, decide, and execute on behalf of your team.",
  },
];

export function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl">
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px bg-accent" />
              About
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Institutional memory
              <br />
              <span className="text-muted-foreground">for the agentic era</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Cortex gives every AI agent in your organization a living,
              traversable knowledge graph built from your own documents. We turn
              scattered institutional knowledge into a queryable asset.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <motion.div
            className="grid lg:grid-cols-2 gap-16 items-start"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants}>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 block">
                Our Mission
              </span>
              <h2 className="text-display-sm text-foreground mb-6">
                Close the gap between what AI knows and what{" "}
                <span className="text-muted-foreground">your organization</span>{" "}
                knows
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Your AI agents know what the internet knows. They don&apos;t
                know what your organization knows — your processes, your
                history, your decisions, your people.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Cortex closes that gap. We ingest every document, email, wiki
                page, and conversation your team produces, extract entities and
                relationships, and expose it all as a structured knowledge graph
                that any agent can traverse in real time.
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="border border-border p-8 bg-muted">
                <p className="text-lg text-foreground leading-relaxed mb-6">
                  &ldquo;The difference between a useful agent and a dangerous
                  one is not model size. It is what the agent knows about your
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
            className="grid lg:grid-cols-2 gap-16 items-start"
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
                    { href: "https://v2.museumofcryptoart.com", label: "The Museum" },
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
          <h2 className="text-display-sm text-background mb-6">
            Ready to give your agents real memory?
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Start free and see what happens when AI agents actually understand
            your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink
              href="/#waitlist"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Join Waitlist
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
