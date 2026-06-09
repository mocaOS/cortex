import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Use Cases - Cortex",
  description:
    "See how real teams use Cortex: keeping support answers in sync with live docs, giving on-call engineers instant access to past incidents, ramping new sales reps, and giving every agent in your product shared memory.",
  openGraph: {
    images: ["/social-prev.jpg"],
    title: "Use Cases - Cortex",
    description:
      "Discover how teams use Cortex for AI agent memory, knowledge bases, and more.",
  },
};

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
