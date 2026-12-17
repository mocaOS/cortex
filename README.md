# Cortex

**The institutional memory layer for AI agents.**

This repository contains the marketing website and public **Ask Cortex** chat for [Cortex](https://cortex.eco) — the open-source (Apache-2.0), self-hosted knowledge graph built by [Our Creative Lab](https://museumofcryptoart.com), working at the intersection of art and technology.

## What is Cortex?

Cortex gives AI agents a living, accountable knowledge graph inside a single embedded SQLite file (`< 60 MB` RAM, `< 300 ms` cold start, zero external databases, zero telemetry).

```bash
npx @mocaos/cortex init
npx @mocaos/cortex serve
```

- **Signed Provenance:** Ed25519-signed immutable evidence keeping `recorded_by` distinct from `asserted_by`.
- **Bi-temporal Beliefs:** Six belief standings — conflicting facts stay visible as `contested` with verbatim quotes instead of being silently overwritten.
- **Crypto-shred `forget()`:** Barrier-first deletion with durable value-keyed tombstones across every derived belief, relation, summary, vector, and synced replica.
- **Poisoning Defense & Honest Abstention:** External content stays quarantined at `untrusted_external` and Cortex returns `nothing_known` rather than guessing.
- **Modular Tiers (A → D):** Start keyless and offline at Tier A (FTS5 + Auto-KG + built-in CPU reranker) and upgrade in place via environment variables to GPU reranking (Tier B), dense neural embeddings (Tier C), and parallel LLM graph enrichment (Tier D) over the same SQLite file with zero re-indexing.
- **Open Ecosystem:** Native MCP server (`2026-07-28`), REST `/v1/*`, built-in `/ui` Graph Explorer & Curator Workbench, TypeScript & Python SDKs, 13 built-in connectors, GitHub/GitLab/Gitea sync, one-command wiring for Hermes, OpenClaw, Claude Code, OpenCode, and Pi, and skills at [cortexskills.org](https://cortexskills.org).

Core repository: [github.com/mocaOS/cortex-app](https://github.com/mocaOS/cortex-app) · Docs: [docs.cortex.eco](https://docs.cortex.eco) · Skills: [cortexskills.org](https://cortexskills.org)

---

## Development

### Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Inter, JetBrains Mono

### Environment Variables

The marketing site builds and runs with zero secrets. To enable the live **Ask Cortex** chat (`/ask` and floating widget), configure a read-only Cortex instance + an OpenAI-compatible chat model (for example [Venice.ai](https://venice.ai) or a local OpenAI-compatible router):

```bash
# Cortex backend (read-only API key — never exposed to the browser)
CORTEX_API_URL=https://support.cortex.eco
CORTEX_API_KEY=ctx_ro_...

# Chat synthesis LLM (OpenAI-compatible /chat/completions)
CORTEX_CHAT_LLM_BASE_URL=https://api.venice.ai/api/v1
CORTEX_CHAT_LLM_API_KEY=...
CORTEX_CHAT_LLM_MODEL=deepseek-v4-1-flash-1017-uncensored
```

### Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build & Lint

```bash
npm run lint
npm run build
npm start
```

### Project Structure

```text
src/
├── app/                         # Next.js App Router pages & API routes
│   ├── page.tsx                 # Landing page
│   ├── features/                # Capabilities & architecture
│   ├── apps/                    # Connectors, ingestion & ecosystem
│   ├── ask/                     # Ask Cortex live chat
│   ├── about/                   # Creative Lab origins & history timeline
│   ├── contact/                 # Community & contact
│   ├── compare/                 # Comparisons (RAG, vector DBs, DIY)
│   └── api/
│       ├── ask/stream/          # Server-side Cortex recall + SSE chat stream
│       └── documents/[documentId]/content/  # Citation source viewer proxy
├── components/
│   ├── ui/                      # Design system primitives
│   ├── layout/                  # Navbar, Footer
│   ├── sections/                # Page sections
│   ├── chat/                    # Floating chat widget & source modal
│   └── seo/                     # JSON-LD structured data
├── data/                        # Structured copy (features, apps, FAQs)
└── lib/                         # Cortex client, chat streaming, SEO helpers
```

### Design System

- **Colors:** Dark mode (`#0a0a0a`) with orange (`#ff9500`) accent
- **Typography:** Bold tight-tracked display headlines + monospace technical eyebrows
- **Layout:** Sharp edges (`0px` radius), crisp 1px borders
- **Animation:** Fast, decisive transitions (`150–200ms`)

## License

Apache-2.0
