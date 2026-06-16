"use client";

import * as React from "react";
import Image from "next/image";
import { Check, ArrowRight, Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { pricingTiers, pricingFaqs, ANNUAL_DISCOUNT } from "@/data/pricing";
import { Card, CardBadge } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type BillingPeriod = "monthly" | "yearly";

/** Formats a USD amount, dropping the decimals when the value is whole. */
function formatUsd(value: number): string {
  return `$${Number.isInteger(value) ? value : value.toFixed(2)}`;
}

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

export default function PricingPage() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);
  const [billing, setBilling] = React.useState<BillingPeriod>("monthly");
  // First 4 tiers (Free, Individual, Enthusiast, Business) for the cards
  const pricedTiers = pricingTiers.slice(0, 4);
  // Enterprise tier for footer
  const enterpriseTier = pricingTiers[4];

  // Resolve the headline price, note, and sub-hint for a tier given the
  // selected billing period. Tiers without a numeric monthlyPrice (Free) fall
  // back to their static display string.
  const getPriceDisplay = (tier: (typeof pricingTiers)[number]) => {
    if (tier.monthlyPrice == null) {
      return { amount: tier.price, note: tier.priceNote, hint: undefined as string | undefined };
    }
    if (billing === "monthly") {
      return {
        amount: formatUsd(tier.monthlyPrice),
        note: "/month",
        hint: "Save 10% paid annually",
      };
    }
    const perMonth = tier.monthlyPrice * (1 - ANNUAL_DISCOUNT);
    const yearlyTotal = perMonth * 12;
    return {
      amount: formatUsd(perMonth),
      note: "/mo billed annually",
      hint: `${formatUsd(yearlyTotal)} billed yearly`,
    };
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <Image
          src="/Background_03.jpg"
          alt="Abstract Cortex visual for Cortex pricing plans"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center -z-10 select-none pointer-events-none"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="section-container py-20 md:py-28">
          <div className="max-w-2xl">
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px bg-accent" />
              Pricing
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Simple pricing
              <br />
              <span className="text-accent">that scales with you</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Start free, scale as you grow. No hidden fees, no surprises.
              All plans include core features &mdash; save 10% when you pay annually.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          {/* Billing period toggle */}
          <motion.div
            className="flex justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div
              role="group"
              aria-label="Billing period"
              className="inline-flex items-center border border-border bg-muted p-1 font-mono text-sm"
            >
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                aria-pressed={billing === "monthly"}
                className={cn(
                  "px-5 py-2 transition-colors",
                  billing === "monthly"
                    ? "bg-accent text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                aria-pressed={billing === "yearly"}
                className={cn(
                  "flex items-center gap-2 px-5 py-2 transition-colors",
                  billing === "yearly"
                    ? "bg-accent text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                Yearly
                <span
                  className={cn(
                    "text-xs",
                    billing === "yearly" ? "text-background" : "text-accent"
                  )}
                >
                  &minus;10%
                </span>
              </button>
            </div>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {pricedTiers.map((tier) => (
              <motion.div key={tier.name} variants={itemVariants}>
                <Card
                  bordered
                  highlighted={tier.highlighted}
                  className="h-full flex flex-col"
                >
                  {tier.badge && <CardBadge>{tier.badge}</CardBadge>}

                  {/* Tier Name */}
                  <div className="mb-4">
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                      {tier.name}
                    </h2>
                  </div>

                  {/* Price */}
                  {(() => {
                    const display = getPriceDisplay(tier);
                    return (
                      <div className="mb-4">
                        <span className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                          {display.amount}
                        </span>
                        {display.note && (
                          <span className="text-muted-foreground text-sm">
                            {display.note}
                          </span>
                        )}
                        {display.hint && (
                          <div className="text-accent text-xs font-mono mt-1">
                            {display.hint}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-6">
                    {tier.description}
                  </p>

                  {/* Limits */}
                  <div className="grid grid-cols-2 gap-3 mb-6 p-4 bg-muted border border-border">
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
                    {tier.features.map((feature, i) => (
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
                    href="https://app.cortex.eco" target="_blank" rel="noopener noreferrer"
                    variant={tier.highlighted ? "secondary" : "outline"}
                    className="w-full justify-center"
                  >
                    {tier.cta}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </ButtonLink>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Enterprise Footer */}
          <motion.div 
            className="mt-12 p-6 md:p-8 border border-border bg-muted/50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground mb-2">
                  {enterpriseTier.name}
                </h3>
                <p className="text-muted-foreground text-sm max-w-xl">
                  {enterpriseTier.description}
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
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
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
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <div className="mb-12">
            <h2 className="text-display-sm text-foreground mb-4">
              Compare plans
            </h2>
            <p className="text-muted-foreground text-lg">
              See what's included in each tier.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 pr-4 text-sm font-semibold text-foreground">
                    Feature
                  </th>
                  {pricingTiers.map((tier) => (
                    <th
                      key={tier.name}
                      className="text-center py-4 px-4 text-sm font-semibold text-foreground"
                    >
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Limits Section */}
                <tr className="border-b border-border bg-muted/50">
                  <td className="py-4 pr-4 text-sm font-semibold text-foreground">
                    Files
                  </td>
                  {pricingTiers.map((tier) => (
                    <td key={tier.name} className="text-center py-4 px-4 text-sm font-mono text-foreground">
                      {tier.limits.files}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-border bg-muted/50">
                  <td className="py-4 pr-4 text-sm font-semibold text-foreground">
                    Entities
                  </td>
                  {pricingTiers.map((tier) => (
                    <td key={tier.name} className="text-center py-4 px-4 text-sm font-mono text-foreground">
                      {tier.limits.entities}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-border bg-muted/50">
                  <td className="py-4 pr-4 text-sm font-semibold text-foreground">
                    Queries
                  </td>
                  {pricingTiers.map((tier) => (
                    <td key={tier.name} className="text-center py-4 px-4 text-sm font-mono text-foreground">
                      {tier.limits.queries}
                    </td>
                  ))}
                </tr>
                <tr className="border-b border-border bg-muted/50">
                  <td className="py-4 pr-4 text-sm font-semibold text-foreground">
                    Collections
                  </td>
                  {pricingTiers.map((tier) => (
                    <td key={tier.name} className="text-center py-4 px-4 text-sm font-mono text-foreground">
                      {tier.limits.collections}
                    </td>
                  ))}
                </tr>
                {/* Features Section */}
                {[
                  { feature: "GraphRAG Entity Extraction", all: true },
                  { feature: "Hybrid Search", all: true },
                  { feature: "RAG Q&A with Citations", all: true },
                  { feature: "API Access", all: true },
                  { feature: "Multiple Collections", free: false, individual: true, enthusiast: true, business: true, enterprise: true },
                  { feature: "Usage Analytics", free: false, individual: false, enthusiast: true, business: true, enterprise: true },
                  { feature: "Priority Support", free: false, individual: false, enthusiast: true, business: true, enterprise: true },
                  { feature: "Advanced Security", free: false, individual: false, enthusiast: false, business: true, enterprise: true },
                  { feature: "Dedicated Support", free: false, individual: false, enthusiast: false, business: true, enterprise: true },
                  { feature: "Custom Integrations", free: false, individual: false, enthusiast: false, business: false, enterprise: true },
                  { feature: "SSO/SAML", free: false, individual: false, enthusiast: false, business: false, enterprise: true },
                  { feature: "SLA Guarantee", free: false, individual: false, enthusiast: false, business: false, enterprise: true },
                  { feature: "On-Premise Option", free: false, individual: false, enthusiast: false, business: false, enterprise: true },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-border">
                    <td className="py-4 pr-4 text-sm text-foreground">
                      {row.feature}
                    </td>
                    {pricingTiers.map((tier) => {
                      const tierKey = tier.name.toLowerCase() as keyof typeof row;
                      const hasFeature = row.all || row[tierKey];
                      return (
                        <td key={tier.name} className="text-center py-4 px-4">
                          {hasFeature ? (
                            <Check
                              className="h-4 w-4 text-accent mx-auto"
                              strokeWidth={1.5}
                            />
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Section Header */}
            <div className="lg:col-span-2">
              <h2 className="text-display-sm text-foreground mb-4">
                Pricing
                <br />
                FAQ
              </h2>
              <p className="text-muted-foreground">
                Everything you need to know about our pricing and billing.
              </p>
            </div>

            {/* FAQ List */}
            <div className="lg:col-span-3">
              <div className="divide-y divide-border">
                {pricingFaqs.map((faq, index) => (
                  <div key={index} className="py-6">
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === index ? null : index)
                      }
                      className="flex items-start justify-between w-full text-left gap-4"
                    >
                      <span className="text-lg font-semibold text-foreground pr-4">
                        {faq.question}
                      </span>
                      <span className="shrink-0 mt-1">
                        {openFaq === index ? (
                          <Minus
                            className="h-[18px] w-[18px] text-accent"
                            strokeWidth={1.5}
                          />
                        ) : (
                          <Plus
                            className="h-[18px] w-[18px] text-muted-foreground"
                            strokeWidth={1.5}
                          />
                        )}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaq === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="waitlist" className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6 max-w-2xl mx-auto">
            Ready to get started?
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            Register now for early access and special beta pricing.
          </p>
          <ButtonLink
            href="https://app.cortex.eco" target="_blank" rel="noopener noreferrer"
            variant="secondary"
            size="lg"
            className="border-background text-background hover:bg-background hover:text-foreground"
          >
            Register Now
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
