import { Hero } from "@/components/sections/hero";
import { WhyAgentStuck } from "@/components/sections/why-agent-stuck";
import { CortexIn3Lines, BuiltForBuilders, PricingForShipping, ClosingCTA } from "@/components/sections/cortex-in3lines";
import { DogfoodingCallout } from "@/components/sections/dogfooding-callout";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { UseCasesPreview } from "@/components/sections/use-cases-preview";
import { AppsPreview } from "@/components/sections/apps-preview";
import { SkillIntegration } from "@/components/sections/skill-integration";
import { SkillsHub } from "@/components/sections/skills-marketplace";
import { Flywheel } from "@/components/sections/flywheel";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Audience } from "@/components/sections/audience";
import { Features } from "@/components/sections/features";
import { CompetitiveComparison } from "@/components/sections/competitive-comparison";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { FAQJsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/data/faqs";

export default function Home() {
  return (
    <>
      <FAQJsonLd faqs={faqs} />
      <Hero />
      <WhyAgentStuck />
      <CortexIn3Lines />
      <BuiltForBuilders />
      <PricingForShipping />
      <ClosingCTA />
      <DogfoodingCallout />
      <PricingPreview />
      <UseCasesPreview />
      <AppsPreview />
      <SkillIntegration />
      <SkillsHub />
      <Flywheel />
      <HowItWorks />
      <Audience />
      <Features />
      <CompetitiveComparison />
      <FAQ />
      <CTA />
    </>
  );
}