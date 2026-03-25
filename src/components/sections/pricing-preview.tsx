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
  // Show Free, Individual, Enthusiast, Business (first 4 tiers)
  const previewTiers = pricingTiers.slice(0, 4);
  // Enterprise tier for footer
  const enterpriseTier = pricingTiers[4];

  return (
    <section className="border-t border-border bg-muted">
      <div className="section-container py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
            <span className="w-8 h-px bg-accent" />
            Pricing
          </span>
          <h2 className="text-display-sm md:text-display text-foreground mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-muted-foreground text-lg">
            Start small and scale as you grow. Free apps included on every plan.
            Premium apps available as one-time purchases. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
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
                      {tier.limits.files}
                    </div>
                    <div className="text-xs text-muted-foreground">Files</div>
                  </div>
                  <div>
                    <div className="text-sm font-mono text-foreground">
                      {tier.limits.entities}
                    </div>
                    <div className="text-xs text-muted-foreground">Entities</div>
                  </div>
                  <div>
                    <div className="text-sm font-mono text-foreground">
                      {tier.limits.queries}
                    </div>
                    <div className="text-xs text-muted-foreground">Queries</div>
                  </div>
                  <div>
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

        {/* Enterprise Footer */}
        <motion.div 
          className="mt-12 p-6 md:p-8 border border-border bg-background/50"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                {enterpriseTier.name}
              </h3>
              <p className="text-muted-foreground text-sm max-w-xl">
                Need something tailored? Request a custom app for your
                organization. Submit your requirements, receive a quote, and pay
                seamlessly — we build it, you launch it.
              </p>
            </div>
            <ButtonLink
              href="/contact"
              variant="outline"
              className="shrink-0"
            >
              {enterpriseTier.cta}
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
          </div>
        </motion.div>

        {/* Membership Notice */}
        <motion.div 
          className="mt-6 p-6 border border-accent/30 bg-accent/5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h4 className="text-lg font-semibold tracking-tight text-foreground mb-1">
                MOCA Flatrate
              </h4>
              <p className="text-muted-foreground text-sm">
                Free <span className="text-accent font-semibold">Enthusiast</span> for Community Members. Hold DeCC0 or stake $MOCA.
              </p>
            </div>
            <div className="flex gap-4 text-sm font-mono text-foreground shrink-0">
              <div className="text-center">
                <div className="text-foreground">3,000</div>
                <div className="text-xs text-muted-foreground">Files</div>
              </div>
              <div className="text-center">
                <div className="text-foreground">100K</div>
                <div className="text-xs text-muted-foreground">Entities</div>
              </div>
              <div className="text-center">
                <div className="text-foreground">100K</div>
                <div className="text-xs text-muted-foreground">Queries</div>
              </div>
              <div className="text-center">
                <div className="text-foreground">100</div>
                <div className="text-xs text-muted-foreground">Collections</div>
              </div>
            </div>
          </div>
        </motion.div>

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
