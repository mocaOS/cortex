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
      "Cortex supports PDF, DOCX (Word), TXT, and Markdown files. Documents are automatically processed, chunked, and embedded. We're constantly adding support for more formats including spreadsheets, presentations, and web pages.",
  },
  {
    question: "Can I use Cortex with my existing LLM?",
    answer:
      "Yes. Cortex works with OpenAI, Anthropic Claude, and any LLM via LiteLLM. Bring your own API key or use our hosted inference.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. Your data is encrypted at rest and in transit. We include built-in prompt injection protection, granular API key permissions, and audit logging. Enterprise plans include SOC 2 compliance, SSO, and dedicated infrastructure options.",
  },
  {
    question: "Do you offer self-hosted options?",
    answer:
      "Yes. Cortex is built on open-source MOCA Library, which you can deploy on your own infrastructure. The cloud offering provides managed infrastructure, automatic updates, and premium support. Enterprise customers can also get dedicated single-tenant deployments.",
  },
  {
    question: "What apps are available?",
    answer:
      "Cortex offers a growing library of apps in two categories. Source apps ingest knowledge from platforms like YouTube, the web, and your GitHub repositories into your knowledge graph. Workflow apps — like the Chat Interface — provide better interfaces and integrations. Some apps are free with any plan, while premium apps can be unlocked with a one-time payment. New apps are added continuously.",
  },
  {
    question: "Can I request a custom app?",
    answer:
      "Yes. If you need an app tailored to your organization — whether it's a proprietary data source integration, a custom dashboard, or a bespoke workflow — you can submit a request describing what you need. Our team will provide a quote, and once accepted, payment is handled seamlessly through the same Stripe pipeline used for premium apps. Enterprise clients can also include custom app development as part of their plan.",
  },
];
