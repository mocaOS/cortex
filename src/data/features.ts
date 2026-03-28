import {
  Network,
  Search,
  Blocks,
  MessageSquare,
  Shield,
  FolderTree,
  Code,
  BarChart3,
  Puzzle,
} from "lucide-react";

export const features = [
  {
    icon: Network,
    title: "GraphRAG",
    description:
      "Automatically extract entities and relationships from your documents. Build a traversable knowledge graph your agents can reason over — no manual work required.",
    badge: null,
  },
  {
    icon: MessageSquare,
    title: "Ask AI",
    description:
      "Natural-language Q&A with source citations, streaming responses, and multi-step agentic reasoning across your entire knowledge base.",
    badge: null,
  },
  {
    icon: Blocks,
    title: "App Ecosystem",
    description:
      "A growing marketplace of apps that deepen your graph. Ingest from YouTube, the web, and more. Free and premium apps available, with custom builds for enterprise.",
    badge: null,
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Built-in prompt injection protection, granular API key permissions, and audit logging. Deploy agent infrastructure with confidence.",
    badge: null,
  },
  {
    icon: FolderTree,
    title: "Collections",
    description:
      "Organize knowledge by team, project, or use case. Scope agent queries to specific collections. Control access at any level.",
    badge: null,
  },
  {
    icon: Code,
    title: "API-First",
    description:
      "60+ REST endpoints with full OpenAPI documentation. Connect any agent, any framework, any model.",
    badge: null,
  },
  {
    icon: Puzzle,
    title: "Skills Marketplace",
    description:
      "Install skills built on the agentskills.io open standard to extend your retrieval pipeline. Domain expertise, workflow automation, and custom capabilities — all in plain-text SKILL.md files.",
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
      { label: "Relationship types", value: "15+" },
      { label: "Graph hops", value: "2" },
    ],
  },
  {
    id: "search",
    icon: Search,
    title: "Hybrid Search",
    subtitle: "Three retrieval methods, one API call",
    description:
      "Vector similarity, keyword matching, and graph traversal fused via Reciprocal Rank Fusion. A cross-encoder re-ranks results so agents get the most relevant context every time.",
    capabilities: [
      "Vector search using your embeddings of choice",
      "Full-text keyword search with phrase matching",
      "Graph traversal finds related entities",
      "RRF fusion combines all methods",
      "Cross-encoder re-ranking for top results",
    ],
    metrics: [
      { label: "Vector weight", value: "0.5" },
      { label: "Keyword weight", value: "0.3" },
      { label: "Graph weight", value: "0.2" },
    ],
  },
  {
    id: "rag",
    icon: MessageSquare,
    title: "Ask AI",
    subtitle: "Natural language Q&A for humans and agents alike",
    description:
      "Ask questions about your knowledge base and get accurate, cited answers. Streaming responses, multi-step agentic reasoning, and conversation history — ready for both human users and agent pipelines.",
    capabilities: [
      "Natural language question answering",
      "Source citations with every answer",
      "Streaming responses for real-time UX",
      "Agentic mode with multi-step reasoning",
      "Conversation history for context",
    ],
    metrics: [
      { label: "Agentic steps", value: "3 max" },
      { label: "History length", value: "6 msgs" },
      { label: "Streaming", value: "Yes" },
    ],
  },
  {
    id: "security",
    icon: Shield,
    title: "Enterprise Security",
    subtitle: "Agent infrastructure you can trust in production",
    description:
      "Built-in prompt injection protection, granular API key permissions, audit logging, and secure session management. Deploy agent memory infrastructure with confidence.",
    capabilities: [
      "Prompt injection protection built-in",
      "API key authentication with roles",
      "Granular permissions (read, write, delete, admin)",
      "Key expiration and rotation",
      "Secure session management",
    ],
    metrics: [
      { label: "Prompt guard", value: "Active" },
      { label: "Permission levels", value: "4" },
      { label: "Key expiry", value: "Custom" },
    ],
  },
  {
    id: "collections",
    icon: FolderTree,
    title: "Collections & Organization",
    subtitle: "Scope knowledge by team, project, or domain",
    description:
      "Organize documents into collections so agents query the right context for the job. Each collection has its own scoped knowledge graph and search index.",
    capabilities: [
      "Assign documents to collections",
      "Scoped search within collections",
      "Collection-specific knowledge graphs",
      "Bulk document operations",
    ],
    metrics: [
      { label: "Individual", value: "10" },
      { label: "Enthusiast", value: "100" },
      { label: "Business", value: "Unlimited" },
    ],
  },
  {
    id: "api",
    icon: Code,
    title: "API-First Architecture",
    subtitle: "Connect any agent, any framework, any model",
    description:
      "60+ REST endpoints with full OpenAPI documentation. Integrate Cortex into any agent framework, build custom interfaces, or wire it into existing pipelines. When you switch stacks, the knowledge graph comes with you.",
    capabilities: [
      "60+ REST API endpoints",
      "Full OpenAPI/Swagger documentation",
      "Webhook support for events",
      "Background task tracking",
      "Comprehensive error handling",
    ],
    metrics: [
      { label: "Endpoints", value: "60+" },
      { label: "Auth methods", value: "2" },
      { label: "Rate limiting", value: "Yes" },
    ],
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Usage Analytics",
    subtitle: "See how agents use your knowledge",
    description:
      "Track query patterns, document access, and system performance. Understand which parts of your knowledge base agents rely on most and where gaps exist.",
    capabilities: [
      "Query volume and patterns",
      "Document access statistics",
      "Performance monitoring",
      "Usage reports and exports",
      "API call tracking",
    ],
    metrics: [
      { label: "Available from", value: "Enthusiast" },
      { label: "Data retention", value: "90 days" },
      { label: "Export formats", value: "CSV/JSON" },
    ],
  },
  {
    id: "skills",
    icon: Puzzle,
    title: "Skills Marketplace",
    subtitle: "Extend retrieval with the open standard",
    description:
      "Cortex implements the agentskills.io open standard. Skills are lightweight instruction files that teach the retrieval engine new domain capabilities. Install a skill and every agent querying your Cortex gains that expertise instantly.",
    capabilities: [
      "agentskills.io open standard — supported by 30+ agent products",
      "Install skills to add domain expertise (legal, compliance, engineering)",
      "Author custom skills in minutes with SKILL.md files",
      "Progressive disclosure — skills load on demand, not upfront",
      "Version-controlled, auditable, portable",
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
      "Browse a growing library of apps that plug into your knowledge graph. Source apps ingest knowledge from YouTube, the web, and more. Workflow apps unlock better interfaces and integrations. Every app you launch feeds the graph, and the graph gets smarter with every document.",
    capabilities: [
      "Source apps for YouTube, web crawling, and more",
      "Workflow apps for dashboards, exports, and integrations",
      "One-time payment to unlock premium apps via Stripe",
      "Request custom apps built for your team",
      "New apps added continuously",
    ],
    metrics: [
      { label: "Free apps", value: "Included" },
      { label: "Premium apps", value: "One-time" },
      { label: "Custom apps", value: "On request" },
    ],
  },
];
