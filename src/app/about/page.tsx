import type { Metadata } from "next";
import { AboutContent } from "./about-content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About - Cortex",
  description:
    "Cortex is the open-source institutional memory layer for AI agents — one accountable knowledge graph in a single SQLite file, built by the Museum of Crypto Art. Learn about the mission, values, and MOCA ecosystem behind it.",
  path: "/about",
  image: "/Background_05.jpg",
  imageAlt:
    "About Cortex — institutional memory for the agentic era, built by the Museum of Crypto Art",
  ogDescription:
    "Institutional memory for the agentic era. Learn how Cortex closes the gap between what AI knows and what your institution knows.",
  keywords: [
    "about Cortex",
    "Museum of Crypto Art",
    "MOCA",
    "open source agent memory",
    "institutional memory",
  ],
});

export default function AboutPage() {
  return <AboutContent />;
}
