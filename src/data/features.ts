import {
  Network,
  Blocks,
  MessageSquare,
  Shield,
  Code,
  Coins,
  Puzzle,
  GitBranch,
  Brain,
} from "lucide-react";

export const features = [
  {
    icon: Network,
    title: "Knowledge Graph",
    description:
      "Automatically extract entities and relationships from your documents. Build a traversable knowledge graph your agents can reason over — no manual work required.",
    badge: null,
  },
  {
    icon: Brain,
    title: "Conversation Memory",
    description:
      "Every conversation gets a durable memory — curated summaries, facts, open questions, and cited sources that carry across sessions, so your agent compounds what it learns instead of starting cold.",
    badge: null,
  },
  {
    icon: GitBranch,
    title: "Living Sources",
    description:
      "Pull in web pages and entire Git repositories — code, docs, and wikis — and keep them in sync as they change. Connected repos are bidirectional: your agent can read them and open pull requests.",
    badge: null,
  },
  {
    icon: Puzzle,
    title: "Skills Hub",
    description:
      "Install skills built on the agentskills.io open standard to extend retrieval — and let your agent take real actions on external APIs. Plain-text SKILL.md files, configured in seconds.",
    badge: null,
  },
  {
    icon: Code,
    title: "API-First",
    description:
      "100+ REST endpoints, an official TypeScript SDK, and a native MCP server — one npx away. Connect any agent, any framework, any model.",
    badge: null,
  },
  {
    icon: MessageSquare,
    title: "Ask AI",
    description:
      "Natural-language Q&A with source citations, streaming responses, and multi-step deep research across your entire knowledge base — for humans and agents alike.",
    badge: null,
  },
];

