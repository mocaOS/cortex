import {
  Network,
  Blocks,
  Shield,
  Code,
  Puzzle,
  Database,
  Layers3,
  Terminal,
  Cpu,
  Lock,
  GitBranch,
  MessageSquare,
} from "lucide-react";

export const features = [
  {
    icon: Shield,
    title: "Accountable Memory",
    description:
      "Every claim is Ed25519-signed evidence, attributed to the author who asserted it and the source that recorded it. Conflicting beliefs stay visible as contested — with both authors and verbatim quotes — instead of being silently overwritten.",
    badge: null,
  },
  {
    icon: Layers3,
    title: "Modular Tiers A → D",
    description:
      "One engine, one SQLite file, four capability tiers. Start with zero keys and zero network, then switch on a GPU reranker, 2048-d neural embeddings, or a parallel LLM graph through environment variables. No re-indexing on upgrade.",
    badge: null,
  },
  {
    icon: Database,
    title: "One File, One Process",
    description:
      "FTS5 Porter BM25, a binary/int8/float32 vector index, a typed knowledge graph, and an Ed25519 provenance log inside a single embedded SQLite file. Under 60 MB, under 300 ms cold start, zero external database servers.",
    badge: null,
  },
  {
    icon: Code,
    title: "MCP, REST & SDKs",
    description:
      "A native MCP server with eight composable tools over Streamable HTTP and stdio, a REST API under /v1/*, a zero-build Graph Explorer and Curator Workbench at /ui, and official TypeScript and Python SDKs.",
    badge: null,
  },
  {
    icon: Blocks,
    title: "Connectors That Ship",
    description:
      "Thirteen built-in zero-dependency connectors — Paperless-ngx, Notion, Slack, Linear, S3/R2, WebDAV, Nextcloud, Dropbox, Google Drive, OneDrive, SharePoint, YouTube, and web crawl — plus incremental GitHub, GitLab, and Gitea sync.",
    badge: null,
  },
  {
    icon: Puzzle,
    title: "Every Harness, One Command",
    description:
      "npx @mocaos/cortex install all wires Hermes, OpenClaw, Claude Code, OpenCode, and Pi. Any harness can discover what the instance supports at GET /health and configure itself into the right tier, with skills at cortexskills.org.",
    badge: null,
  },
];

