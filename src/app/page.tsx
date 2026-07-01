import { Hero } from "@/components/sections/hero";
import { WhyAgentStuck } from "@/components/sections/why-agent-stuck";
import { PricingForShipping } from "@/components/sections/cortex-in3lines";
import { DogfoodingCallout } from "@/components/sections/dogfooding-callout";
import { AppsPreview } from "@/components/sections/apps-preview";
import { Flywheel } from "@/components/sections/flywheel";
import { SkillIntegration } from "@/components/sections/skill-integration";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Audience } from "@/components/sections/audience";
import { ServeEveryone } from "@/components/sections/serve-everyone";
import { Features } from "@/components/sections/features";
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
      <DogfoodingCallout />
      <AppsPreview />
      <Flywheel />
      <SkillIntegration />
      <HowItWorks />
      <Audience />
      <ServeEveryone />
      <PricingForShipping />
      <Features />
      <FAQ />
      <CTA />
    </>
  );
}
