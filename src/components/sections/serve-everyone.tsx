"use client";

import * as React from "react";
import { MessagesSquare, Bot, Blocks } from "lucide-react";
import { motion } from "framer-motion";

const surfaces = [
  {
    icon: MessagesSquare,
    label: "Bundled chat",
    title: "Give your whole team a workspace",
    description:
      "Cortex Chat is the companion workspace for your instance. Provision an account for every employee — or let them sign in through your identity provider with single sign-on (OpenID Connect). Everyone chats over the same company knowledge graph, shared projects let teammates watch each other’s answers stream in realtime, and portable personalities tune the assistant per team. No agent to build, no code to write: your team is asking questions on day one.",
    footnote: "SSO or provisioned accounts — everyone’s in on day one.",
  },
  {
    icon: Bot,
    label: "Personal agents",
    title: "Enrich the agents they already run",
    description:
      "Wire Cortex into the personal agents your team already uses — Claude Code, Cursor, Hermes, or your own. Drop in the Cortex skill and every reply comes back enriched with your company’s context, not just what the model learned from the internet. One graph feeds every agent at once.",
    footnote: "Every agent reads and writes the same memory.",
  },
  {
    icon: Blocks,
    label: "Customer-facing",
    title: "Embed it in the product you ship",
    description:
      "Already serving a B2C customer base? Integrate Cortex into the applications you sell. The 100+ REST APIs let you put grounded, cited answers straight inside your existing product, so your own customers get your organization’s knowledge without ever leaving your app.",
    footnote: "Your knowledge graph, inside your product.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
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

export function ServeEveryone() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            One Instance &middot; Institutional Scale
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-6">
            Set it up once.
            <br />
            <span className="text-accent">Serve everyone.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
            A single Cortex instance is shared infrastructure for as many people
            as you need. Give your whole team accounts in the companion chat app, plug
            it into the agents everyone already runs, or embed it in the products
            you ship to customers &mdash; all reading and writing one growing
            knowledge graph any agent or app in your organization can draw on.
          </p>
        </div>

        {/* Surface Cards */}
        <motion.div
          className="grid lg:grid-cols-3 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {surfaces.map((surface) => (
            <motion.div
              key={surface.label}
              className="bg-background p-8 md:p-10 flex flex-col"
              variants={itemVariants}
            >
              {/* Icon + Label */}
              <div className="mb-8">
                <surface.icon
                  className="h-6 w-6 text-accent mb-4"
                  strokeWidth={1.5}
                />
                <span className="text-xs font-mono uppercase tracking-widest text-accent">
                  {surface.label}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground mb-4">
                {surface.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-8 flex-1">
                {surface.description}
              </p>

              {/* Footnote */}
              <div className="pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground italic leading-relaxed">
                  {surface.footnote}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom callout */}
        <motion.div
          className="mt-8 p-6 border border-accent/30 bg-accent/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-foreground text-sm leading-relaxed">
            <span className="text-accent font-semibold">
              One graph underneath all three.
            </span>{" "}
            Whether someone opens the chat, fires up their own agent, or is a
            customer inside your product, they&apos;re drawing on the same living
            knowledge graph &mdash; and collections and granular API key
            permissions keep every audience scoped to exactly what it should see.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
