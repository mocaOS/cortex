"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { builderUseCases, teamUseCases, type UseCase } from "@/data/use-cases";
import { ButtonLink } from "@/components/ui/button";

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

const tabs = [
  { id: "builders", label: "For Builders" },
  { id: "teams", label: "For Teams" },
] as const;

function UseCaseCard({ useCase, index }: { useCase: UseCase; index: number }) {
  return (
    <section
      id={useCase.id}
      className={index % 2 === 1 ? "bg-muted" : ""}
    >
      <div className="section-container py-20 md:py-28">
        <motion.div
          className="grid lg:grid-cols-2 gap-12 lg:gap-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Content */}
          <motion.div variants={itemVariants}>
            {/* Icon */}
            <div className="mb-6">
              <useCase.icon
                className="h-8 w-8 md:h-10 md:w-10 text-accent"
                strokeWidth={1.5}
              />
            </div>

            {/* Title */}
            <h3 className="text-display-sm text-foreground mb-2">
              {useCase.title}
            </h3>
            <p className="text-lg text-accent mb-6">{useCase.subtitle}</p>

            {/* Scenario Hook */}
            <div className="border-l-2 border-accent pl-4 mb-6">
              <p className="italic text-muted-foreground">
                {useCase.scenarioHook}
              </p>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed mb-8">
              {useCase.description}
            </p>

            {/* Benefits */}
            <h4 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
              Key Benefits
            </h4>
            <ul className="space-y-3">
              {useCase.benefits.map((benefit, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-foreground"
                >
                  <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Example Query/Response */}
          <motion.div variants={itemVariants}>
            <div className="border border-border bg-background">
              <div className="p-6 border-b border-border">
                <h4 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                  Example Query
                </h4>
                <p className="text-foreground font-medium">
                  &ldquo;{useCase.example.query}&rdquo;
                </p>
              </div>
              <div className="p-6 bg-muted">
                <h4 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                  Cortex Response
                </h4>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {useCase.example.response}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default function UseCasesPage() {
  const handleTabClick = (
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
              Where your organization&apos;s knowledge
              <br />
              <span className="text-muted-foreground">goes to work</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Two entry points. Same outcome: agents that actually know your
              world.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Sticky Anchor Tabs */}
      <nav className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="section-container">
          <div className="flex gap-8">
            {tabs.map((tab) => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={(e) => handleTabClick(e, tab.id)}
                className="py-4 text-sm font-semibold tracking-wide text-muted-foreground hover:text-foreground transition-colors border-b-2 border-transparent hover:border-accent"
              >
                {tab.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Section 1: For AI-Native Builders */}
      <section id="builders" className="border-b border-border">
        <div className="section-container pt-20 md:pt-28 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              For AI-Native Builders
            </span>
            <p className="text-lg text-muted-foreground max-w-2xl">
              You&apos;re building on top of agent frameworks. Your retrieval
              layer is fragile. Your memory evaporates between framework
              migrations. Here&apos;s what changes.
            </p>
          </motion.div>
        </div>
      </section>
      {builderUseCases.map((useCase, index) => (
        <div key={useCase.id} className="border-b border-border">
          <UseCaseCard useCase={useCase} index={index} />
        </div>
      ))}

      {/* Section 2: For Enterprise Teams */}
      <section id="teams" className="border-b border-border bg-muted">
        <div className="section-container pt-20 md:pt-28 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              For Enterprise Teams
            </span>
            <p className="text-lg text-muted-foreground max-w-2xl">
              You&apos;re not building agent infrastructure. You&apos;re trying
              to make your teams faster, your customers better served, and your
              institutional knowledge survive beyond the people who carry it.
            </p>
          </motion.div>
        </div>
      </section>
      {teamUseCases.map((useCase, index) => (
        <div key={useCase.id} className="border-b border-border">
          <UseCaseCard useCase={useCase} index={index} />
        </div>
      ))}

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6">
            Your agents are only as good as what they know
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Join the waitlist for early access to institutional memory
            infrastructure.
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
