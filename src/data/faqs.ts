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
      "Yes — and it starts with isolation. Cortex is delivered as a managed agent service: every cloud customer runs in their own dedicated, dockerized instance on our servers, with its own knowledge graph and store, so your data is never pooled or co-mingled with anyone else's (and you can move that same instance to your own infrastructure at any time — see vendor lock-in below). On top of that, questions are screened by layered prompt-injection defenses — pattern detection plus a dedicated classifier model — before they ever reach your data, untrusted document and web content is fenced so planted instructions can't hijack the agent, and ingested documents are scanned for hidden injection attempts. API keys are hashed and scoped to collections with read or manage permissions, connector and skill secrets are encrypted at rest, and you bring your own LLM provider keys — nothing is sent anywhere you haven't configured.",
  },
  {
    question: "Am I locked into the Cortex cloud?",
    answer:
      "No — and this is a deliberate difference from purely cloud-based tools that trap your data in their systems. Cortex is open-source (github.com/mocaOS/cortex-app), so the same software that runs your managed cloud instance also runs on your own infrastructure with Docker Compose — Coolify and Dokploy are supported out of the box. Start building in the Cortex cloud today, and if you later need everything on-premises, full export/import moves your entire knowledge graph to your own servers — no proprietary format, no re-ingestion from scratch. For teams that want a hand, we can turn this into a project-based engagement where our team stands Cortex up on your infrastructure and maintains it for you. The cloud is a convenience, not a cage.",
  },
  {
    question: "What apps are available?",
    answer:
      "Web Import and Git Integration are built into Cortex, so the web and your GitHub/GitLab/Gitea repos are first-class sources out of the box. Around that core is a growing library of apps in two categories: source apps that ingest from platforms like YouTube, and workflow apps — like the companion Cortex Chat — that provide better interfaces and integrations. Every app available today is free with your plan, and a tier of premium apps is on the way to give your Cortex instance additional leverage and reach. New apps are added continuously.",
  },
  {
    question: "Can I request a custom app?",
    answer:
      "Yes. If you need an app tailored to your organization — whether it's a proprietary data source integration, a custom dashboard, or a bespoke workflow — you can submit a request describing what you need, and our team will scope it with you. Enterprise clients can also include custom app development as part of their plan.",
  },
];
