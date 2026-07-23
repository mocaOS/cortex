import type { Metadata } from "next";
import { AskContent } from "./ask-content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Ask Cortex - Chat with Our Knowledge Graph",
  description:
    "Ask Cortex whether it can solve your use case — live, against our own knowledge graph. Brainstorm workflows, validate ideas, and get answers sourced from the Cortex handbook and docs, citations included.",
  path: "/ask",
  image: "/Background_02.jpg",
  imageAlt:
    "Ask Cortex — chat live with the Cortex knowledge graph to validate your use case and brainstorm workflows",
  keywords: [
    "ask Cortex",
    "Cortex chat",
    "Cortex demo",
    "knowledge graph chat",
    "deep research",
    "agent memory questions",
    "Cortex use cases",
  ],
});

export default function AskPage() {
  return <AskContent />;
}
