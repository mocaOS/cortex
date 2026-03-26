import {
  Bot,
  Building2,
  Headphones,
  Users,
  BookOpen,
  Scale,
  Wrench,
  Network,
  Plug,
} from "lucide-react";

export interface UseCase {
  id: string;
  icon: typeof Bot;
  title: string;
  subtitle: string;
  scenarioHook: string;
  description: string;
  benefits: string[];
  example: {
    query: string;
    response: string;
  };
}

export const builderUseCases: UseCase[] = [
  {
    id: "agent-memory",
    icon: Bot,
    title: "Agent Memory & Persistence",
    subtitle:
      "Persistent memory that survives sessions, migrations, and model upgrades",
    scenarioHook:
      "Your customer success bot forgets everything between sessions. Every conversation starts cold. The customer repeats themselves. The agent apologizes and re-onboards.",
    description:
      "Give your AI agents persistent memory that survives sessions, learns from every interaction, and retrieves context automatically. Whether you're building chatbots, copilots, or autonomous agents, Cortex provides the memory infrastructure so you can focus on your product. Your knowledge graph persists independent of whichever framework you're running today.",
    benefits: [
      "Persistent context across all sessions",
      "Per-user memory isolation for multi-tenant apps",
      "Memory survives framework migrations — LangChain today, CrewAI tomorrow, same graph",
      "MCP server compatible for Claude and other assistants",
      "Automatic memory consolidation and deduplication",
    ],
    example: {
      query:
        "What did Sarah from Acme Corp mention about their Q2 budget?",
      response:
        "In your March 15th call, Sarah mentioned a Q2 budget of $50–75K for Phase 1, with potential expansion to $150K if the pilot succeeds. She noted approval requires VP sign-off above $100K. [Source: Call transcript, March 15, 2026]",
    },
  },
  {
    id: "multi-agent-orchestration",
    icon: Network,
    title: "Multi-Agent Orchestration",
    subtitle:
      "A shared knowledge layer every agent in your system can read and write",
    scenarioHook:
      "Your pipeline has 5 agents. Agent 2 doesn't know what Agent 1 found. Agent 4 re-runs research Agent 3 already completed. Each one starts from a blank slate.",
    description:
      "When multiple agents share a Cortex knowledge graph, every agent in your pipeline can read and write to the same structured memory. Run-level attribution means you always know which agent contributed which fact. Agents check the graph before re-running expensive work — eliminating duplicate retrieval and wasted compute.",
    benefits: [
      "Shared knowledge graph across all agents in a workflow",
      "Collections for per-agent namespacing",
      "Agents can read, write, and traverse each other's knowledge",
      "Run-level attribution — know which agent wrote which fact",
      "No duplicate retrieval — agents check the graph before re-running expensive work",
    ],
    example: {
      query:
        "What did the research agent find on competitor pricing last week?",
      response:
        "Research agent (run: March 20) identified 3 pricing changes: Competitor A raised enterprise tier 15% (effective April 1), Competitor B added usage-based tier at $0.02/call, Competitor C discontinued free tier. Full findings in collection: competitive-intel-q1. [Source: Research run 2026-03-20]",
    },
  },
  {
    id: "framework-agnostic",
    icon: Plug,
    title: "Framework-Agnostic Integration",
    subtitle:
      "Build your knowledge infrastructure once. Plug it into whatever comes next.",
    scenarioHook:
      "A better agent framework just dropped. Your entire RAG pipeline, your memory layer, your entity graph — all of it needs rebuilding before you can switch.",
    description:
      "Cortex exposes 60+ REST API endpoints with full OpenAPI docs. Your knowledge graph persists independent of your execution layer — switch frameworks in an afternoon, not a sprint. Collections give you per-agent, per-customer, or per-project namespacing out of the box.",
    benefits: [
      "60+ REST API endpoints with full OpenAPI docs",
      "Works with LangChain, CrewAI, AutoGen, or your own stack",
      "Your knowledge graph persists independent of your execution layer",
      "Switch frameworks in an afternoon — not a sprint",
      "Collections as namespaces: per-agent, per-customer, per-project",
    ],
    example: {
      query: "Connect our Cortex collection to the new framework",
      response:
        "One REST call — base URL, collection ID, API key. Done. Your entire knowledge graph is immediately available in the new framework with zero data migration.",
    },
  },
];

