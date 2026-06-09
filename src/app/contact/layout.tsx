import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact - Cortex",
  description:
    "Get in touch with the Cortex team. Questions about pricing, enterprise plans, partnerships, or the product — we want to hear from you.",
  openGraph: {
    images: ["/social-prev.jpg"],
    title: "Contact - Cortex",
    description: "Reach the Cortex team for sales, support, or partnerships.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
