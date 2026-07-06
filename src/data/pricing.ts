export interface PricingTier {
  name: string;
  price: string;
  /** Numeric monthly price in USD. Omitted for Free ($0) and custom/Enterprise tiers. */
  monthlyPrice?: number;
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

/** Fractional discount applied when a plan is paid one year in advance. */
export const ANNUAL_DISCOUNT = 0.1;

export const pricingTiers: PricingTier[] = [
  {
    name: "Free",
    price: "$0",
    priceNote: "for 7 days",
    badge: "7-day trial",
    description: "A 7-day trial to explore the intelligence ecosystem. Upgrade to Individual to keep your instance running.",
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
    cta: "Start 7-Day Trial",
  },
  {
    name: "Individual",
    price: "$29",
    monthlyPrice: 29,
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
      files: "100",
      entities: "10K",
      queries: "10K",
      collections: "10",
    },
    cta: "Register Now",
  },
  {
    name: "Enthusiast",
    price: "$99",
    monthlyPrice: 99,
    priceNote: "/month",
    description: "For power users who need more storage, premium apps, and priority support.",
    features: [
      "Everything in Individual",
      "Free + select premium apps",
      "Priority support",
      "Usage analytics",
    ],
    limits: {
      files: "3,000",
      entities: "50K",
      queries: "100K",
      collections: "100",
    },
    cta: "Register Now",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Business",
    price: "$349",
    monthlyPrice: 349,
    priceNote: "/month",
    description: "For production workloads that demand performance, scale, and the full app library.",
    features: [
      "Everything in Enthusiast",
      "All premium apps included",
      "Advanced security",
      "Dedicated support",
    ],
    limits: {
      files: "15,000",
      entities: "250K",
      queries: "500K",
      collections: "1,000",
    },
    cta: "Register Now",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations with custom requirements, bespoke app development, and dedicated infrastructure.",
    features: [
      "Everything in Business",
      "Custom app development",
      "SLA guarantee",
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
    question: "Do you offer annual billing?",
    answer:
      "Yes. Pay for a full year in advance and save 10% on any paid plan compared to monthly billing. The discount applies automatically at checkout when you choose annual billing.",
  },
  {
    question: "Can I upgrade or downgrade anytime?",
    answer:
      "Yes. You can change plans at any time. Upgrades take effect immediately with prorated billing. Downgrades take effect at the start of your next billing cycle.",
  },
  {
    question: "What happens if I exceed my limits?",
    answer:
      "We'll notify you as you approach your limits. If you hit your monthly query limit, new queries pause until the limit resets at the start of the next month or you upgrade. Reaching your file limit requires an upgrade to add more. We never delete your data.",
  },
  {
    question: "Do you offer discounts for startups or nonprofits?",
    answer:
      "Yes. We offer 50% off for the first year for qualifying startups and nonprofits. Contact us with details about your organization to apply.",
  },
  {
    question: "Is there a free tier?",
    answer:
      "We offer a 7-day free trial that includes 20 files, 500 entities, 1K queries, and 1 collection—perfect for exploring Cortex. After 7 days, upgrade to the Individual tier to keep your instance running. No credit card required to get started.",
  },
];
