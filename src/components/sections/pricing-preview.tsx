"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { pricingTiers } from "@/data/pricing";
import { Card, CardBadge } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";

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

export function PricingPreview() {
  // Show Starter, Team, Business (skip Free tier at index 0)
  const previewTiers = pricingTiers.slice(1, 4);

  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Pricing
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            Simple, transparent
            <br />
            <span className="text-muted-foreground">pricing</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Start small and scale as you grow. No hidden fees, no surprises.
          </p>
        </div>

        {/* Pricing Cards */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {previewTiers.map((tier, index) => (
            <motion.div key={tier.name} variants={itemVariants}>
              <Card
                bordered
                highlighted={tier.highlighted}
                className="h-full flex flex-col"
              >
                {tier.badge && <CardBadge>{tier.badge}</CardBadge>}

                {/* Tier Name */}
                <div className="mb-4">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {tier.name}
                  </h3>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                    {tier.price}
                  </span>
                  {tier.priceNote && (
                    <span className="text-muted-foreground text-sm">
                      {tier.priceNote}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-6">
                  {tier.description}
                </p>

                {/* Limits */}
                <div className="grid grid-cols-2 gap-3 mb-6 p-4 bg-background/50 border border-border">
                  <div>
                    <div className="text-sm font-mono text-foreground">
                      {tier.limits.storage}
                    </div>
                    <div className="text-xs text-muted-foreground">Storage</div>
                  </div>
                  <div>
                    <div className="text-sm font-mono text-foreground">
                      {tier.limits.queries}
                    </div>
                    <div className="text-xs text-muted-foreground">Queries</div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-sm font-mono text-foreground">
                      {tier.limits.collections}
                    </div>
                    <div className="text-xs text-muted-foreground">Collections</div>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.slice(0, 4).map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm">
                      <Check
                        className="h-4 w-4 text-accent shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <ButtonLink
                  href="#waitlist"
                  variant={tier.highlighted ? "secondary" : "outline"}
                  className="w-full justify-center"
                >
                  {tier.cta}
                </ButtonLink>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Free Tier Callout */}
        <div className="mt-12 p-6 border border-border bg-background/50 text-center">
          <p className="text-muted-foreground">
            <span className="text-foreground font-semibold">Start free</span> — Get 500 MB storage and 1K queries/mo at no cost.{" "}
            <Link href="/signup" className="text-accent hover:underline">
              Sign up for free
            </Link>{" "}
            and only pay when you need more.
          </p>
        </div>

        {/* Full Pricing Link */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent group"
          >
            <span className="relative">
              View Full Pricing
              <span className="absolute bottom-0 left-0 h-0.5 w-full bg-accent transform origin-left transition-transform duration-150 group-hover:scale-x-110" />
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
