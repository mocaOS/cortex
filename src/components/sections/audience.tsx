"use client";

import * as React from "react";
import { Code, Building2, Users } from "lucide-react";
import { motion } from "framer-motion";

const audiences = [
  {
    icon: Code,
    label: "For AI-Native Builders",
    title: "The memory backend you build against once",
    description:
      "You've tried vector stores, built RAG pipelines, wired up agent frameworks. You know the problem: your retrieval layer is fragile, your memory doesn't persist across framework migrations, and every time a better model drops, you're rebuilding from scratch. Memory persists. Infrastructure doesn't.",
    points: [
      "60+ REST API endpoints with full OpenAPI docs",
      "Hybrid search: vector, keyword, and graph traversal in a single call",
      "Collections for per-agent, per-customer, per-use-case namespacing",
      "Framework-agnostic — LangChain, CrewAI, AutoGen, or your own stack",
      "Your knowledge graph persists independent of whichever framework you run today",
    ],
    cta: "When the next agent framework drops next month — and it will — you connect your existing Cortex instance to the new system in an afternoon.",
  },
  {
    icon: Building2,
    label: "For Enterprise Teams",
    title: "Make organizational memory survive beyond tenure",
    description:
      "You're not building AI infrastructure. You're trying to make your teams faster, your customers better served, and your institutional knowledge survive beyond the people who carry it.",
    points: [
      "Managed knowledge graph with zero operational overhead",
      "Upload documents, run the pipeline, agents know your organization",
      "When a senior engineer leaves, their knowledge stays",
      "Provision an account for every employee in the companion Cortex Chat app",
      "Multi-tenant collections for teams, clients, and projects",
      "Admin dashboard with visibility, control, and API key management",
    ],
    cta: "When regulations change, you update one document and every agent reflects the change immediately.",
  },
  {
    icon: Users,
    label: "For Communities",
    title: "Turn a community's collective knowledge into shared memory",
    description:
      "DAOs, open-source projects, and member organizations run on knowledge scattered across Discord, forums, docs, and people's heads. Cortex gives your community one curated graph its members — and their agents — can actually draw on.",
    points: [
      "Curate contributions into one growing, canonical knowledge graph",
      "Give members their own accounts in the companion Cortex Chat app",
      "Scope collections so groups see exactly the knowledge meant for them",
      "Every member's agent answers with the community's context, not guesses",
      "Grows with every source added — web pages, repos, and more",
    ],
    cta: "New members get up to speed from day one, and the knowledge outlasts any single contributor.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export function Audience() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Who It&apos;s For
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-6">
            One platform,
            <br />
            <span className="text-muted-foreground">every institution</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
            Whether you&apos;re building agent infrastructure, running a company,
            or curating a community&apos;s shared knowledge, Cortex meets you
            where you are.
          </p>
        </div>

        {/* Audience Cards */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {audiences.map((audience) => (
            <motion.div
              key={audience.label}
              className="bg-background p-8 md:p-10 group"
              variants={itemVariants}
            >
              {/* Icon + Label */}
              <div className="mb-8">
                <audience.icon
                  className="h-6 w-6 text-accent mb-4"
                  strokeWidth={1.5}
                />
                <span className="text-xs font-mono uppercase tracking-widest text-accent">
                  {audience.label}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground mb-4">
                {audience.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-8">
                {audience.description}
              </p>

              {/* Points */}
              <ul className="space-y-3 mb-8">
                {audience.points.map((point, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-foreground"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Closing statement */}
              <div className="pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  {audience.cta}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
