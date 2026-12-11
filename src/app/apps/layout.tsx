import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Apps & Connectors — Sources for the Accountable Graph - Cortex",
  description:
    "Thirteen built-in zero-dependency connectors ship inside Cortex — Paperless-ngx, Notion, Slack, Linear, S3/R2, WebDAV, Nextcloud, Dropbox, Google Drive, OneDrive, SharePoint, YouTube, and web crawl — plus incremental GitHub, GitLab, and Gitea sync, file parsers, and memory importers. Companion apps connect over REST and MCP.",
  path: "/apps",
  image: "/Background_04.jpg",
  imageAlt:
    "Cortex apps and connectors — thirteen built-in sources feeding one accountable knowledge graph",
  ogTitle: "Apps & Connectors - Cortex",
  ogDescription:
    "Thirteen built-in zero-dependency connectors, incremental Git sync, file parsers, and memory importers — plus companion apps connected over REST and MCP.",
  keywords: [
    "Cortex connectors",
    "knowledge graph ingestion",
    "Paperless-ngx",
    "Notion",
    "Slack",
    "Linear",
    "S3 R2",
    "WebDAV",
    "Nextcloud",
    "Dropbox",
    "Google Drive",
    "OneDrive",
    "SharePoint",
    "YouTube",
    "GitHub sync",
    "Hermes Agent",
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
