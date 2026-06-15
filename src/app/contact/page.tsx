import type { Metadata } from "next";
import { ContactContent } from "./contact-content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact - Cortex",
  description:
    "Get in touch with the Cortex team. Reach out for enterprise sales, product support, or partnership opportunities.",
  path: "/contact",
  image: "/Background_06.jpg",
  imageAlt:
    "Contact Cortex — reach the team for enterprise sales, product support, or partnerships",
  keywords: [
    "contact Cortex",
    "Cortex sales",
    "Cortex support",
    "enterprise AI memory",
    "partnerships",
  ],
});

export default function ContactPage() {
  return <ContactContent />;
}
