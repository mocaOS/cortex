"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { PageTimestamp } from "@/components/ui/timestamp";
import { PageFAQ } from "@/components/sections/page-faq";

const faqs = [
  {
    question:
      "How long does it take to get started with Cortex vs building in-house?",
    answer:
      "Most teams have Cortex ingesting documents and returning search results within a day. Building equivalent infrastructure in-house typically takes 3-6 months for an initial version, plus ongoing maintenance.",
  },
  {
    question:
      "What if we already have some components built (e.g., a vector store)?",
    answer:
      "Cortex can replace your entire retrieval stack or complement existing components. If you have documents already processed, you can re-ingest them into Cortex to gain knowledge graph, entity extraction, and hybrid search capabilities without rebuilding everything.",
  },
  {
    question:
      "Is Cortex cost-effective compared to hiring engineers to build this?",
    answer:
      "A single senior ML engineer costs $200-350K/year fully loaded. Building and maintaining a knowledge graph pipeline requires at least 2-3 engineers. Cortex plans start at $29/month, and even enterprise plans cost a fraction of the engineering team required for DIY.",
  },
  {
    question: "Can we migrate away from Cortex if we need to?",
    answer:
      "Yes. Your documents remain yours, and the platform itself is open source (Apache-2.0). Full instance export/import moves your entire knowledge graph — documents, entities, relationships — between deployments, and because the same software runs in our cloud and on your own servers, leaving the managed cloud doesn't mean leaving Cortex. There is no lock-in on your content or on the software.",
  },
  {
    question: "Does Cortex support on-premise deployment?",
    answer:
      "Yes — and not just for Enterprise. Cortex is open source under Apache-2.0, and a single command (npx @mocaos/cortex) installs the full stack on your own infrastructure, with preflight checks, nightly verified backups, and automatic HTTPS; Coolify and Dokploy are supported out of the box. Enterprise plans add a managed option where our team sets Cortex up on your infrastructure and maintains it for you.",
  },
  {
    question: "If Cortex is open source, why not just self-host it for free?",
    answer:
      "You can — that's the point of the Apache-2.0 license, and the one-command installer makes it genuinely easy. What the managed cloud adds is everything around the software: provisioning, updates, monitoring, backups verified on our side, and support. Many teams start in the cloud to validate the use case in a day, then move on-premises with full export/import once it matters. Both paths run the identical stack.",
  },
];

