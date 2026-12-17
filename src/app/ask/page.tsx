import type { Metadata } from "next";
import { AskContent } from "./ask-content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Ask Cortex — Questions About Cortex",
  description:
    "Ask us anything about Cortex. Start with Chat for a quick answer, or switch to Deep Research for questions that span several sources. Answers draw on our own documentation and handbook, with sources cited.",
  path: "/ask",
  image: "/Background_02.jpg",
  imageAlt:
    "Ask Cortex — ask questions about Cortex and get sourced answers from the handbook and documentation",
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
