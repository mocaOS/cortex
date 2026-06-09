"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { personas, type Persona } from "@/data/use-cases";
import { ButtonLink } from "@/components/ui/button";
import { PageFAQ } from "@/components/sections/page-faq";

const useCasesFaqs = [
  {
    question: "What types of teams use Cortex?",
    answer:
      "Cortex is used by SRE teams for incident response memory, sales teams for battlecard management, support teams for documentation sync, engineering teams for multi-agent shared memory, legal teams for contract analysis, product teams for organizational learning, and platform teams for compliance automation.",
  },
  {
    question: "How do AI agents connect to Cortex?",
    answer:
      "Agents connect via Cortex\u2019s 60+ REST API endpoints or by dropping the Cortex skill file into your agent. Any framework \u2014 LangChain, CrewAI, AutoGen, custom builds \u2014 can query the knowledge graph, search documents, and retrieve cited answers programmatically.",
  },
  {
    question: "Can multiple agents share the same knowledge base?",
    answer:
      "Yes. Cortex is designed as shared infrastructure. Multiple agents across different frameworks can query the same knowledge graph simultaneously. Collections and API key permissions let you control which agents access which knowledge.",
  },
  {
    question: "How quickly can I get started?",
    answer:
      "You can start ingesting documents and querying your knowledge graph within minutes. Cortex handles entity extraction, relationship mapping, and embedding automatically. The free tier includes 50 documents and 1,000 queries per month.",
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

function PersonaSection({
  persona,
  index,
}: {
  persona: Persona;
  index: number;
}) {
  const isAlt = index % 2 === 1;

  return (
    <section id={persona.id} className={isAlt ? "bg-muted" : ""}>
      <div className="section-container py-20 md:py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Persona Header */}
          <motion.div className="mb-10" variants={itemVariants}>
            <div className="flex items-center gap-4 mb-4">
              <persona.icon
                className="h-8 w-8 md:h-10 md:w-10 text-accent"
                strokeWidth={1.5}
              />
              <div>
                <h2 className="text-display-sm text-foreground">
                  {persona.name}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {persona.role} · {persona.company}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Story */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Pain: Moment + Frustration */}
            <motion.div variants={itemVariants}>
              <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                The Moment
              </h3>
              <p className="text-foreground leading-relaxed mb-8">
                {persona.story.moment}
              </p>

              <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                The Frustration
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {persona.story.frustration}
              </p>
            </motion.div>

            {/* Resolution: With Cortex */}
            <motion.div variants={itemVariants}>
              <div className="border-l-2 border-accent pl-6 h-full">
                <h3 className="text-sm font-mono uppercase tracking-wider text-accent mb-4">
                  With Cortex
                </h3>
                <p className="text-foreground leading-relaxed mb-8">
                  {persona.story.withCortex}
                </p>

                {/* Capability Tags */}
                <div className="flex flex-wrap gap-2">
                  {persona.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="inline-flex items-center px-3 py-1 text-xs font-mono tracking-wide text-accent bg-accent/10 border border-accent/20"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function UseCasesPage() {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Hero Section */}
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
              Use Cases
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Every organization has the same problem.
              <br />
              <span className="text-muted-foreground">Nobody remembers.</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Meet the people Cortex was built for.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Sticky Persona Nav */}
      <nav className="sticky top-16 md:top-20 z-30 bg-background border-b border-border">
        <div className="section-container">
          <div className="flex gap-6 overflow-x-auto scrollbar-none">
            {personas.map((persona) => (
              <a
                key={persona.id}
                href={`#${persona.id}`}
                onClick={(e) => handleNavClick(e, persona.id)}
                className="py-4 text-sm font-semibold tracking-wide text-muted-foreground hover:text-foreground transition-colors border-b-2 border-transparent hover:border-accent whitespace-nowrap"
              >
                {persona.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Persona Sections */}
      {personas.map((persona, index) => (
        <div key={persona.id} className="border-b border-border">
          <PersonaSection persona={persona} index={index} />
        </div>
      ))}

      {/* FAQ */}
      <PageFAQ
        faqs={useCasesFaqs}
        sectionLabel="Use Cases FAQ"
        title="Common questions"
        subtitle="How teams connect AI agents to organizational knowledge."
      />

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6">
            Your agents are only as good as what they know
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            These aren&apos;t hypothetical scenarios. They&apos;re happening in
            your organization right now. Cortex makes sure the answer is always
            there.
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
              href="https://library.moca.qwellco.de/"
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
