import { Bot, Building2, Headphones, Users, BookOpen, Scale } from "lucide-react";

export interface UseCase {
  id: string;
  icon: typeof Bot;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  example: {
    query: string;
    response: string;
  };
}

export const useCases: UseCase[] = [
  {
    id: "agent-memory",
    icon: Bot,
    title: "Agent Long-Term Memory",
    subtitle: "AI assistants that remember everything",
    description:
      "Give your AI agents persistent memory that survives sessions. Cortex stores context, learns from interactions, and retrieves relevant information automatically. Build agents that truly understand your domain.",
    benefits: [
      "Persistent context across sessions",
      "Automatic memory consolidation",
      "Semantic recall of past interactions",
      "Integration with any LLM framework",
      "OpenClaw-compatible architecture",
    ],
    example: {
      query: "What did the customer mention about their budget last week?",
      response:
        "Based on the conversation from March 15th, the customer mentioned a budget range of $50-75K for the implementation phase, with potential for expansion to $150K in Q3 if the pilot succeeds.",
    },
  },
  {
    id: "internal-kb",
    icon: Building2,
    title: "Internal Knowledge Base",
    subtitle: "Company wikis that actually work",
    description:
      "Transform scattered documents, SOPs, and tribal knowledge into a searchable, queryable knowledge graph. Employees find answers instantly instead of hunting through folders.",
    benefits: [
      "Centralized document repository",
      "Automatic relationship discovery",
      "Natural language search",
      "Version history and updates",
      "Team-specific collections",
    ],
    example: {
      query: "What's our policy on remote work for international employees?",
      response:
        "According to the HR Policy Manual (updated Jan 2024), international remote work requires: 1) Manager approval, 2) Tax compliance review, 3) Maximum 90 days per calendar year. Exceptions require VP-level approval.",
    },
  },
  {
    id: "customer-support",
    icon: Headphones,
    title: "Customer Support",
    subtitle: "AI-powered help that scales",
    description:
      "Build support chatbots that answer accurately by grounding responses in your actual documentation. Reduce ticket volume while improving customer satisfaction.",
    benefits: [
      "Accurate, cited responses",
      "24/7 instant answers",
      "Seamless human handoff",
      "Continuous learning from tickets",
      "Multi-language support",
    ],
    example: {
      query: "How do I reset my API key?",
      response:
        "To reset your API key: 1) Go to Settings > API Keys, 2) Click 'Revoke' on the current key, 3) Click 'Generate New Key', 4) Copy and store the new key securely. Note: The old key stops working immediately. [Source: API Documentation, Section 4.2]",
    },
  },
  {
    id: "sales-enablement",
    icon: Users,
    title: "Sales Enablement",
    subtitle: "Product knowledge at their fingertips",
    description:
      "Arm your sales team with instant access to product specs, competitive intel, pricing, and case studies. Win more deals by always having the right information.",
    benefits: [
      "Instant product spec lookup",
      "Competitive battlecards",
      "Case study retrieval",
      "Pricing and discount policies",
      "Objection handling guides",
    ],
    example: {
      query: "What's our advantage over Competitor X for enterprise deals?",
      response:
        "Key differentiators vs Competitor X: 1) 40% faster deployment (avg 6 weeks vs 10), 2) Native SSO/SAML (they charge extra), 3) Unlimited API calls on Enterprise (they cap at 1M/mo), 4) On-premise option (they're cloud-only). Reference case: Acme Corp chose us for these exact reasons.",
    },
  },
  {
    id: "research",
    icon: BookOpen,
    title: "Research & Analysis",
    subtitle: "Make sense of large document sets",
    description:
      "Upload research papers, reports, or case files and query across them all. Discover connections, summarize findings, and accelerate insight generation.",
    benefits: [
      "Cross-document analysis",
      "Entity relationship mapping",
      "Trend identification",
      "Citation tracking",
      "Collaborative annotations",
    ],
    example: {
      query: "What studies mention the correlation between X and Y?",
      response:
        "Found 7 papers discussing X-Y correlation: Smith et al. (2023) found r=0.72, Jones (2022) reported moderate correlation with p<0.05, while Chen (2024) suggests the relationship is mediated by factor Z. [Full citations available]",
    },
  },
  {
    id: "legal-compliance",
    icon: Scale,
    title: "Legal & Compliance",
    subtitle: "Navigate complex regulations",
    description:
      "Index contracts, policies, and regulatory documents. Query across thousands of pages to find relevant clauses, track obligations, and ensure compliance.",
    benefits: [
      "Contract clause search",
      "Regulatory mapping",
      "Obligation tracking",
      "Audit trail generation",
      "Change impact analysis",
    ],
    example: {
      query: "Which contracts have auto-renewal clauses expiring in Q2?",
      response:
        "3 contracts have auto-renewal clauses with Q2 deadlines: 1) Vendor A - renews Apr 15, 30-day notice required, 2) Service B - renews May 1, 60-day notice, 3) Partner C - renews Jun 30, 90-day notice. Action needed by: Mar 16, Mar 2, Apr 1 respectively.",
    },
  },
];
