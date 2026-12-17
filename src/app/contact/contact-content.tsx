"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MessageSquare,
  Building2,
  Github,
  Twitter,
  ArrowRight,
} from "lucide-react";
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

const contactOptions = [
  {
    icon: Building2,
    title: "Enterprise & Sales",
    description:
      "Deploying Cortex across an organization? Talk to us about support, custom connectors, and running the instance on your own infrastructure.",
    cta: "hey@cortex.eco",
    href: "mailto:hey@cortex.eco",
  },
  {
    icon: MessageSquare,
    title: "Product & Support",
    description:
      "Questions about features, connectors, or how Cortex fits your stack? Reach out, or open an issue on GitHub for a reproducible bug.",
    cta: "hey@cortex.eco",
    href: "mailto:hey@cortex.eco",
  },
  {
    icon: Mail,
    title: "Partnerships",
    description:
      "Building on top of Cortex, integrating with the API, or exploring ecosystem collaboration? Let's talk.",
    cta: "hey@cortex.eco",
    href: "mailto:hey@cortex.eco",
  },
];

const socialLinks = [
  {
    icon: Twitter,
    label: "Twitter / X",
    handle: "@museumofcrypto",
    href: "https://twitter.com/museumofcrypto",
  },
  {
    icon: Github,
    label: "GitHub",
    handle: "Our Creative Lab",
    href: "https://github.com/mocaOS",
  },
];

export function ContactContent() {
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
              Contact
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Let&apos;s talk
              <br />
              <span className="text-muted-foreground">
                we&apos;re easy to reach
              </span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Whether you&apos;re evaluating Cortex for your team, building on
              our API, or just curious — we want to hear from you.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="mb-16">
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 block">
                Get in Touch
              </span>
              <h2 className="text-display-sm text-foreground">
                Choose the right channel
              </h2>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-8">
              {contactOptions.map((option, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="border border-border p-8 bg-background flex flex-col"
                >
                  <option.icon
                    className="h-8 w-8 text-accent mb-6"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {option.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                    {option.description}
                  </p>
                  <a
                    href={option.href}
                    className="text-sm font-mono text-accent hover:text-foreground transition-colors duration-150"
                  >
                    {option.cta}
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social + Community */}
      <section className="border-b border-border bg-muted">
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
                Community
              </span>
              <h2 className="text-display-sm text-foreground mb-6">
                Follow along
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Stay up to date on product releases, thought leadership on
                agentic AI, and the evolving landscape of organizational
                knowledge.
              </p>
              <div className="space-y-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-foreground hover:text-accent transition-colors duration-150 group"
                  >
                    <div className="border border-border p-3 bg-background group-hover:border-accent transition-colors duration-150">
                      <link.icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{link.label}</div>
                      <div className="text-xs text-muted-foreground font-mono">
                        {link.handle}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
            <motion.div variants={itemVariants}>
              <div className="border border-border p-8 bg-background">
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-6">
                  Response Times
                </h3>
                <div className="space-y-6">
                  {[
                    {
                      label: "Sales inquiries",
                      value: "Within 1 business day",
                    },
                    { label: "Support requests", value: "Within 24 hours" },
                    {
                      label: "Partnership outreach",
                      value: "Within 3 business days",
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-start gap-4"
                    >
                      <span className="text-sm text-muted-foreground">
                        {item.label}
                      </span>
                      <span className="text-sm text-foreground font-mono text-right">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Ready to get started?
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Read the source, start a file, or ask us anything. Cortex is
            Apache-2.0 and runs on your own infrastructure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ButtonLink
              href="https://github.com/mocaOS/cortex-app" target="_blank" rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Get Cortex on GitHub
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="/about"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Learn More
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
