import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Vibecode Connectors & Apps — Build Your Own with Cortex Skills",
  description:
    "Use the vibecode skill at cortexskills.org to build your own zero-dependency Cortex connector with your coding agent. Describe an API, archive, or internal tool and wire it into the same accountable knowledge graph — with thirteen built-in connectors as working references.",
  path: "/apps",
  image: "/Background_04.jpg",
  imageAlt:
    "Cortex apps and connectors — vibecode your own connector with the skills at cortexskills.org",
  ogTitle: "Vibecode Connectors & Apps - Cortex",
  ogDescription:
    "Use the vibecode skill at cortexskills.org to have your coding agent build a Cortex connector for your own source. Thirteen built-in connectors included as references.",
  keywords: [
    "vibecode Cortex connector",
    "Cortex connectors",
    "Cortex skills",
    "cortexskills.org",
    "build a knowledge graph connector",
    "knowledge graph ingestion",
    "ConnectorPlugin",
    "Paperless-ngx",
    "Notion",
    "Slack",
    "Linear",
    "GitHub sync",
    "MCP server",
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
