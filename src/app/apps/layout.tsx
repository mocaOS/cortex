import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apps - Cortex",
  description:
    "Browse apps that feed your Cortex knowledge graph. Source apps ingest from YouTube, the web, and your GitHub repositories; workflow apps like Hermes Agent — MOCA's recommended harness for SOULs — add better interfaces. Free and premium.",
  openGraph: {
    images: ["/social-prev.jpg"],
    title: "Apps - Cortex",
    description:
      "Apps that feed your knowledge graph — ingest from YouTube, the web, and GitHub, then put it to work across your agents.",
  },
};

export default function AppsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
