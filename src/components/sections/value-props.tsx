"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Network, Cable, Store } from "lucide-react";

const valueProps = [
  {
    icon: Network,
    title: "Knowledge that connects, not just stores",
    description:
      "Cortex doesn\u2019t just chunk and embed your documents. It builds a living map of your organization\u2019s memory \u2014 connecting people, decisions, and context \u2014 so agents can reason across everything your team knows, not just retrieve similar text.",
  },
  {
    icon: Cable,
    title: "Portable memory for a fast-moving stack",
    description:
      "A native MCP server with eight composable tools, REST under /v1/*, and official TypeScript and Python SDKs. Connect any agent, any framework, any model. When you switch frameworks next quarter, the same SQLite file comes with you \u2014 no rebuild required.",
  },
  {
    icon: Store,
    title: "Memory that grows with every source",
    description:
      "Connect the web, your Git repos, YouTube, and more. Every source you add deepens your organizational memory \u2014 and every agent in your stack gets smarter because of it.",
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

export function ValueProps() {
  return (
    <section className="border-t border-border">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-4xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Why Cortex
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            Memory
            <br />
            <span className="text-muted-foreground">over model</span>
          </h2>
        </div>

        {/* Value Prop Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {valueProps.map((prop) => (
            <motion.div
              key={prop.title}
              className="bg-background p-6 md:p-8 group"
              variants={itemVariants}
            >
              <div className="mb-6">
                <prop.icon
                  className="h-6 w-6 md:h-7 md:w-7 text-accent"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-foreground mb-3">
                {prop.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {prop.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
