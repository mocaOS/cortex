export const faqs = [
  {
    question: "What is Cortex?",
    answer:
      "Cortex gives every AI agent in your organization a living, traversable knowledge graph built from your documents, continuously updated, and accessible from any framework, any model, any pipeline. It's the memory backend that closes the gap between what the internet knows and what your organization knows. Around the core graph is a growing library of apps that ingest knowledge from more sources and unlock better workflows.",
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
      "Absolutely. Your data is encrypted at rest and in transit. We include built-in prompt injection protection, granular API key permissions, and audit logging. Enterprise plans include SOC 2 compliance, SSO, and dedicated infrastructure options.",
  },
  {
    question: "Do you offer self-hosted options?",
    answer:
      "Yes. Cortex is open-source (github.com/mocaOS/cortex-app) and deploys on your own infrastructure with Docker Compose — Coolify and Dokploy are supported out of the box. The cloud offering provides managed infrastructure, automatic updates, and premium support. Enterprise customers can also get dedicated single-tenant deployments.",
  },
  {
    question: "What apps are available?",
    answer:
      "Web Import and Git Integration are built into Cortex, so the web and your GitHub/GitLab/Gitea repos are first-class sources out of the box. Around that core is a growing library of apps in two categories: source apps that ingest from platforms like YouTube, and workflow apps — like the Chat Interface — that provide better interfaces and integrations. Some apps are free with any plan, while premium apps can be unlocked with additional payment. New apps are added continuously.",
  },
  {
    question: "Can I request a custom app?",
    answer:
      "Yes. If you need an app tailored to your organization — whether it's a proprietary data source integration, a custom dashboard, or a bespoke workflow — you can submit a request describing what you need. Our team will provide a quote, and once accepted, payment is handled through the same flow used for premium apps. Enterprise clients can also include custom app development as part of their plan.",
  },
];
