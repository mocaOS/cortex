import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Changelog - Cortex",
  description:
    "Latest updates, features, and improvements to the Cortex knowledge graph platform for AI agents.",
  openGraph: {
    title: "Changelog - Cortex",
    description:
      "Latest updates, features, and improvements to the Cortex knowledge graph platform for AI agents.",
  },
};

export default function ChangelogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.so" },
          { name: "Changelog", url: "https://cortex.so/changelog" },
        ]}
      />
      {children}
    </>
  );
}
