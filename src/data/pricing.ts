export interface PricingTier {
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  features: string[];
  limits: {
    files: string;
    entities: string;
    queries: string;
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
    description: "For individuals exploring the intelligence ecosystem with limited usage.",
    features: [
      "GraphRAG entity extraction",
      "Ask AI with citations",
      "API access",
      "Free apps included",
      "Community support",
    ],
    limits: {
      files: "20",
      entities: "500",
      queries: "1K",
      collections: "1",
    },
    cta: "Get Started Free",
  },
  {
    name: "Individual",
    price: "$19",
    priceNote: "/month",
    description: "For individuals building AI agents and knowledge systems.",
    features: [
      "GraphRAG entity extraction",
      "Ask AI with citations",
      "API access",
      "Free apps included",
      "Email support",
    ],
    limits: {
      files: "500",
      entities: "10K",
      queries: "10K",
      collections: "10",
    },
    cta: "Join Waitlist",
  },
  {
    name: "Enthusiast",
    price: "$79",
    priceNote: "/month",
    description: "For power users who need more storage, premium apps, and priority support.",
    features: [
      "Everything in Individual",
      "Free + select premium apps",
      "Priority support",
      "Usage analytics",
      "Turbo Mode",
    ],
    limits: {
      files: "3,000",
      entities: "100K",
      queries: "100K",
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
    description: "For production workloads that demand performance, scale, and the full app library.",
    features: [
      "Everything in Enthusiast",
      "All premium apps included",
      "Turbo Mode",
      "Advanced security",
      "Dedicated support",
    ],
    limits: {
      files: "25,000",
      entities: "1M",
      queries: "Unlimited",
      collections: "Unlimited",
    },
    cta: "Join Waitlist",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with custom requirements, bespoke app development, and dedicated infrastructure.",
    features: [
      "Everything in Business",
      "Custom app development",
      "SLA guarantee",
      "SSO/SAML",
      "Dedicated infrastructure",
      "On-premise option",
    ],
    limits: {
      files: "Custom",
      entities: "Custom",
      queries: "Custom",
      collections: "Unlimited",
    },
    cta: "Contact Sales",
  },
];

export const pricingFaqs = [
  {
    question: "What are Queries?",
    answer:
      "Queries represent API calls to search, ask questions, or retrieve information from your knowledge base. Each search request, RAG question, or API call counts as one query. Higher tiers provide more queries per month.",
  },
  {
    question: "How are Files counted?",
    answer:
      "Files represent the number of documents you can upload to your knowledge base. Each uploaded document (PDF, Word doc, markdown, text file) counts as one file regardless of its size.",
  },
  {
    question: "What are Entities?",
    answer:
      "Entities are the people, places, organizations, concepts, and other key items extracted from your documents by GraphRAG. Each unique entity discovered across your knowledge base counts toward your entity limit. Higher tiers support larger, more connected knowledge graphs.",
  },
  {
    question: "Can I upgrade or downgrade anytime?",
    answer:
      "Yes. You can change plans at any time. Upgrades take effect immediately with prorated billing. Downgrades take effect at the start of your next billing cycle.",
  },
  {
    question: "What happens if I exceed my limits?",
    answer:
      "We'll notify you as you approach limits. If you exceed your query limit, additional queries are billed at overage rates. File limit overages require an upgrade. We never delete your data.",
  },
  {
    question: "Do you offer discounts for startups or nonprofits?",
    answer:
      "Yes. We offer 50% off for the first year for qualifying startups and nonprofits. Contact us with details about your organization to apply.",
  },
  {
    question: "Is there a free tier?",
    answer:
      "Yes! Our Free tier includes 20 files, 500 entities, 1K queries, and 1 collection—perfect for exploring and personal projects. No credit card required to get started.",
  },
];
