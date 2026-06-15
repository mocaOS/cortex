import type { Metadata } from "next";
import { AboutContent } from "./about-content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About - Cortex",
  description:
    "Cortex is the memory layer for AI agents — a living, traversable knowledge graph of what your organization knows. Learn about our mission, values, and the MOCA ecosystem behind it.",
  path: "/about",
  image: "/Background_05.jpg",
  imageAlt:
    "About Cortex — institutional memory for the agentic era, built by the Museum of Crypto Art",
  ogDescription:
    "Institutional memory for the agentic era. Learn how Cortex closes the gap between what AI knows and what your organization knows.",
  keywords: [
    "about Cortex",
    "Museum of Crypto Art",
    "MOCA",
    "AI agent memory company",
    "institutional memory",
  ],
});

export default function AboutPage() {
  return <AboutContent />;
}
