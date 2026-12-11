import type { Metadata } from "next";
import { ContactContent } from "./contact-content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact - Cortex",
  description:
    "Get in touch with the Cortex team. Reach out for enterprise support, custom connectors, product questions, or partnership opportunities.",
  path: "/contact",
  image: "/Background_06.jpg",
  imageAlt:
    "Contact Cortex — reach the team for enterprise support, product questions, or partnerships",
  keywords: [
    "contact Cortex",
    "Cortex support",
    "open source agent memory",
    "custom connectors",
    "partnerships",
  ],
});

export default function ContactPage() {
  return <ContactContent />;
}
