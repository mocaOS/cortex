export const faqs = [
  {
    question: "What is Cortex?",
    answer:
      "Cortex gives every AI agent in your organization a living, traversable knowledge graph built from your documents, continuously updated, and accessible from any framework, any model, any pipeline. It's the memory backend that closes the gap between what the internet knows and what your organization knows. Around the core graph is a growing library of apps that ingest knowledge from more sources and unlock better workflows.",
  },
  {
    question: "Can one Cortex instance serve my whole team — or my customers?",
    answer:
      "Yes. A single Cortex instance is shared infrastructure for as many people as you need, in three ways. Admins can create an account for every employee in the companion Cortex Chat app, where each person gets their own login and saved conversation history. You can wire Cortex into the personal agents your team already runs — Claude Code, Cursor, Hermes, or your own — so every reply carries your company context. Or you can embed Cortex in the applications you ship to your own B2C customers via the 60+ REST APIs. Collections and granular API key permissions control who can access which knowledge.",
  },
  {
    question: "How is Cortex different from a vector database?",
    answer:
      "Vector databases store embeddings for similarity search — but they can't traverse relationships, discover communities, or reason across multiple documents. Cortex builds a full knowledge graph with entities, relationships, and semantic structure. Our hybrid search combines vector, keyword, and graph traversal in a single call, with cross-encoder re-ranking. The graph accumulates value over time — entity relationships, community clusters, cross-document connections — that cannot be replicated by a raw vector store.",
  },
  {
    question: "What file formats do you support?",
    answer:
      "Cortex supports PDF, DOCX (Word), PPTX (PowerPoint), TXT, and Markdown files, plus images inside documents via built-in vision analysis. Beyond uploads, built-in Web Import pulls in any web page, and Git Integration syncs code, docs, and wikis from GitHub, GitLab, and Gitea. Documents are automatically processed, chunked, and embedded.",
  },
  {
    question: "Can I use Cortex with my existing LLM?",
    answer:
      "Yes. Cortex works with any OpenAI-compatible API — OpenAI, Anthropic Claude, Venice, or local models via vLLM/Ollama and LiteLLM. Bring your own API key or use our hosted inference. Q&A, extraction, relationships, vision, and embeddings each get an independently configurable model slot.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Cortex is self-hosted and open-source, so your documents and knowledge graph stay on your own infrastructure — your keys, your data. On top of that: API keys are hashed and can be scoped to specific collections with read or manage permissions, connector and skill secrets are encrypted at rest, and there's built-in prompt-injection protection plus per-key rate limiting and usage tracking. You bring your own LLM provider and keys, so nothing is sent anywhere you haven't configured. Enterprise plans add dedicated infrastructure and on-premise deployment options.",
  },
  {
    question: "Do you offer self-hosted options?",
    answer:
      "Yes. Cortex is open-source (github.com/mocaOS/cortex-app) and deploys on your own infrastructure with Docker Compose — Coolify and Dokploy are supported out of the box. The cloud offering provides managed infrastructure, automatic updates, and premium support. Enterprise customers can also get dedicated single-tenant deployments.",
  },
  {
    question: "What apps are available?",
    answer:
      "Web Import and Git Integration are built into Cortex, so the web and your GitHub/GitLab/Gitea repos are first-class sources out of the box. Around that core is a growing library of apps in two categories: source apps that ingest from platforms like YouTube, and workflow apps — like the companion Cortex Chat — that provide better interfaces and integrations. Some apps are free with any plan, while premium apps can be unlocked with additional payment. New apps are added continuously.",
  },
  {
    question: "Can I request a custom app?",
    answer:
      "Yes. If you need an app tailored to your organization — whether it's a proprietary data source integration, a custom dashboard, or a bespoke workflow — you can submit a request describing what you need. Our team will provide a quote, and once accepted, payment is handled through the same flow used for premium apps. Enterprise clients can also include custom app development as part of their plan.",
  },
];
