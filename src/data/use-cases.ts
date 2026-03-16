import { Bot, Building2, Headphones, Users, BookOpen, Scale, Sparkles } from "lucide-react";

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
    title: "AI Agent Memory",
    subtitle: "Build AI that never forgets",
    description:
      "Give your AI agents persistent memory that survives sessions, learns from every interaction, and retrieves context automatically. Whether you're building chatbots, copilots, or autonomous agents, Cortex provides the memory infrastructure so you can focus on your product.",
    benefits: [
      "Persistent context across all sessions",
      "Automatic memory consolidation and retrieval",
      "Works with LangChain, CrewAI, and any framework",
      "Per-user memory isolation for multi-tenant apps",
      "MCP server compatible for Claude and other assistants",
    ],
    example: {
      query: "What did Sarah from Acme Corp mention about their budget?",
      response:
        "In your March 15th call, Sarah mentioned a Q2 budget of $50-75K for Phase 1, with potential expansion to $150K if the pilot succeeds. She noted that approval requires VP sign-off above $100K. [Source: Call transcript, March 15, 2026]",
    },
  },
  {
    id: "knowledge-base",
    icon: Building2,
    title: "Internal Knowledge Base",
    subtitle: "Turn scattered docs into instant answers",
    description:
      "Transform scattered documents, SOPs, wikis, and tribal knowledge into a searchable, AI-powered knowledge graph. Employees find answers in seconds instead of hunting through folders or waiting for email replies.",
    benefits: [
      "Centralized repository for all company knowledge",
      "Natural language search that understands intent",
      "Automatic relationship discovery between concepts",
      "Team-specific collections with access control",
      "50% faster new hire onboarding",
    ],
    example: {
      query: "What's our policy on remote work for international employees?",
      response:
        "Per HR Policy Manual (Jan 2024 update): International remote work requires 1) Manager approval, 2) Legal/tax compliance review, 3) Maximum 90 days per calendar year. Exceptions require VP-level approval. Contact: compliance@company.com [Source: HR Policy Manual v3.2]",
    },
  },
  {
    id: "customer-support",
    icon: Headphones,
    title: "Customer Support",
    subtitle: "Scale support without headcount",
    description:
      "Build support chatbots that answer accurately by grounding responses in your actual documentation, knowledge base, and past tickets. Reduce ticket volume while improving customer satisfaction with 24/7 instant answers.",
    benefits: [
      "40%+ ticket deflection rate",
      "Accurate, cited responses from your docs",
      "24/7 instant answers in any language",
      "Seamless handoff to human agents when needed",
      "Continuous learning from resolved tickets",
      "Pre-built apps for Slack, Notion, and more",
    ],
    example: {
      query: "How do I reset my API key without losing my data?",
      response:
        "To reset your API key safely: 1) Go to Settings > API Keys, 2) Click 'Rotate' (not 'Revoke') on the current key, 3) You'll receive both old and new keys with a 24-hour overlap period, 4) Update your integrations, then confirm the rotation. Your data remains untouched. [Source: API Documentation, Section 4.2]",
    },
  },
  {
    id: "sales-enablement",
    icon: Users,
    title: "Sales Enablement",
    subtitle: "Your reps' unfair advantage",
    description:
      "Arm your sales team with instant access to product specs, competitive intelligence, pricing, case studies, and objection handling guides. Win more deals by always having the right information at the right moment.",
    benefits: [
      "Instant product spec lookup mid-call",
      "Competitive battlecards always current",
      "Case study retrieval by industry/use case",
      "Pricing and discount policy search",
      "Deal intelligence from conversation history",
      "CRM and communication apps for seamless integration",
    ],
    example: {
      query: "What's our advantage over Competitor X for enterprise deals?",
      response:
        "Key differentiators vs Competitor X: 1) 40% faster deployment (avg 6 weeks vs 10), 2) Native SSO/SAML included (they charge $50K extra), 3) Unlimited API calls on Enterprise (they cap at 1M/mo), 4) GraphRAG for multi-hop reasoning (they only have vector search). Reference: Acme Corp chose us for these exact reasons - see case study. [Source: Competitive Intel, Updated Feb 2026]",
    },
  },
  {
    id: "research-compliance",
    icon: Scale,
    title: "Research & Compliance",
    subtitle: "Navigate thousands of pages in seconds",
    description:
      "Index research papers, contracts, regulations, and case files. Query across massive document sets to find relevant clauses, track obligations, discover patterns, and ensure compliance. The knowledge graph reveals connections humans would miss.",
    benefits: [
      "Cross-document pattern discovery",
      "Contract clause search across 1000s of docs",
      "Regulatory obligation tracking and alerts",
      "Citation tracking and audit trails",
      "Due diligence in hours, not weeks",
      "Web crawler and PDF ingestion apps for rapid onboarding",
    ],
    example: {
      query: "Which vendor contracts have auto-renewal clauses expiring in Q2?",
      response:
        "Found 3 contracts with Q2 auto-renewal deadlines: 1) Vendor A - renews Apr 15, 30-day notice required (action by Mar 16), 2) Service B - renews May 1, 60-day notice (action by Mar 2), 3) Partner C - renews Jun 30, 90-day notice (action by Apr 1). Total exposure: $1.2M ARR. [Source: Contract Repository, Clause Analysis]",
    },
  },
  {
    id: "multi-agent",
    icon: BookOpen,
    title: "Multi-Agent Orchestration",
    subtitle: "Shared memory for your agent swarm",
    description:
      "When your AI system involves multiple specialized agents working together, they need shared context. Cortex provides the central memory layer where your research agent, writing agent, and review agent can all read and write knowledge without stepping on each other.",
    benefits: [
      "Shared context between specialized agents",
      "Collection-based isolation for multi-tenant",
      "Real-time knowledge updates across agents",
      "Graph traversal for relationship discovery",
      "Works with CrewAI, AutoGen, LangGraph",
    ],
    example: {
      query: "What has the research agent learned about the client's industry?",
      response:
        "Research Agent (last updated 2 hours ago): Identified 3 key trends in client's industry: 1) 73% of competitors have adopted AI assistants, 2) Average deal cycle shortened from 45 to 28 days with AI, 3) Main pain point is data fragmentation across 12+ tools. Recommended positioning: unified knowledge layer. [Source: Research Collection, Industry Analysis Thread]",
    },
  },
  {
    id: "virtual-curators",
    icon: Sparkles,
    title: "Virtual Curators & Creative AI",
    subtitle: "AI personas with depth and personality",
    description:
      "Create AI agents with rich, consistent personalities backed by extensive knowledge bases. Perfect for virtual docents, brand ambassadors, creative collaborators, or any use case where your AI needs a distinct voice and deep domain expertise.",
    benefits: [
      "Rich personality data integration",
      "Consistent voice across all interactions",
      "Deep domain expertise from curated knowledge",
      "Multi-channel deployment (chat, voice, 3D)",
      "ElizaOS and custom framework support",
    ],
    example: {
      query: "Tell me about this artwork and why it matters to crypto art history.",
      response:
        "This piece by XCOPY represents a pivotal moment in crypto art - created in 2018, before most understood what NFTs could become. Notice the glitch aesthetic and themes of digital anxiety. It sold for 0.5 ETH originally, then resold for 1,000 ETH in 2021, capturing the arc of the entire movement. XCOPY's work bridges traditional art critique with native internet culture. [Source: MOCA Collection Database, Art History Graph]",
    },
  },
];
