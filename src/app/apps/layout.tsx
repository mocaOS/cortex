import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Apps — Sync Your Clouds into the Knowledge Graph - Cortex",
  description:
    "Install apps into your own Cortex with one click from the public registry at registry.cortex.eco — sync Google Drive, OneDrive, SharePoint, Dropbox, Nextcloud, any WebDAV server, and paperless-ngx archives, or transcribe YouTube channels into your knowledge graph, free and open source. Web Import and Git Integration are built in; build your own app with AI via the builder skills.",
  path: "/apps",
  image: "/Background_04.jpg",
  imageAlt:
    "Cortex apps — sync Google Drive, OneDrive, SharePoint, Dropbox, Nextcloud, YouTube, and document archives into your knowledge graph, installed from the open registry",
  ogTitle: "Apps - Cortex",
  ogDescription:
    "An app store for your knowledge graph — one-click installs from the open registry, running inside your own Cortex. Google Drive, OneDrive, SharePoint, Dropbox, Nextcloud, WebDAV, YouTube, paperless-ngx and more.",
  keywords: [
    "Cortex apps",
    "Cortex registry",
    "knowledge graph ingestion",
    "Google Drive sync",
    "OneDrive sync",
    "SharePoint sync",
    "Dropbox sync",
    "Nextcloud sync",
    "WebDAV sync",
    "YouTube transcription",
    "paperless-ngx",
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
