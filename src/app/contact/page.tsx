import type { Metadata } from "next";
import { ContactContent } from "./contact-content";

export const metadata: Metadata = {
  title: "Contact - Cortex",
  description:
    "Get in touch with the Cortex team. Reach out for enterprise sales, product support, or partnership opportunities.",
  openGraph: {
    images: ["/social-prev.jpg"],
    title: "Contact - Cortex",
    description:
      "Get in touch with the Cortex team. Reach out for enterprise sales, product support, or partnership opportunities.",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
