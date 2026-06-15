import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Use Cases - Cortex",
  description:
    "See how real teams use Cortex: keeping support answers in sync with live docs, giving on-call engineers instant access to past incidents, ramping new sales reps, and giving every agent in your product shared memory.",
  path: "/use-cases",
  image: "/Background_02.jpg",
  imageAlt:
    "Cortex use cases — support sync, incident response, sales enablement, and shared agent memory",
  ogDescription:
    "Discover how teams use Cortex for AI agent memory, knowledge bases, and more.",
  keywords: [
    "AI agent use cases",
    "agent memory use cases",
    "support automation",
    "incident response knowledge base",
    "sales enablement AI",
    "knowledge base for agents",
  ],
});

export default function UseCasesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.eco" },
          { name: "Use Cases", url: "https://cortex.eco/use-cases" },
        ]}
      />
      {children}
    </>
  );
}
