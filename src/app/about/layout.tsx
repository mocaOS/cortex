import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "About - Cortex",
  description:
    "Cortex is built by the Museum of Crypto Art — pioneering AI infrastructure for institutional memory. Learn our mission, team, and story.",
  openGraph: {
    title: "About - Cortex",
    description:
      "Built by the Museum of Crypto Art, Cortex is institutional memory infrastructure for AI agents.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.so" },
          { name: "About", url: "https://cortex.so/about" },
        ]}
      />
      {children}
    </>
  );
}