export const detailedFeatures = [
  {
    id: "graphrag",
    icon: Network,
    title: "Knowledge Graph & GraphRAG",
    subtitle: "Your organization's memory, structured for agents",
    description:
      "Cortex extracts entities, relationships, and concepts from your documents automatically. The result is a living knowledge graph that agents can traverse to reason across your entire organization — not just retrieve similar text.",
    capabilities: [
      "Automatic entity extraction (people, orgs, concepts, locations)",
      "Relationship discovery between entities",
      "Semantic entity resolution (merge duplicates)",
      "Multi-hop graph traversal for deep context retrieval",
      "Community detection and summarization",
    ],
    metrics: [
      { label: "Entities/doc", value: "50+" },
      { label: "Relationship types", value: "14" },
      { label: "Graph hops", value: "2" },
    ],
  },
  {
    id: "memory",
    icon: Brain,
    title: "Conversation Memory",
    subtitle: "The memory that survives the context window",
    description:
      "Agents forget the moment the window closes. Cortex gives every conversation a durable memory — a curated context of rolling summaries, durable facts, open questions, and cited sources that carries from one session to the next, so your agent compounds what it learns instead of starting cold.",
    capabilities: [
      "Conversation memory that persists across sessions",
      "Context curator: rolling summaries, durable facts, open questions, and intent",
      "Stable source ledger — citations keep their identity across turns",
      "Memory fast-path answers follow-ups without re-running retrieval",
      "Backend stays stateless — memory travels with the client",
    ],
    metrics: [
      { label: "Context", value: "Curated" },
      { label: "Recall", value: "Cross-session" },
      { label: "Follow-ups", value: "Instant" },
    ],
  },
  {
    id: "sources",
    icon: GitBranch,
    title: "Living Sources",
    subtitle: "Connect the web and your repos as living knowledge",
    description:
      "Your knowledge lives in more than uploads. Cortex harvests web pages into clean markdown and ingests entire Git repositories — code, docs, and wikis — keeping them in sync as they change. Connected repos are bidirectional: the agent can read them and act back by opening pull requests for human review.",
    capabilities: [
      "Web Import — harvest any URL into clean markdown, ingested like a document",
      "Git Integration for GitHub, GitLab & Gitea (incl. self-hosted)",
      "Bidirectional: ingest code, docs & wikis — and open pull requests",
      "Incremental, versioning-aware sync keeps the graph current",
      "YouTube channels and more via the app ecosystem",
    ],
    metrics: [
      { label: "Git providers", value: "3" },
      { label: "Sync", value: "Incremental" },
      { label: "Web → Markdown", value: "Built-in" },
    ],
  },
  {
    id: "skills",
    icon: Puzzle,
    title: "Skills Hub",
    subtitle: "Extend retrieval — and take action — with the open standard",
    description:
      "Cortex implements the agentskills.io open standard. Skills are lightweight instruction files that teach the retrieval engine new domain capabilities — and with the built-in http_request tool, they let your agent take real actions on external APIs, like creating tickets or opening PRs. Install a skill and every agent querying your Cortex gains that capability instantly.",
    capabilities: [
      "agentskills.io open standard — supported by 30+ agent products",
      "Built-in http_request tool — skills act on external APIs, not just retrieve",
      "Setup Wizard configures a skill's tokens and URLs in seconds — no .env edits",
      "Author custom skills in minutes with SKILL.md files",
      "Auto-activated, version-controlled, auditable, and portable",
    ],
    metrics: [
      { label: "Compatible agents", value: "30+" },
      { label: "Skill format", value: "SKILL.md" },
      { label: "Install time", value: "<1 min" },
    ],
  },
  {
    id: "apps",
    icon: Blocks,
    title: "App Ecosystem",
    subtitle: "A marketplace that deepens your graph",
    description:
      "Browse a growing library of apps that plug into your knowledge graph. Source apps ingest knowledge from YouTube and more. Workflow apps unlock better interfaces and integrations. Every app you launch feeds the graph, and the graph gets smarter with every document.",
    capabilities: [
      "Source apps for YouTube and more",
      "Workflow apps for chat, dashboards, and integrations",
      "Premium apps for extra reach and capabilities — coming soon",
      "Request custom apps built for your team",
      "New apps added continuously",
    ],
    metrics: [
      { label: "Free apps", value: "Included" },
      { label: "Premium apps", value: "Coming soon" },
      { label: "Custom apps", value: "On request" },
    ],
  },
  {
    id: "api",
    icon: Code,
    title: "API-First Architecture",
    subtitle: "Connect any agent, any framework, any model",
    description:
      "100+ REST endpoints with full OpenAPI documentation, wrapped by an official TypeScript SDK that handles the hard parts for you — streaming, conversation memory, research depth. Integrate Cortex into any agent framework, build custom interfaces, or wire it into existing pipelines. When you switch stacks, the knowledge graph comes with you — full instance export and import included.",
    capabilities: [
      "Official TypeScript SDK (@mocaos/cortex-client): typed streaming, conversation threads with server-curated memory, one depth dial from quick chat to deep research",
      "MCP server for Claude Desktop, Claude Code, Cursor, Windsurf & VS Code — npx @mocaos/cortex-mcp",
      "100+ REST API endpoints with full OpenAPI/Swagger documentation",
      "Streaming responses (SSE) for chat and deep research",
      "Webhooks for finished work (documents processed, tasks completed) — no polling",
      "Background task tracking and per-key usage analytics",
      "Full instance export/import for portability",
    ],
    metrics: [
      { label: "Endpoints", value: "100+" },
      { label: "Key scopes", value: "4" },
      { label: "Rate limiting", value: "Yes" },
    ],
  },
  {
    id: "monetize",
    icon: Coins,
    title: "Pay-Per-Query Monetization",
    subtitle: "Your knowledge graph can earn — agents pay per query",
    description:
      "Turn curated knowledge into a product. Mint monetized public API keys and any AI agent on the internet can pay per query in stablecoins over the open x402 standard — no accounts, no invoicing, no key sales. Payment settles before the answer is served, and every transaction lands in your earnings dashboard with an on-chain receipt.",
    capabilities: [
      "Monetized public keys — read-only by construction, priced per query",
      "Open x402 payment standard — vendor-agnostic, works with any compliant facilitator",
      "Two-tier pricing: flat rate for search and quick asks, multiplier for deep research",
      "Settle-before-serve with on-chain receipts — no unpaid queries",
      "No SDK, no chain RPC, no private keys on your server; off by default",
    ],
    metrics: [
      { label: "Payment", value: "Stablecoins" },
      { label: "Standard", value: "x402" },
      { label: "Server keys", value: "None" },
    ],
  },
  {
    id: "security",
    icon: Shield,
    title: "Security & Isolation",
    subtitle: "Every customer on their own isolated instance, defended in depth",
    description:
      "Security isn't a plan tier — it's how Cortex is built. Every customer runs on an isolated instance with its own knowledge graph and data store, never a shared multi-tenant pool. Questions pass through layered prompt-injection defenses before they reach your data, ingested content is fenced and scanned, secrets are encrypted at rest, and API keys are hashed and scoped. Deploy agent memory infrastructure with confidence.",
    capabilities: [
      "Isolated instance per customer — your own knowledge graph and store, not a shared tenant pool",
      "Layered prompt-injection defense: pattern detection, a dedicated classifier model, and streaming output filtering",
      "Every question screened by a prompt-injection classifier before it reaches retrieval",
      "Untrusted document, web, and tool content is fenced so planted instructions can't hijack the agent",
      "Ingested documents scanned and flagged for hidden injection attempts",
      "API keys hashed and scoped to collections (read, manage, or monetized public); connector & skill secrets encrypted at rest",
      "Per-key rate limiting, usage analytics, and key expiry / rotation",
    ],
    metrics: [
      { label: "Customer instances", value: "Isolated" },
      { label: "Injection defense", value: "Layered" },
      { label: "Secrets at rest", value: "Encrypted" },
    ],
  },
  {
    id: "rag",
    icon: MessageSquare,
    title: "Ask AI",
    subtitle: "Natural language Q&A for humans and agents alike",
    description:
      "Ask questions about your knowledge base and get accurate, cited answers. Streaming responses, multi-step deep research, and conversation memory that persists across sessions — ready for both human users and agent pipelines.",
    capabilities: [
      "Natural language question answering",
      "Source citations with every answer",
      "Streaming responses for real-time UX",
      "Deep Research mode for multi-step reasoning — toggle on at any time",
      "Conversation memory across sessions (context curator)",
    ],
    metrics: [
      { label: "Citations", value: "Always" },
      { label: "Research mode", value: "Deep" },
      { label: "Streaming", value: "Yes" },
    ],
  },
];
