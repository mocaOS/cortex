import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { HowItWorks } from "@/components/sections/how-it-works";
import { UseCasesPreview } from "@/components/sections/use-cases-preview";
import { AppsPreview } from "@/components/sections/apps-preview";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <UseCasesPreview />
      <AppsPreview />
      <HowItWorks />
      <Features />
      <PricingPreview />
      <FAQ />
      <CTA />
    </>
  );
}
