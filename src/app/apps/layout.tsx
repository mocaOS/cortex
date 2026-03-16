import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apps - Cortex",
  description:
    "Browse the Cortex app library. Source apps ingest knowledge from YouTube, Slack, Notion, and more. Workflow apps unlock better UX and integrations. Free and premium.",
  openGraph: {
    title: "Apps - Cortex",
    description:
      "Browse apps that extend your knowledge graph. Ingest from more sources, unlock better workflows.",
  },
};

export default function AppsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
