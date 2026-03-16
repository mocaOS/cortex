import {
  Network,
  Search,
  Blocks,
  MessageSquare,
  Shield,
  FolderTree,
  Code,
  Zap,
  BarChart3,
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
    icon: MessageSquare,
    title: "Ask AI",
    description:
      "Ask questions in natural language. Get accurate answers with source citations. Streaming responses with agentic reasoning.",
    badge: null,
  },
  {
    icon: Blocks,
    title: "App Ecosystem",
    description:
      "Browse and launch apps that extend your knowledge graph. Ingest from YouTube, Slack, Notion, and more. Free and premium apps available, with custom builds for enterprise.",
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
    subtitle: "Powered by comput3.ai",
    description:
      "Launch dedicated GPUs with per-second billing through our partners at comput3.ai. Perfect for initial knowledge graph generation when uploading massive document sets—pay only for the compute you use.",
    capabilities: [
      "Per-second GPU billing via comput3.ai",
      "Dedicated B200 GPUs on demand",
      "Accelerate initial knowledge graph generation",
      "Process large document uploads faster",
      "Automatic fallback to standard mode",
    ],
    metrics: [
      { label: "Billing", value: "Per-second" },
      { label: "GPU types", value: "B200s" },
      { label: "Partner", value: "C3" },
    ],
  },
  {
    id: "analytics",
    icon: BarChart3,
    title: "Usage Analytics",
    subtitle: "Insights into your knowledge base",
    description:
      "Track how your knowledge base is being used. Monitor query patterns, document access, and system performance to optimize your setup.",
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
    id: "apps",
    icon: Blocks,
    title: "App Ecosystem",
    subtitle: "Extend your graph with one click",
    description:
      "Browse a growing library of apps that plug into your knowledge graph. Source apps ingest knowledge from platforms like YouTube, Slack, and Notion. Workflow apps unlock better UX and seamless integrations. Free and premium apps available, with custom builds for enterprise teams.",
    capabilities: [
      "Source apps for YouTube, Slack, Notion, web crawling, and more",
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
