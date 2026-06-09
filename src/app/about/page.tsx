import type { Metadata } from "next";
import { AboutContent } from "./about-content";

export const metadata: Metadata = {
  title: "About - Cortex",
  description:
    "Cortex is the memory layer for AI agents — a living, traversable knowledge graph of what your organization knows. Learn about our mission, values, and the MOCA ecosystem behind it.",
  openGraph: {
    images: ["/social-prev.jpg"],
    title: "About - Cortex",
    description:
      "Institutional memory for the agentic era. Learn how Cortex closes the gap between what AI knows and what your organization knows.",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
