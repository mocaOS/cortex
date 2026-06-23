import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Apps - Cortex",
  description:
    "Browse apps that feed your Cortex knowledge graph. Web Import and Git Integration are built in; source apps ingest from platforms like YouTube, and workflow apps like Hermes Agent — the recommended agent harness, integrating Cortex via the Cortex skill — add better interfaces. Free and premium.",
  path: "/apps",
  image: "/Background_04.jpg",
  imageAlt:
    "Cortex apps — ingest from YouTube, the web, and GitHub, then put your knowledge graph to work across agents",
  ogDescription:
    "Apps that feed your knowledge graph — ingest from YouTube, the web, and GitHub, then put it to work across your agents.",
  keywords: [
    "Cortex apps",
    "knowledge graph ingestion",
    "YouTube ingestion",
    "GitHub ingestion",
    "Hermes Agent",
    "agent harness",
  ],
});

export default function AppsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.eco" },
          { name: "Apps", url: "https://cortex.eco/apps" },
        ]}
      />
      {children}
    </>
  );
}
