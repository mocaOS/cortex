import { Hero } from "@/components/sections/hero";
import { DogfoodingCallout } from "@/components/sections/dogfooding-callout";
import { ValueProps } from "@/components/sections/value-props";
import { Problem } from "@/components/sections/problem";
import { Features } from "@/components/sections/features";
import { HowItWorks } from "@/components/sections/how-it-works";
import { UseCasesPreview } from "@/components/sections/use-cases-preview";
import { AppsPreview } from "@/components/sections/apps-preview";
import { SkillIntegration } from "@/components/sections/skill-integration";
import { SkillsHub } from "@/components/sections/skills-marketplace";
import { Audience } from "@/components/sections/audience";
import { Flywheel } from "@/components/sections/flywheel";
import { CompetitiveComparison } from "@/components/sections/competitive-comparison";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { FAQJsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/data/faqs";

export default function Home() {
  return (
    <>
      <FAQJsonLd faqs={faqs} />
      <Hero />
      <DogfoodingCallout />
      <ValueProps />
      <Problem />
      <UseCasesPreview />
      <AppsPreview />
      <SkillIntegration />
      <SkillsHub />
      <Flywheel />
      <HowItWorks />
      <Audience />
      <Features />
      <CompetitiveComparison />
      <PricingPreview />
      <FAQ />
      <CTA />
    </>
  );
}