const comparisonRows = [
  {
    label: "Time to First Query",
    diy: "3-6 months",
    cortex: "Less than 1 day",
  },
  {
    label: "Ongoing Maintenance",
    diy: "1-2 full-time engineers",
    cortex: "Managed — zero maintenance",
  },
  {
    label: "Entity Extraction",
    diy: "Build NER pipeline + LLM integration",
    cortex: "Automatic, built into ingestion",
  },
  {
    label: "Graph Database",
    diy: "Deploy and manage Neo4j, ArangoDB, etc.",
    cortex: "Included and managed",
  },
  {
    label: "Vector Search",
    diy: "Deploy Pinecone, Weaviate, or pgvector",
    cortex: "Included and managed",
  },
  {
    label: "Hybrid Search",
    diy: "Build custom merging and re-ranking logic",
    cortex: "Built-in with cross-encoder re-ranking",
  },
  {
    label: "API Endpoints",
    diy: "Build and document from scratch",
    cortex: "100+ production-ready REST endpoints",
  },
  {
    label: "Access Control",
    diy: "Build auth, permissions, and API key management",
    cortex: "Granular API keys and scoped collections",
  },
  {
    label: "Agent Integration",
    diy: "Build custom integration for every agent framework",
    cortex: "Drop-in skill file plus a native MCP server",
  },
  {
    label: "Source Connectors",
    diy: "Build and maintain a sync service per cloud",
    cortex: "One-click apps: Google Drive, OneDrive, SharePoint, Dropbox, Nextcloud, WebDAV & more",
  },
  {
    label: "Team Access & SSO",
    diy: "Build user management and an SSO integration",
    cortex: "Cortex Chat included — per-user accounts, OIDC SSO",
  },
  {
    label: "Total Cost of Ownership",
    diy: "$500K-1M+/year (engineering + infrastructure)",
    cortex: "Starting at $29/month",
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

export default function CompareDiyPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl">
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PageTimestamp date="July 2026" />
            </motion.div>
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <span className="w-8 h-px bg-accent" />
              Compare
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Cortex vs
              <br />
              <span className="text-muted-foreground">Building In-House</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Building AI agent memory infrastructure in-house means assembling
              and maintaining a document pipeline, embedding system, vector
              store, knowledge graph database, entity extraction service, search
              API, and access control layer. Cortex provides all of this as a
              managed platform with 100+ REST API endpoints, so your team can
              focus on building agents instead of infrastructure. And buying
              doesn&apos;t mean a black box: Cortex is open source (Apache-2.0),
              so the identical stack runs managed in our cloud or on your own
              hardware with a one-command installer.
            </motion.p>
          </div>
        </div>
      </section>

      {/* What You'd Need to Build */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-display-sm text-foreground mb-6"
              variants={itemVariants}
            >
              What You&apos;d Need to Build
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              A production-grade AI agent memory system requires at least ten
              distinct infrastructure components, each with its own deployment,
              scaling, and maintenance requirements.
            </motion.p>
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
              variants={containerVariants}
            >
              {[
                {
                  title: "Document Processing",
                  desc: "PDF parsing, DOCX extraction, format detection, encoding handling. Each format has edge cases.",
                },
                {
                  title: "Chunking Pipeline",
                  desc: "Text splitting with overlap, section-aware chunking, metadata preservation. Strategy varies by document type.",
                },
                {
                  title: "Embedding Service",
                  desc: "Model selection, batch processing, rate limiting, model versioning. Re-embedding when models change.",
                },
                {
                  title: "Vector Database",
                  desc: "Deploy, configure, and maintain Pinecone, Weaviate, pgvector, or similar. Index management and scaling.",
                },
                {
                  title: "Graph Database",
                  desc: "Deploy Neo4j, ArangoDB, or similar. Schema design, query optimization, backup and recovery.",
                },
                {
                  title: "Entity Extraction",
                  desc: "NER models, LLM-powered extraction, entity resolution, deduplication. Cross-document entity linking.",
                },
                {
                  title: "Relationship Mapping",
                  desc: "Relationship type classification, confidence scoring, graph construction. Community detection algorithms.",
                },
                {
                  title: "Search API",
                  desc: "Query parsing, multi-source retrieval, result merging, re-ranking. Rate limiting and caching.",
                },
                {
                  title: "Auth & Permissions",
                  desc: "API key management, scoped access, rate limits, audit logging. Multi-tenant isolation.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className="bg-background p-6 md:p-8"
                  variants={itemVariants}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* The Hidden Costs */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-display-sm text-foreground mb-6"
              variants={itemVariants}
            >
              The Hidden Costs
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              The initial build is only the beginning. Maintaining a custom
              knowledge infrastructure stack creates ongoing costs that compound
              over time.
            </motion.p>
            <motion.div
              className="grid md:grid-cols-2 gap-8"
              variants={containerVariants}
            >
              {[
                {
                  title: "Maintenance Burden",
                  desc: "Every dependency needs updating. Vector DB versions, graph DB patches, model updates, API changes. Each upgrade risks breaking downstream components. Budget 1-2 full-time engineers just for maintenance.",
                },
                {
                  title: "Integration Testing",
                  desc: "Ten components means dozens of integration points. Changes to the chunking strategy affect embeddings, which affect search quality, which affects Q&A accuracy. End-to-end testing is non-trivial.",
                },
                {
                  title: "Schema Evolution",
                  desc: "As your document types change, your entity extraction and graph schema need to evolve. Migrating a production knowledge graph without downtime requires careful planning and tooling.",
                },
                {
                  title: "Security & Compliance",
                  desc: "Each component needs its own security hardening, access controls, and audit logging. SOC 2 compliance across a custom stack means auditing every service independently.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className="border border-border p-6 md:p-8"
                  variants={itemVariants}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What Cortex Provides Out of the Box */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-display-sm text-foreground mb-6"
              variants={itemVariants}
            >
              What Cortex Provides Out of the Box
            </motion.h2>
            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mb-12"
              variants={itemVariants}
            >
              Instead of building and maintaining ten components, integrate one
              API. Cortex handles the full knowledge infrastructure stack as a
              managed platform.
            </motion.p>
            <motion.div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
              variants={containerVariants}
            >
              {[
                {
                  title: "Managed Infrastructure",
                  desc: "Document processing, chunking, embedding, vector storage, and graph database — all deployed, scaled, and maintained for you.",
                },
                {
                  title: "Automatic Entity Extraction",
                  desc: "Upload a document and Cortex extracts entities, maps relationships, and builds the knowledge graph automatically. No ML pipeline to maintain.",
                },
                {
                  title: "Hybrid Search",
                  desc: "Vector, keyword, and graph retrieval with cross-encoder re-ranking. One API call returns the best results from all three methods.",
                },
                {
                  title: "Citations & Provenance",
                  desc: "Every search result and Q&A response includes source citations. Your agents can always show where their answers come from.",
                },
                {
                  title: "Drop-in Agent Skill",
                  desc: "A portable, plain-text skill file gives any agent direct access to your knowledge graph. No custom adapter code needed.",
                },
                {
                  title: "Collections & API Keys",
                  desc: "Organize knowledge into scoped collections with granular API key permissions. Multi-tenant by design.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className="bg-background p-6 md:p-8"
                  variants={itemVariants}
                >
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-display-sm text-foreground mb-12"
              variants={itemVariants}
            >
              Comparison Table
            </motion.h2>
            <motion.div
              className="overflow-x-auto"
              variants={itemVariants}
            >
              <table className="w-full min-w-[640px] border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-4 pr-4 text-sm font-semibold text-foreground w-1/4">
                      Capability
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-muted-foreground w-[37.5%]">
                      Build In-House
                    </th>
                    <th className="text-left py-4 px-4 text-sm font-semibold text-accent w-[37.5%]">
                      Cortex
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, index) => (
                    <tr key={index} className="border-b border-border">
                      <td className="py-4 pr-4 text-sm font-semibold text-foreground">
                        {row.label}
                      </td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">
                        {row.diy}
                      </td>
                      <td className="py-4 px-4 text-sm text-foreground">
                        {row.cortex}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <PageFAQ
        faqs={faqs}
        sectionLabel="FAQ"
        title="Frequently Asked Questions"
        subtitle="Common questions about building vs buying AI agent memory."
      />

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Ship agents, not infrastructure
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Stop building plumbing and start building products. The Cortex
            Chat demo is connected to the Cortex GitHub repo and knows
            everything about it through the handbook and documentation &mdash;
            ask it anything about Cortex, or register now for early access.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink
              href="https://chat-support.cortex.eco"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Try Cortex Chat
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="https://app.cortex.eco/register" target="_blank" rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Register Now
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
