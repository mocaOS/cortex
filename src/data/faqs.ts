export const faqs = [
  {
    question: "What is Cortex?",
    answer:
      "Cortex gives every AI agent in your organization a living, traversable knowledge graph built from your documents, continuously updated, and accessible from any framework, any model, any pipeline. It's the memory backend that closes the gap between what the internet knows and what your organization knows. Around the core graph is a growing library of apps that ingest knowledge from more sources and unlock better workflows.",
  },
  {
    question: "Can one Cortex instance serve my whole team — or my customers?",
    answer:
      "Yes. A single Cortex instance is shared infrastructure for as many people as you need, in three ways. The companion Cortex Chat app gives every employee their own account — provisioned by an admin or signed in straight through your identity provider via single sign-on (OpenID Connect) — with saved conversation history, shared team projects where everyone watches answers stream in realtime, and portable AI personalities. You can wire Cortex into the personal agents your team already runs — Claude Code, Cursor, Hermes, or your own — so every reply carries your company context. Or you can embed Cortex in the applications you ship to your own B2C customers via the 100+ REST APIs. Collections and granular API key permissions control who can access which knowledge.",
  },
  {
    question: "How is Cortex different from a vector database?",
    answer:
      "Vector databases store embeddings for similarity search — but they can't traverse relationships, discover communities, or reason across multiple documents. Cortex builds a full knowledge graph with entities, relationships, and semantic structure. Our hybrid search combines vector, keyword, and graph traversal in a single call, with cross-encoder re-ranking. The graph accumulates value over time — entity relationships, community clusters, cross-document connections — that cannot be replicated by a raw vector store.",
  },
  {
    question: "What file formats do you support?",
    answer:
      "Cortex ingests PDF, Word (DOCX), PowerPoint (PPTX), Excel (XLSX), EPUB ebooks, HTML, LaTeX, TXT, and Markdown, plus standalone images (with OCR) and audio files (with transcription) — and images inside documents are understood via built-in vision analysis. Beyond uploads, built-in Web Import pulls in any web page, and Git Integration syncs code, docs, and wikis from GitHub, GitLab, and Gitea. Documents are automatically processed, chunked, and embedded, and long ingests checkpoint and resume instead of starting over.",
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
      "No — and this is a deliberate difference from purely cloud-based tools that trap your data in their systems. Cortex is open source under the Apache-2.0 license (github.com/mocaOS/cortex-app), and a single command — npx @mocaos/cortex — installs the same stack that runs your managed cloud instance on your own infrastructure, with preflight checks, live credential validation, nightly verified backups, and automatic HTTPS. Coolify and Dokploy are supported out of the box too. Start building in the Cortex cloud today, and if you later need everything on-premises, full export/import moves your entire knowledge graph to your own servers — no proprietary format, no re-ingestion from scratch. For teams that want a hand, we can turn this into a project-based engagement where our team sets Cortex up on your infrastructure and maintains it for you. The cloud is a convenience, not a cage.",
  },
  {
    question: "Does Cortex support single sign-on (SSO)?",
    answer:
      "Yes — through Cortex Chat, the companion workspace your team actually logs into. It speaks vendor-agnostic OpenID Connect, so it works with Entra ID (Azure AD), ADFS, Okta, Auth0, Google Workspace, Keycloak, Authentik, Zitadel, and any other OIDC identity provider. First-time users are provisioned automatically into a default group, and an OIDC-only mode disables password login entirely. The Cortex core itself stays deliberately simple: a single admin login plus scoped API keys for every programmatic consumer.",
  },
  {
    question: "What apps are available?",
    answer:
      "Web Import and Git Integration are built into Cortex, so the web and your GitHub/GitLab/Gitea repos are first-class sources out of the box. Around that core, the public Cortex Registry offers eight free, open-source apps that install into your instance with one click: scheduled sync for Google Drive, OneDrive, SharePoint, Dropbox, Nextcloud, any WebDAV server, and paperless-ngx archives, plus the YT Transcriber that turns YouTube videos and channels into searchable knowledge. Alongside them sits the companion Cortex Chat workspace for your whole team. Every app available today is free with your plan, and a tier of premium apps is on the way. New apps are added continuously.",
  },
  {
    question: "Can I request a custom app?",
    answer:
      "Yes. If you need an app tailored to your organization — whether it's a proprietary data source integration, a custom dashboard, or a bespoke workflow — you can submit a request describing what you need, and our team will scope it with you. Enterprise clients can also include custom app development as part of their plan.",
  },
];
