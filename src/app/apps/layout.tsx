import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Apps - Cortex",
  description:
    "Install apps into your own Cortex with one click from the public registry at registry.cortex.eco — sync Dropbox, Nextcloud, and paperless-ngx folders or transcribe YouTube channels into your knowledge graph, free and open source. Web Import and Git Integration are built in; build your own app with AI via the builder skills.",
  path: "/apps",
  image: "/Background_04.jpg",
  imageAlt:
    "Cortex apps — sync Dropbox, Nextcloud, YouTube, and document archives into your knowledge graph, installed from the open registry",
  ogDescription:
    "An app store for your knowledge graph — one-click installs from the open registry, running inside your own Cortex. Dropbox, Nextcloud, YouTube, paperless-ngx and more.",
  keywords: [
    "Cortex apps",
    "Cortex registry",
    "knowledge graph ingestion",
    "Dropbox sync",
    "Nextcloud sync",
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
