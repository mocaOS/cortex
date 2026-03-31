import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Use Cases - Cortex",
  description:
    "Discover how teams use Cortex for AI agent memory, internal knowledge bases, customer support, sales enablement, research, and legal compliance.",
  openGraph: {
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
          { name: "Home", url: "https://cortex.so" },
          { name: "Use Cases", url: "https://cortex.so/use-cases" },
        ]}
      />
      {children}
    </>
  );
}
