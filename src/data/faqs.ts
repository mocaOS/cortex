export const faqs = [
  {
    question: "What is Cortex?",
    answer:
      "Cortex is an open-source institutional memory layer for AI agents. It keeps your documents, decisions, and conversations in one place, so an agent can answer from what your team has already learned and show you the source behind each answer. You run it yourself, and everything is stored in one SQLite file. Two commands start it: npx @mocaos/cortex init and npx @mocaos/cortex serve.",
  },
  {
    question: "How does Cortex keep memory accountable?",
    answer:
      "Cortex keeps each source and author attached to what it records. Every claim traces to signed, immutable Ed25519 evidence, and a correction or deletion carries through the derived summaries, vectors, and synced copies. When two sources disagree, both claims stay visible as contested instead of one being silently overwritten. When Cortex has nothing to stand on, it says nothing_known rather than guessing.",
  },
  {
    question: "What are the modular Tiers A to D?",
    answer:
      "The same engine over the same SQLite file, with capability added by environment variables and no re-indexing. Tier A needs zero keys and zero network: a deterministic multilingual embedder, a built-in CPU reranker, FTS5, and Auto-KG. Tier B adds a dedicated GPU cross-encoder reranker. Tier C adds 2048-d neural embeddings for dense semantic and cross-lingual recall, backfilling existing content through /v1/reembed. Tier D adds a parallel LLM graph: typed entities and relations, verbatim-quoted beliefs, community summaries, multi-hop traversal, and adaptive confidence routing. GET /health advertises the active capabilities so an agent harness can configure itself into the right tier.",
  },
  {
    question: "What do I need to run it?",
    answer:
      "A Node runtime and a writable directory. Tier A runs with zero keys and zero network access, in under 60 MB, with a cold start under 300 ms. There is no external database, no Docker Compose requirement, and no telemetry. If you want containers anyway, Docker and Coolify work well. Higher tiers need the models you choose to enable — a local GPU or a hosted OpenAI-compatible endpoint.",
  },
  {
    question: "How do agents connect to Cortex?",
    answer:
      "Three ways, all over the same graph. The native MCP server exposes eight composable tools over Streamable HTTP and stdio. The REST API under /v1/* covers ingestion, search, beliefs, graph traversal, forgetting, and re-embedding. The official SDKs — @mocaos/cortex-client for TypeScript and mocaos-cortex for Python — wrap both. Framework bridges for LangGraph, CrewAI, Pydantic AI, Vercel AI SDK, OpenAI Agents, and LiteLLM need no framework imports, and npx @mocaos/cortex install all wires Hermes, OpenClaw, Claude Code, OpenCode, and Pi in one command.",
  },
  {
    question: "What sources can I ingest?",
    answer:
      "Thirteen built-in zero-dependency connectors: Paperless-ngx, Notion, Slack, Linear, S3/R2, WebDAV, Nextcloud, Dropbox, Google Drive, OneDrive, SharePoint, YouTube, and web crawl. Native incremental sync covers GitHub, GitLab, and Gitea repositories. Zero-dependency parsers handle PDF, DOCX/PPTX/EPUB, HTML, CSV, and JSON/YAML. Importers bring in COGX, Mem0, Letta, OpenClaw, and OKF data. Changed files update their existing record rather than creating duplicates.",
  },
  {
    question: "Can I use local models instead of a hosted provider?",
    answer:
      "Yes, and Tier A needs no model provider at all. Higher tiers work with local open models on vLLM, SGLang, llama.cpp, or LiteLLM, including DGX Spark and local GPUs. Private zero-data-retention Venice.ai is first-class, with a built-in CPU rerank mode, and any OpenAI-compatible API works. Reranking, embeddings, and graph extraction each have their own configurable model slot.",
  },
  {
    question: "How is Cortex different from a vector database?",
    answer:
      "A vector database stores embeddings and returns similar text. Cortex stores FTS5 keyword search, a vector index, a typed knowledge graph, and an Ed25519 provenance log together, so retrieval can combine lexical, semantic, and structural evidence. More importantly, every result is accountable: it points to signed evidence with an author and a source, and contradictory claims stay visible instead of collapsing into one nearest neighbour.",
  },
  {
    question: "How does Cortex handle prompt injection and untrusted content?",
    answer:
      "Untrusted content is quarantined as untrusted_external at ingestion, and summarization can never upgrade its trust level. Planted instructions in web pages, connectors, or documents therefore cannot silently become trusted beliefs. When the graph has nothing to stand on, Cortex abstains with nothing_known rather than producing a plausible guess.",
  },
  {
    question: "Is Cortex open source?",
    answer:
      "Yes — Apache-2.0, with no account, no invoices, and no telemetry. The same binary runs on a laptop, a server, or inside a container. Everything it stores is in one SQLite file you can copy, back up, inspect, and move. The companion Cortex Chat app is open source too and connects over REST or MCP.",
  },
];
