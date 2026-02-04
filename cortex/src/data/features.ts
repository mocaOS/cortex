import {
  Network,
  Search,
  MessageSquare,
  Shield,
  FolderTree,
  Code,
  Zap,
  Users,
} from "lucide-react";

export const features = [
  {
    icon: Network,
    title: "GraphRAG",
    description:
      "Automatically extract entities and relationships from your documents. Build a queryable knowledge graph without any manual work.",
    badge: null,
  },
  {
    icon: Search,
    title: "Hybrid Search",
    description:
      "Vector similarity, keyword matching, and graph traversal unified. Find anything in milliseconds with cross-encoder re-ranking.",
    badge: null,
  },
  {
    icon: MessageSquare,
    title: "RAG Q&A",
    description:
      "Ask questions in natural language. Get accurate answers with source citations. Streaming responses with agentic reasoning.",
    badge: null,
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Built-in prompt injection protection. API key authentication with granular permissions. Your data stays yours.",
    badge: null,
  },
  {
    icon: FolderTree,
    title: "Collections",
    description:
      "Organize knowledge by team, project, or use case. Scope queries to specific collections. Manage access at any level.",
    badge: null,
  },
  {
    icon: Code,
    title: "API-First",
    description:
      "60+ REST endpoints. Full OpenAPI documentation. Build anything on top of Cortex with our comprehensive API.",
    badge: null,
  },
];

export const detailedFeatures = [
  {
    id: "graphrag",
    icon: Network,
    title: "Knowledge Graph & GraphRAG",
    subtitle: "Turn documents into connected knowledge",
    description:
      "Cortex uses GraphRAG to automatically extract entities, relationships, and concepts from your documents. The result is a traversable knowledge graph that captures not just content, but meaning.",
    capabilities: [
      "Automatic entity extraction (people, orgs, concepts, locations)",
      "Relationship discovery between entities",
      "Semantic entity resolution (merge duplicates)",
      "Multi-hop graph traversal for context retrieval",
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
    subtitle: "Three search methods, unified",
    description:
      "Cortex combines vector similarity, keyword matching, and graph traversal using Reciprocal Rank Fusion. A cross-encoder re-ranks results for maximum precision.",
    capabilities: [
      "Vector search with OpenAI embeddings (1536 dimensions)",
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
    title: "RAG Q&A with Streaming",
    subtitle: "Natural language, instant answers",
    description:
      "Ask questions about your knowledge base and get accurate, cited answers. Cortex supports streaming responses, agentic multi-step reasoning, and conversation history.",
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
    subtitle: "Built for production",
    description:
      "Cortex includes built-in protection against prompt injection attacks, granular API key permissions, and secure session management. Deploy with confidence.",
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
    subtitle: "Structure at scale",
    description:
      "Organize documents into collections for different teams, projects, or use cases. Each collection has its own scoped knowledge graph and search index.",
    capabilities: [
      "Create unlimited collections",
      "Assign documents to collections",
      "Scoped search within collections",
      "Collection-specific knowledge graphs",
      "Bulk document operations",
    ],
    metrics: [
      { label: "Collections", value: "Unlimited" },
      { label: "Docs/collection", value: "Unlimited" },
      { label: "Bulk ops", value: "Yes" },
    ],
  },
  {
    id: "api",
    icon: Code,
    title: "API-First Architecture",
    subtitle: "Build anything on Cortex",
    description:
      "Cortex exposes 60+ REST API endpoints with full OpenAPI documentation. Integrate with your existing tools, build custom interfaces, or power AI agents.",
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
    id: "turbo",
    icon: Zap,
    title: "Turbo Mode",
    subtitle: "GPU-accelerated inference",
    description:
      "Enable Turbo Mode for GPU-accelerated LLM inference. Process documents faster and reduce latency for production workloads.",
    capabilities: [
      "GPU-accelerated inference",
      "Up to 4x faster processing",
      "Lower latency responses",
      "On-demand GPU allocation",
      "Automatic fallback to standard mode",
    ],
    metrics: [
      { label: "Speedup", value: "4x" },
      { label: "GPU types", value: "H100/A100" },
      { label: "Latency", value: "~300ms" },
    ],
  },
  {
    id: "teams",
    icon: Users,
    title: "Team Collaboration",
    subtitle: "Built for teams",
    description:
      "Invite team members, manage permissions, and collaborate on knowledge bases. Cortex scales from individuals to enterprise teams.",
    capabilities: [
      "Invite team members",
      "Role-based access control",
      "Activity audit logging",
      "Per-seat billing options",
      "SSO integration (Enterprise)",
    ],
    metrics: [
      { label: "Roles", value: "4" },
      { label: "Audit logs", value: "Yes" },
      { label: "SSO", value: "Enterprise" },
    ],
  },
];
