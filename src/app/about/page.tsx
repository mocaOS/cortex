import type { Metadata } from "next";
import { AboutContent } from "./about-content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Cortex — Built by MOCA",
  description:
    "Cortex is the open-source institutional memory layer for AI agents — built by MOCA (Museum of Crypto Art), a Creative Lab at the intersection of art and technology. Learn how The Library led to an accountable knowledge graph in a single SQLite file.",
  path: "/about",
  image: "/Background_05.jpg",
  imageAlt:
    "About Cortex — the open-source institutional memory layer for AI agents, built by MOCA (Museum of Crypto Art), a Creative Lab at the intersection of art and technology",
  ogDescription:
    "Cortex is the open-source institutional memory layer for AI agents, built by MOCA (Museum of Crypto Art), a Creative Lab at the intersection of art and technology. Learn how The Library led to an accountable knowledge graph in a single SQLite file.",
  keywords: [
    "about Cortex",
    "Creative Lab",
    "MOCA",
    "Museum of Crypto Art",
    "open source agent memory",
    "institutional memory",
  ],
});

export default function AboutPage() {
  return <AboutContent />;
}
