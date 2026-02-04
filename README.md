# Cortex

**The memory layer for Agents and Applications**

Cortex is a managed, API-first Knowledge Graph System that transforms your documents into intelligent, queryable knowledge. Powered by GraphRAG, Hybrid Search, and built for enterprises.

## What is Cortex?

Build AI agents that remember. Cortex ingests your documents—PDFs, Word docs, markdown, text files—and automatically extracts entities, relationships, and concepts to build a traversable knowledge graph. Query with hybrid search or ask questions in natural language and get accurate, cited answers in milliseconds.

## Key Features

- **GraphRAG** — Automatically extract entities and relationships from documents. Build queryable knowledge graphs without manual work.
- **Hybrid Search** — Vector similarity, keyword matching, and graph traversal unified with cross-encoder re-ranking.
- **RAG Q&A** — Natural language questions, accurate answers with source citations, streaming responses.
- **Enterprise Security** — Prompt injection protection, API key authentication, granular permissions.
- **Collections** — Organize knowledge by team, project, or use case with scoped access control.
- **API-First** — 60+ REST endpoints with full OpenAPI documentation. Build anything on Cortex.
- **Turbo Mode** — GPU-accelerated inference for production workloads.
- **Team Collaboration** — Invite members, manage roles, audit logging.

## How It Works

**1. Upload Documents**
Drag and drop PDFs, Word docs, markdown, or text files. Cortex extracts text, chunks content, and generates embeddings automatically.

**2. Build Knowledge Graph**
GraphRAG extracts entities, relationships, and concepts. Your documents become a connected, traversable knowledge graph in Neo4j.

**3. Query & Ask**
Search with hybrid retrieval or ask questions in natural language. Get accurate answers with source citations in milliseconds.

## Use Cases

- **AI Agent Memory** — Persistent memory for chatbots, copilots, and autonomous agents
- **Internal Knowledge Base** — Turn scattered docs into instant, searchable answers
- **Customer Support** — Accurate, cited responses grounded in your documentation
- **Sales Enablement** — Instant access to specs, battlecards, and case studies
- **Research & Compliance** — Navigate thousands of pages, track obligations, ensure compliance
- **Multi-Agent Orchestration** — Shared memory layer for agent swarms
- **Virtual Curators** — AI personas with depth, personality, and domain expertise

## Pricing

| Plan | Price | Storage | Bandwidth | Collections |
|------|-------|---------|-----------|-------------|
| Free | $0 | 1 GB | 1x | 1 |
| Individual | $19/mo | 128 GB | 4x | 10 |
| Team | $79/mo | 256 GB | 8x | 100 |
| Business | $249/mo | 1 TB | 32x | Unlimited |

Enterprise plans available for custom requirements, compliance needs, and high volume.

### MOCA Flatrate

Free **Individual Plus** for Community Members. Hold DeCC0 or stake $MOCA to upgrade bandwidth and storage.

- **Storage**: 256 GB
- **Bandwidth**: 8x
- **Collections**: 50

---

## Development

This is the marketing website for Cortex, built with Next.js.

### Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter, JetBrains Mono

### Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
npm run build
npm start
```

### Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── pricing/           # Pricing page
│   ├── features/          # Features page
│   ├── use-cases/         # Use cases page
│   └── api/
│       └── waitlist/      # Waitlist API endpoint
├── components/
│   ├── ui/                # Design system primitives
│   ├── layout/            # Navbar, Footer
│   ├── sections/          # Page sections
│   └── forms/             # Form components
├── data/                  # Content data files
├── lib/                   # Utilities
└── styles/                # Global CSS
```

### Design System

- **Colors**: Dark mode with orange (#FF9500) accent
- **Typography**: Large, bold headlines with tight tracking
- **Layout**: Sharp edges (0px radius), generous whitespace
- **Animation**: Fast, decisive transitions (150-200ms)

### Deployment

Deploy to Vercel:

```bash
npx vercel
```

Or connect your GitHub repository for automatic deployments.

## License

MIT