export const teamUseCases: UseCase[] = [
  {
    id: "engineering",
    icon: Wrench,
    title: "Engineering",
    subtitle:
      "On-call agents that know your stack like your best engineers",
    scenarioHook:
      "3am. Payments service throwing 503s. You're searching four Confluence spaces, a GitHub wiki, and last year's Slack threads while the clock ticks.",
    description:
      "Your runbooks, architecture decision records, and postmortem reports exist — but they're scattered across Confluence, GitHub wikis, and Notion docs that engineers only check after three hours of debugging. When your engineering knowledge lives in Cortex, on-call agents know your stack. New engineers ramp in days because the institutional knowledge of your senior team is queryable on day one.",
    benefits: [
      "On-call agents with your specific runbooks and failure history",
      "Architecture decision records connected to implementation details",
      "Postmortem knowledge accessible in seconds, not searches",
      "New engineers ramp in days — senior team's institutional knowledge is queryable on day one",
      "Works with any agent framework",
    ],
    example: {
      query:
        "The payments service is throwing 503s — what happened last time?",
      response:
        "The payments service had cascading 503s on Jan 12. Root cause was the connection pool exhaustion in the auth middleware (see postmortem PR-2847). Resolution: increase pool size from 25 to 100, add circuit breaker on the auth-service dependency. Average resolution time was 45 minutes. The same auth middleware was flagged again in the Feb architecture review. [Source: Incident Postmortem #2847, Architecture Review Feb 2026]",
    },
  },
  {
    id: "sales-enablement",
    icon: Users,
    title: "Sales",
    subtitle:
      "Every rep operates from the same mental model as your top performer",
    scenarioHook:
      "Your top rep just left. The mental model she built over 300 calls — which objections kill deals, which stories land in fintech, which angles work against Competitor X — walked out the door with her.",
    description:
      "When your battlecards, call transcripts, case studies, and product specs are inside Cortex, your sales agents operate from the same mental model as your top performers. They surface the right competitive response, the right reference customer, the right technical detail — grounded in your actual documentation, not a hallucinated approximation.",
    benefits: [
      "Competitive battlecards always current and contextual",
      "Call transcript intelligence queryable by vertical and deal size",
      "Objection handling grounded in what actually works",
      "Case study retrieval matched to prospect industry",
      "Instant product spec lookup mid-call",
    ],
    example: {
      query:
        "What's our advantage over Competitor X for enterprise financial services deals?",
      response:
        "Key differentiators vs Competitor X: 1) 40% faster deployment (avg 6 weeks vs 10), 2) Native SSO/SAML included (they charge $50K extra), 3) Unlimited API calls on Enterprise (they cap at 1M/mo), 4) GraphRAG for multi-hop reasoning (they only have vector search). Reference: Acme Corp chose us for these exact reasons - see case study. [Source: Competitive Intel, Updated Feb 2026]",
    },
  },
  {
    id: "customer-support",
    icon: Headphones,
    title: "Customer Support",
    subtitle: "Answers from your source of truth, not plausible fiction",
    scenarioHook:
      "A customer asks how to reset their API key without losing data. Your support agent explains the old flow — confidently and completely wrong. You updated that feature in January.",
    description:
      "When your support docs, product changelogs, FAQs, and escalation playbooks live in Cortex, every support agent answers from your source of truth. Answers are cited back to specific documentation. When something is out of date, you update one document — and every agent immediately reflects the change.",
    benefits: [
      "Every answer cited to specific documentation",
      "Update one document — every agent reflects the change immediately",
      "24/7 support in any language, grounded in your actual product",
      "Escalation to human agents when confidence is low",
      "Continuous improvement as new tickets are added to the graph",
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
    subtitle:
      "Traverse obligations across thousands of pages — don't just search for keywords",
    scenarioHook:
      "Audit is in two weeks. You have 400 vendor contracts. Someone needs to find every auto-renewal clause triggering in Q2, cross-check notice period requirements, and flag the ones already past the deadline.",
    description:
      "When your contracts, regulatory filings, policies, and compliance frameworks are inside Cortex, your legal agents don't just search for keywords — they traverse the relationships between obligations. Community detection automatically surfaces clusters of related requirements. Every response cites the source, so your legal team can verify before acting.",
    benefits: [
      "Cross-document obligation traversal — not keyword search",
      "Community detection surfaces related regulatory requirements automatically",
      "Contract clause search across your full repository",
      "Citation tracking and audit trail for every answer",
      "Due diligence in hours, not weeks",
    ],
    example: {
      query:
        "Which vendor contracts have auto-renewal clauses expiring in Q2?",
      response:
        "Found 3 contracts with Q2 auto-renewal deadlines: 1) Vendor A - renews Apr 15, 30-day notice required (action by Mar 16), 2) Service B - renews May 1, 60-day notice (action by Mar 2), 3) Partner C - renews Jun 30, 90-day notice (action by Apr 1). Total exposure: $1.2M ARR. [Source: Contract Repository, Clause Analysis]",
    },
  },
  {
    id: "research-product",
    icon: BookOpen,
    title: "Product & Research",
    subtitle: "Build on accumulated learning — not from scratch every 18 months",
    scenarioHook:
      "You're about to run a freemium experiment. Three engineers in the room. Nobody remembers you tried this in Q2 2025, what failed, and why the PM recommended waiting until Q1 2026 with a different trigger.",
    description:
      "When your user research, experiment results, roadmap history, and competitive analysis live in Cortex, your product agents build on accumulated learning instead of starting over. The graph connects user pain points to feature decisions to outcome data — so your team can ask \"what did we learn the last time we tried this?\" and get a cited answer.",
    benefits: [
      "Past experiment results connected to feature outcomes",
      "User research queryable across quarters and cohorts",
      "Roadmap decisions linked to the reasoning behind them",
      "Competitive analysis kept current and accessible",
      "The graph connects pain points to decisions to outcome data",
    ],
    example: {
      query:
        "What did we learn the last time we tried a freemium conversion flow?",
      response:
        "Freemium experiment (Q2 2025): Tested 3 conversion triggers. Results: 1) Usage-based prompt at 80% limit converted 18% (best), 2) Feature gate on export converted 12%, 3) Time-limited trial converted 7% (worst). Key learning: users who hit natural limits convert better than artificial restrictions. PM recommendation was to revisit in Q1 with refined usage triggers. [Source: Experiment Log Q2-2025, Product Review Notes]",
    },
  },
];
