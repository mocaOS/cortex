export interface PricingTier {
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  features: string[];
  limits: {
    storage: string;
    bandwidth: string;
    collections: string;
  };
  cta: string;
  highlighted?: boolean;
  badge?: string;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    priceNote: "/forever",
    description: "For individuals exploring knowledge graphs with limited usage.",
    features: [
      "GraphRAG entity extraction",
      "Hybrid search",
      "RAG Q&A with citations",
      "API access",
      "Community support",
    ],
    limits: {
      storage: "1 GB",
      bandwidth: "1x",
      collections: "1",
    },
    cta: "Get Started Free",
  },
  {
    name: "Individual",
    price: "$19",
    priceNote: "/month",
    description: "For individuals building AI agents and knowledge systems with generous limits.",
    features: [
      "GraphRAG entity extraction",
      "Hybrid search",
      "RAG Q&A with citations",
      "API access",
      "Email support",
    ],
    limits: {
      storage: "128 GB",
      bandwidth: "4x",
      collections: "10",
    },
    cta: "Join Waitlist",
  },
  {
    name: "Team",
    price: "$79",
    priceNote: "/month",
    description: "For growing teams that need shared knowledge bases and collaboration.",
    features: [
      "Everything in Starter",
      "Team collaboration",
      "Multiple collections",
      "Priority support",
      "Usage analytics",
    ],
    limits: {
      storage: "256 GB",
      bandwidth: "8x",
      collections: "100",
    },
    cta: "Join Waitlist",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Business",
    price: "$249",
    priceNote: "/month",
    description: "For production workloads that demand performance and scale.",
    features: [
      "Everything in Team",
      "Unlimited collections",
      "Turbo Mode (GPU)",
      "Advanced security",
      "Dedicated support",
    ],
    limits: {
      storage: "1 TB",
      bandwidth: "32x",
      collections: "Unlimited",
    },
    cta: "Join Waitlist",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with custom requirements, compliance needs, or high volume.",
    features: [
      "Everything in Business",
      "Custom integrations",
      "SLA guarantee",
      "SSO/SAML",
      "Dedicated infrastructure",
      "On-premise option",
    ],
    limits: {
      storage: "Custom",
      bandwidth: "Custom",
      collections: "Unlimited",
    },
    cta: "Contact Sales",
  },
];

export const pricingFaqs = [
  {
    question: "What is Bandwidth?",
    answer:
      "Query Bandwidth represents your throughput capacity for API calls. Higher bandwidth (2x, 10x, 50x) means faster processing and more concurrent requests. The base 1x tier is suitable for development and light usage.",
  },
  {
    question: "How is storage calculated?",
    answer:
      "Storage includes your uploaded documents, extracted text, embeddings, and knowledge graph data. We optimize storage automatically, so you typically get 5-10x more document pages than raw storage would suggest.",
  },
  {
    question: "Can I upgrade or downgrade anytime?",
    answer:
      "Yes. You can change plans at any time. Upgrades take effect immediately with prorated billing. Downgrades take effect at the start of your next billing cycle.",
  },
  {
    question: "What happens if I exceed my limits?",
    answer:
      "We'll notify you as you approach limits. If you exceed your query limit, additional queries are billed at overage rates. Storage overages require an upgrade. We never delete your data.",
  },
  {
    question: "Do you offer discounts for startups or nonprofits?",
    answer:
      "Yes. We offer 50% off for the first year for qualifying startups and nonprofits. Contact us with details about your organization to apply.",
  },
  {
    question: "Is there a free tier?",
    answer:
      "Yes! Our Free tier includes 500 MB of storage, 1K queries per month, and 1 collection—perfect for exploring and personal projects. No credit card required to get started.",
  },
];