export const detailedFeatures = [
  {
    id: "accountability",
    icon: Shield,
    title: "Institutional Memory & Accountability",
    subtitle: "Memory an institution can defend, not just query",
    description:
      "Cortex treats every belief as a signed claim with an author, a source, a time, and a status. Nothing is silently overwritten, and nothing is deleted incompletely. When two sources disagree, both stay visible. When a source must be forgotten, it is gone from every derived artifact.",
    capabilities: [
      "Ed25519-signed immutable evidence — provenance cannot be rewritten after the fact",
      "recorded_by kept distinct from asserted_by, so the source and the claimant are never conflated",
      "Bi-temporal beliefs with six standings; conflicting claims remain contested with both authors and verbatim quotes",
      "Barrier-first crypto-shred forget() with durable value-keyed tombstones across every belief, relation, summary, vector, export, and synced replica",
      "Re-feeding a forgotten source is blocked, not re-ingested",
      "Built-in poisoning and prompt-injection defense: untrusted_external content is quarantined and never upgraded by summarization",
      "Honest abstention — nothing_known instead of a plausible guess",
    ],
    metrics: [
      { label: "Evidence", value: "Signed" },
      { label: "Beliefs", value: "Bi-temporal" },
      { label: "Forget", value: "Barrier-first" },
    ],
  },
  {
    id: "tiers",
    icon: Layers3,
    title: "Modular Tiers A → D",
    subtitle: "Same engine, same file — add capability without re-indexing",
    description:
      "Cortex ships four tiers of the same engine over the same SQLite file. Upgrading is a configuration change, not a migration: set the environment variables that match the models available to you, and every existing document, belief, and edge keeps working.",
    capabilities: [
      "Tier A — zero keys, zero network: deterministic multilingual embedder, built-in CPU reranker, FTS5, and Auto-KG",
      "Tier B — add a dedicated GPU cross-encoder reranker over the same database",
      "Tier C — add 2048-d neural embeddings for dense semantic and cross-lingual recall; existing content is backfilled through /v1/reembed",
      "Tier D — add a parallel LLM graph: typed entities and relations, verbatim-quoted beliefs, community summaries, multi-hop traversal, and adaptive confidence routing",
      "GET /health advertises the instance's capabilities so an agent harness can select and configure the right tier on its own",
      "No re-indexing, no second store, no migration window between tiers",
    ],
    metrics: [
      { label: "Tiers", value: "A → D" },
      { label: "Re-indexing", value: "None" },
      { label: "Engine", value: "One" },
    ],
  },
  {
    id: "engine",
    icon: Database,
    title: "One Process, One SQLite File",
    subtitle: "The whole memory layer in a file you can copy",
    description:
      "Cortex is a single process over a single embedded SQLite file. Keyword search, vector search, the typed graph, and the provenance log live together, so there is no second service to run, no cluster to keep healthy, and no network hop between retrieval modes.",
    capabilities: [
      "FTS5 Porter BM25 for keyword recall",
      "Binary, int8, and float32 vector index in the same file, chosen per collection",
      "Typed knowledge graph alongside the text index",
      "Ed25519 provenance log with immutable evidence",
      "Under 60 MB installed footprint and under 300 ms cold start",
      "Zero telemetry, zero external database servers, zero required container stack",
      "Docker and Coolify work fine if you want them — the binary does not need them",
    ],
    metrics: [
      { label: "Footprint", value: "<60 MB" },
      { label: "Cold start", value: "<300 ms" },
      { label: "Database files", value: "1" },
    ],
  },
  {
    id: "surfaces",
    icon: Code,
    title: "Surfaces & SDKs",
    subtitle: "MCP first, REST underneath, UI included",
    description:
      "Cortex speaks the protocols agents already use. The native MCP server exposes eight composable tools over Streamable HTTP and stdio; the REST API under /v1/* covers the full surface; the built-in /ui gives humans a Graph Explorer and Curator Workbench with no build step.",
    capabilities: [
      "Native MCP server (protocol 2026-07-28) with eight composable tools over Streamable HTTP and stdio",
      "REST API under /v1/* for ingestion, search, beliefs, graph traversal, forgetting, and re-embedding",
      "Zero-build /ui Graph Explorer and Curator Workbench, served by the same process",
      "Official TypeScript SDK: @mocaos/cortex-client",
      "Zero-dependency Python SDK: pip install mocaos-cortex",
      "Framework-agnostic bridges for LangGraph, CrewAI, Pydantic AI, Vercel AI SDK, OpenAI Agents, and LiteLLM",
    ],
    metrics: [
      { label: "MCP tools", value: "8" },
      { label: "REST", value: "/v1/*" },
      { label: "Official SDKs", value: "2" },
    ],
  },
  {
    id: "connectors",
    icon: Blocks,
    title: "Connectors & Ingestion",
    subtitle: "Thirteen connectors, three Git hosts, zero dependencies",
    description:
      "Most knowledge already exists somewhere. Cortex ships the connectors, parsers, and importers in the box — no plugin runtime, no dependency tree, no separate sync service to deploy.",
    capabilities: [
      "Thirteen built-in zero-dependency connectors: Paperless-ngx, Notion, Slack, Linear, S3/R2, WebDAV, Nextcloud, Dropbox, Google Drive, OneDrive, SharePoint, YouTube, and web crawl",
      "Native incremental repository sync for GitHub, GitLab, and Gitea",
      "Zero-dependency parsers for PDF, DOCX/PPTX/EPUB, HTML, CSV, and JSON/YAML",
      "Importers for COGX, Mem0, Letta, OpenClaw, and OKF",
      "Changed files update their existing record instead of piling up duplicates",
      "Everything lands in the same accountable graph, with source provenance attached",
    ],
    metrics: [
      { label: "Connectors", value: "13" },
      { label: "Git hosts", value: "3" },
      { label: "Runtime deps", value: "0" },
    ],
  },
  {
    id: "harnesses",
    icon: Puzzle,
    title: "Harnesses, Skills & Wiring",
    subtitle: "One command to connect the agent you already run",
    description:
      "npx @mocaos/cortex install all wires Cortex into the harnesses your team uses, and the skills at cortexskills.org teach any agent how to read, write, and reason over the graph. Hermes is the recommended harness, but nothing about Cortex depends on that choice.",
    capabilities: [
      "One-command wiring for Hermes (Nous Research, recommended), OpenClaw, Claude Code, OpenCode, and Pi",
      "Skills published at cortexskills.org, built on the open agentskills.io format",
      "Any harness can install Cortex and configure itself by reading GET /health",
      "Framework bridges need zero framework imports — LangGraph, CrewAI, Pydantic AI, Vercel AI SDK, OpenAI Agents, and LiteLLM",
      "Plain-text SKILL.md files: portable, version-controlled, auditable",
      "The same graph is readable and writable from every connected harness",
    ],
    metrics: [
      { label: "Harnesses", value: "5" },
      { label: "Bridges", value: "6" },
      { label: "Commands", value: "1" },
    ],
  },
  {
    id: "inference",
    icon: Cpu,
    title: "Vendor-Agnostic Inference",
    subtitle: "Local GPUs, private Venice.ai, or any OpenAI-compatible API",
    description:
      "Cortex never locks you to an inference vendor. Tier A needs no model provider at all; higher tiers use whichever models you point them at, from a local GPU to a private zero-data-retention provider.",
    capabilities: [
      "Tier A runs with zero keys and zero network — no model provider required",
      "Local open models on vLLM, SGLang, llama.cpp, or LiteLLM",
      "DGX Spark and local GPUs supported for reranking, embeddings, and graph extraction",
      "Private zero-data-retention Venice.ai is first-class, including a built-in CPU rerank mode",
      "Any OpenAI-compatible API works for the LLM graph tier",
      "Model slots are configurable per capability — rerank, embed, and extract can use different providers",
    ],
    metrics: [
      { label: "Tier A keys", value: "0" },
      { label: "Vendors", value: "Any" },
      { label: "Venice.ai", value: "First-class" },
    ],
  },
  {
    id: "security",
    icon: Lock,
    title: "Security & Trust Boundary",
    subtitle: "Self-hosted by default, defended in depth",
    description:
      "Cortex is a local process over a local file. Your data does not leave the machine unless you configure an inference provider, and untrusted content is treated as untrusted from ingestion onward.",
    capabilities: [
      "Self-hosted by default — your file, your machine, your keys",
      "Zero telemetry and zero external database servers",
      "untrusted_external quarantine for web, connector, and third-party content; summarization cannot upgrade its trust",
      "Ed25519 signatures make tampering detectable after the fact",
      "Crypto-shred forgetting removes data from every derived artifact, including exports and replicas",
      "Open source under Apache-2.0 — the security model is auditable, not a claim",
    ],
    metrics: [
      { label: "Telemetry", value: "Zero" },
      { label: "License", value: "Apache-2.0" },
      { label: "Content trust", value: "Quarantined" },
    ],
  },
];

/** Compact capability summaries used by the comparison and app pages. */
export const capabilityHighlights = [
  {
    icon: Network,
    title: "Typed knowledge graph",
    description:
      "Entities, relations, and verbatim-quoted beliefs in the same file as the text and vector indexes.",
  },
  {
    icon: MessageSquare,
    title: "Cited answers",
    description:
      "Every answer resolves to signed evidence, so the graph can show who asserted it and where it was recorded.",
  },
  {
    icon: GitBranch,
    title: "Incremental sources",
    description:
      "Repositories and connectors keep their place between runs instead of re-ingesting everything.",
  },
  {
    icon: Terminal,
    title: "Two-command start",
    description:
      "npx @mocaos/cortex init and npx @mocaos/cortex serve. No compose file, no database server, no keys required.",
  },
];
