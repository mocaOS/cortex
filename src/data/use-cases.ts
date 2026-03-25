import { Bot, Building2, Headphones, Users, BookOpen, Scale, Sparkles, Wrench, BarChart3 } from "lucide-react";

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
    id: "engineering",
    icon: Wrench,
    title: "Engineering",
    subtitle: "Your stack's institutional memory",
    description:
      "Your runbooks, architecture decision records, and postmortem reports exist — but they're scattered across Confluence, GitHub wikis, and Notion docs that engineers only check after three hours of debugging. When your engineering knowledge lives in Cortex, on-call agents know your stack. They know the services that cause cascading failures, the relationships between your microservices, and the exact resolution steps documented last quarter. New engineers ramp up faster because the institutional knowledge of your senior team is queryable on day one.",
    benefits: [
      "On-call agents that know your specific stack and failure modes",
      "Architecture decision records connected to implementation details",
      "Postmortem knowledge instantly accessible during incidents",
      "New engineer onboarding in days instead of months",
      "Works with LangChain, CrewAI, and any framework",
    ],
    example: {
      query: "The payments service is throwing 503s — what happened last time?",
      response:
        "The payments service had cascading 503s on Jan 12. Root cause was the connection pool exhaustion in the auth middleware (see postmortem PR-2847). Resolution: increase pool size from 25 to 100, add circuit breaker on the auth-service dependency. Average resolution time was 45 minutes. The same auth middleware was flagged again in the Feb architecture review. [Source: Incident Postmortem #2847, Architecture Review Feb 2026]",
    },
  },
  {
    id: "sales-enablement",
    icon: Users,
    title: "Sales",
    subtitle: "Every rep operates like your top performer",
    description:
      "Your best sales reps carry a mental model built from hundreds of calls — the objections that kill deals, the competitive angles that land, the customer stories that resonate for specific verticals. That model lives in their heads and disappears when they leave. When your battlecards, call transcripts, case studies, and product specs are inside Cortex, your sales agents operate from the same mental model as your top performers. They surface the right competitive response, the right reference customer, the right technical detail — grounded in your actual documentation, not a hallucinated approximation.",
    benefits: [
      "Competitive battlecards always current and contextual",
      "Instant product spec lookup mid-call",
      "Case study retrieval by industry and deal size",
      "Objection handling grounded in what actually works",
      "Deal intelligence from conversation history",
    ],
    example: {
      query: "What's our advantage over Competitor X for enterprise deals?",
      response:
        "Key differentiators vs Competitor X: 1) 40% faster deployment (avg 6 weeks vs 10), 2) Native SSO/SAML included (they charge $50K extra), 3) Unlimited API calls on Enterprise (they cap at 1M/mo), 4) GraphRAG for multi-hop reasoning (they only have vector search). Reference: Acme Corp chose us for these exact reasons - see case study. [Source: Competitive Intel, Updated Feb 2026]",
    },
  },
  {
    id: "customer-support",
    icon: Headphones,
    title: "Customer Support",
    subtitle: "Answers from your source of truth, not plausible fiction",
    description:
      "Support agents fail customers in one specific way: they confidently answer questions based on what sounds plausible, not what's actually true. The gap between \"what the model knows about software\" and \"what your product actually does\" is where trust breaks. When your support docs, product changelogs, FAQs, and escalation playbooks live in Cortex, every support agent answers from your source of truth. Answers are cited back to specific documentation. When something is out of date, you update one document — and every agent immediately reflects the change.",
    benefits: [
      "Answers cited back to specific documentation",
      "Update one document, every agent reflects the change",
      "24/7 instant answers in any language",
      "Seamless handoff to human agents when needed",
      "Continuous learning from resolved tickets",
    ],
    example: {
      query: "How do I reset my API key without losing my data?",
      response:
        "To reset your API key safely: 1) Go to Settings > API Keys, 2) Click 'Rotate' (not 'Revoke') on the current key, 3) You'll receive both old and new keys with a 24-hour overlap period, 4) Update your integrations, then confirm the rotation. Your data remains untouched. [Source: API Documentation, Section 4.2]",
    },
  },
  {
    id: "legal-compliance",
    icon: Scale,
    title: "Legal & Compliance",
    subtitle: "Traverse obligations, don't just search for keywords",
    description:
      "Compliance work is fundamentally a knowledge retrieval problem at scale. Thousands of pages of regulation, contract terms, and internal policy — and the cost of missing a connection between two obligations is measured in fines, not inconvenience. When your contracts, regulatory filings, policies, and compliance frameworks are inside Cortex, your legal agents don't just search for keywords — they traverse the relationships between obligations. Community detection automatically surfaces clusters of related requirements. Every response cites the source, so your legal team can verify before acting.",
    benefits: [
      "Cross-document obligation traversal via knowledge graph",
      "Community detection surfaces related regulatory clusters",
      "Contract clause search across thousands of documents",
      "Citation tracking and audit trails for every answer",
      "Due diligence in hours, not weeks",
    ],
    example: {
      query: "Which vendor contracts have auto-renewal clauses expiring in Q2?",
      response:
        "Found 3 contracts with Q2 auto-renewal deadlines: 1) Vendor A - renews Apr 15, 30-day notice required (action by Mar 16), 2) Service B - renews May 1, 60-day notice (action by Mar 2), 3) Partner C - renews Jun 30, 90-day notice (action by Apr 1). Total exposure: $1.2M ARR. [Source: Contract Repository, Clause Analysis]",
    },
  },
  {
    id: "marketing",
    icon: BarChart3,
    title: "Marketing",
    subtitle: "Write in your voice, not the internet's",
    description:
      "Marketing's hardest problem isn't creativity — it's consistency. Brand voice erodes when every piece of content is written from scratch against a generic model. Campaign history gets lost. Research about your customers sits in slide decks no one revisits. When your brand guidelines, campaign archives, audience research, and messaging frameworks live in Cortex, your marketing agents write in your voice. They know which messages have worked for which audiences. They build on prior campaigns instead of reinventing them. The knowledge graph discovers connections between research insights that no individual team member would have noticed.",
    benefits: [
      "Brand voice consistency across every piece of content",
      "Campaign history and performance data connected",
      "Audience research queryable by persona and vertical",
      "Cross-document insight discovery via graph relationships",
      "Messaging frameworks grounded in what actually resonated",
    ],
    example: {
      query: "What messaging resonated with enterprise personas last quarter?",
      response:
        "Q4 enterprise campaigns showed 3 winning themes: 1) 'Reduce vendor sprawl' — 34% higher CTR in email, especially financial services, 2) 'Compliance without compromise' — strongest in healthcare vertical, drove 12 SQLs, 3) 'Day-one productivity' — resonated in new logo campaigns but underperformed in expansion. Avoid: 'AI-powered' language tested poorly with CISO audience. [Source: Q4 Campaign Report, Audience Research Dec 2025]",
    },
  },
  {
    id: "research-product",
    icon: BookOpen,
    title: "Research & Product",
    subtitle: "Build on accumulated learning, not from scratch",
    description:
      "The average product team re-learns the same lessons every 18 months because there's no institutional memory of past experiments. User research from three quarters ago is siloed in a folder. A feature was killed for a reason no one remembers. When your user research, experiment results, roadmap history, and competitive analysis live in Cortex, your product agents build on accumulated learning instead of starting over. The graph connects user pain points to feature decisions to outcome data — so your team can ask \"what did we learn the last time we tried this?\" and get a cited answer.",
    benefits: [
      "Past experiment results connected to feature outcomes",
      "User research queryable across quarters and cohorts",
      "Competitive analysis kept current and accessible",
      "Roadmap decisions linked to the reasoning behind them",
      "Knowledge graph connects pain points to decisions to data",
    ],
    example: {
      query: "What did we learn the last time we tried a freemium conversion flow?",
      response:
        "Freemium experiment (Q2 2025): Tested 3 conversion triggers. Results: 1) Usage-based prompt at 80% limit converted 18% (best), 2) Feature gate on export converted 12%, 3) Time-limited trial converted 7% (worst). Key learning: users who hit natural limits convert better than artificial restrictions. PM recommendation was to revisit in Q1 with refined usage triggers. Feature was deprioritized due to infrastructure rewrite. [Source: Experiment Log Q2-2025, Product Review Notes]",
    },
  },
  {
    id: "agent-memory",
    icon: Bot,
    title: "AI Agent Memory",
    subtitle: "Build AI that never forgets",
    description:
      "Give your AI agents persistent memory that survives sessions, learns from every interaction, and retrieves context automatically. Whether you're building chatbots, copilots, or autonomous agents, Cortex provides the memory infrastructure so you can focus on your product. Your knowledge graph persists independent of whichever framework you're running today.",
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
