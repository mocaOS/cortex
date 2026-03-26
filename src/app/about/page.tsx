import type { Metadata } from "next";
import { AboutContent } from "./about-content";

export const metadata: Metadata = {
  title: "About - Cortex",
  description:
    "Cortex gives every AI agent in your organization a living, traversable knowledge graph. Learn about our mission, values, and the MOCA ecosystem behind it.",
  openGraph: {
    title: "About - Cortex",
    description:
      "Institutional memory for the agentic era. Learn how Cortex closes the gap between what AI knows and what your organization knows.",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
