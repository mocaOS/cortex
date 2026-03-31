"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Search,
  MessageSquare,
  FileText,
  Network,
  FolderOpen,
  BarChart3,
  Users,
  Terminal,
  Plus,
  Minus,
  ExternalLink,
  GitBranch,
  Zap,
  Shield,
  Globe,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { FAQJsonLd, HowToJsonLd } from "@/components/seo/json-ld";

/* ---------------------------------------------------------------------------
   Data
   --------------------------------------------------------------------------- */

const mcpTools = [
  {
    icon: Search,
    name: "search_knowledge",
    description:
      "Hybrid search combining vector similarity, keyword matching, and knowledge graph traversal. Returns ranked results across your entire knowledge base.",
    params: "query, top_k, collection_id",
  },
  {
    icon: MessageSquare,
    name: "ask_question",
    description:
      "RAG-powered question answering with source citations. Supports speed and quality modes, multi-step reasoning, and conversation history.",
    params: "question, mode, collection_id",
  },
  {
    icon: FileText,
    name: "list_documents",
    description:
      "Browse all documents in your knowledge base. Filter by collection or processing status.",
    params: "collection_id, status, limit",
  },
  {
    icon: FileText,
    name: "get_document",
    description:
      "Retrieve full details and processing status for a specific document.",
    params: "document_id",
  },
  {
    icon: Network,
    name: "list_entities",
    description:
      "Browse entities in the knowledge graph. Filter by type — people, organizations, products, concepts, and more.",
    params: "type, limit",
  },
  {
    icon: Network,
    name: "get_entity",
    description:
      "Get full details for a specific entity, including all typed relationships and connected nodes.",
    params: "name",
  },
  {
    icon: FolderOpen,
    name: "list_collections",
    description:
      "View all document collections. Collections scope knowledge graphs by team, project, or domain.",
    params: "\u2014",
  },
  {
    icon: Users,
    name: "list_communities",
    description:
      "Browse auto-detected entity communities — clusters of related entities discovered via the Louvain algorithm.",
    params: "\u2014",
  },
  {
    icon: BarChart3,
    name: "get_stats",
    description:
      "Live knowledge base statistics: document count, entity count, relationship count, and processing status.",
    params: "\u2014",
  },
];

const clients = [
  { name: "Claude Desktop", status: "supported" },
  { name: "Cursor", status: "supported" },
  { name: "Windsurf", status: "supported" },
  { name: "Claude Code", status: "supported" },
  { name: "VS Code (Copilot)", status: "supported" },
  { name: "Any MCP client", status: "open" },
];

const faqs = [
  {
    question: "What is the Model Context Protocol?",
    answer:
      "The Model Context Protocol (MCP) is an open standard, originally created by Anthropic, that defines how AI applications connect to external data sources and tools. It provides a universal interface so that any MCP-compatible client — whether Claude Desktop, Cursor, or a custom agent — can discover and use external capabilities without bespoke integration work. MCP uses JSON-RPC over stdio, so there are no ports to expose and no HTTP servers to manage.",
  },
  {
    question: "Which AI clients support MCP?",
    answer:
      "The Cortex MCP server works with any client that implements the Model Context Protocol. Tested and documented configurations exist for Claude Desktop, Cursor, Windsurf, Claude Code (CLI), and VS Code with GitHub Copilot. Because MCP is a standard protocol, any future client that adopts it will work with the Cortex server without modification.",
  },
  {
    question: "Do I need a Cortex account to use the MCP server?",
    answer:
      "You need a running Cortex Library instance and a valid API key. Cortex Library can be self-hosted via Docker or deployed through Coolify. Once running, generate an API key from the admin panel at {YOUR_BASE_URL}/admin. The MCP server itself is a free, open-source npm package.",
  },
  {
    question: "Can multiple agents share the same knowledge base?",
    answer:
      "Yes. Multiple MCP clients can connect to the same Cortex Library instance simultaneously, each using their own API key. This means your Claude Desktop session, your Cursor workspace, and a custom agent framework can all query the same organizational knowledge graph at the same time — enabling agent-to-agent knowledge sharing through a single source of truth.",
  },
  {
    question: "How is this different from a REST API?",
    answer:
      "Cortex also offers a full REST API with 60+ endpoints. The MCP server is a higher-level abstraction built on top of that API. Instead of writing HTTP requests, your AI client discovers available tools automatically through the MCP protocol and invokes them natively. The MCP server communicates via stdio (JSON-RPC over stdin/stdout), so there are no ports to expose and no HTTP configuration needed on the client side.",
  },
  {
    question: "What is cortexskills.org?",
    answer:
      "cortexskills.org is the Cortex Skills Hub — a collection of curated Markdown skill files that teach AI agents how to integrate with every part of the Cortex ecosystem. Skills cover setup, authentication, document upload, search, knowledge graph operations, and more. Agents can fetch these skill files on demand via HTTP to learn new capabilities without retraining.",
  },
];

const setupSteps = [
  {
    name: "Set up Cortex Library",
    text: "Deploy a Cortex Library instance via Docker or Coolify. This is the knowledge base your MCP server will connect to.",
  },
  {
    name: "Generate an API key",
    text: "Open the admin panel at {YOUR_BASE_URL}/admin and create an API key with at least read permission.",
  },
  {
    name: "Configure your MCP client",
    text: "Add the Cortex server to your client's MCP configuration using the npx command and your environment variables.",
  },
  {
    name: "Restart and verify",
    text: "Restart your MCP client. The Cortex tools will appear automatically and your agent can start querying your knowledge graph.",
  },
];

const configSnippet = `{
  "mcpServers": {
    "cortex": {
      "command": "npx",
      "args": ["-y", "@cortex/mcp-server"],
      "env": {
        "CORTEX_BASE_URL": "http://localhost:8000",
        "CORTEX_API_KEY": "your_api_key_here"
      }
    }
  }
}`;

const claudeCodeSnippet = `claude mcp add cortex -- npx -y @cortex/mcp-server
export CORTEX_BASE_URL="http://localhost:8000"
export CORTEX_API_KEY="your_api_key_here"`;

const skills = [
  {
    name: "Setup",
    description: "Deploy and configure Cortex Library with 50+ environment variables",
  },
  {
    name: "Auth",
    description: "API key management with four permission tiers",
  },
  {
    name: "Upload",
    description: "Process PDF, DOCX, XLSX, PPTX, HTML, images, audio, and LaTeX",
  },
  {
    name: "Search",
    description: "Hybrid search: vector, keyword, and graph traversal",
  },
  {
    name: "Ask",
    description: "RAG Q&A with streaming, multi-step reasoning, and deep research",
  },
  {
    name: "Graph",
    description: "Knowledge graph operations with 10 entity types and multi-hop traversal",
  },
  {
    name: "Collections",
    description: "Scoped knowledge graphs organized by team or project",
  },
  {
    name: "Communities",
    description: "Auto-detected entity clusters via Louvain algorithm",
  },
  {
    name: "MCP",
    description: "MCP server configuration and client setup guides",
  },
  {
    name: "Integration",
    description: "LangChain, CrewAI, AutoGen, LangGraph, ElizaOS, and more",
  },
  {
    name: "Apps",
    description: "YouTube Importer, Web Crawler, Notion Sync, Slack Archive, and more",
  },
];

/* ---------------------------------------------------------------------------
   Animation Variants
   --------------------------------------------------------------------------- */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

/* ---------------------------------------------------------------------------
   FAQ Accordion Component
   --------------------------------------------------------------------------- */

function MCPFaq({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <div className="divide-y divide-border">
      {items.map((faq, index) => (
        <div key={index} className="py-6">
          <button
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
            className="flex items-start justify-between w-full text-left gap-4"
          >
            <span className="text-lg font-semibold text-foreground pr-4">
              {faq.question}
            </span>
            <span className="shrink-0 mt-1">
              {openIndex === index ? (
                <Minus
                  className="h-[18px] w-[18px] text-accent"
                  strokeWidth={1.5}
                />
              ) : (
                <Plus
                  className="h-[18px] w-[18px] text-muted-foreground"
                  strokeWidth={1.5}
                />
              )}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="overflow-hidden"
              >
                <p className="pt-4 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Code Block Component
   --------------------------------------------------------------------------- */

function CodeBlock({
  title,
  code,
  language = "json",
}: {
  title: string;
  code: string;
  language?: string;
}) {
  return (
    <div className="border border-border bg-muted">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-background">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-border" />
          <div className="w-2.5 h-2.5 rounded-full bg-border" />
          <div className="w-2.5 h-2.5 rounded-full bg-border" />
        </div>
        <span className="text-xs font-mono text-muted-foreground">{title}</span>
      </div>
      <pre className="p-5 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto whitespace-pre-wrap">
        {code.split("\n").map((line, i) => {
          const isKey = line.match(/^\s*"(\w+)":/);
          const isString = line.match(/:\s*"([^"]+)"/);
          const isComment = line.startsWith("#") || line.startsWith("//");
          const isCommand =
            line.startsWith("claude ") ||
            line.startsWith("export ") ||
            line.startsWith("npx ");
          return (
            <span key={i}>
              {isComment ? (
                <span className="text-muted-foreground/60">{line}</span>
              ) : isCommand ? (
                <span className="text-accent">{line}</span>
              ) : isKey ? (
                <span>
                  <span className="text-foreground">
                    {line.slice(0, line.indexOf(":") + 1)}
                  </span>
                  <span>
                    {isString ? (
                      <>
                        {line.slice(line.indexOf(":") + 1, line.indexOf('"', line.indexOf(":")))}
                        <span className="text-accent">
                          {line.slice(line.indexOf('"', line.indexOf(":")))}
                        </span>
                      </>
                    ) : (
                      line.slice(line.indexOf(":") + 1)
                    )}
                  </span>
                </span>
              ) : (
                <span>{line}</span>
              )}
              {"\n"}
            </span>
          );
        })}
      </pre>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Page Component
   --------------------------------------------------------------------------- */

export default function MCPPage() {
  return (
    <>
      <FAQJsonLd faqs={faqs} />
      <HowToJsonLd
        name="How to connect AI agents to Cortex via MCP"
        description="Set up the Cortex MCP server to give any MCP-compatible AI client direct access to your organization's knowledge graph."
        steps={setupSteps}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Hero */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-3xl">
            <motion.span
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="w-8 h-px bg-accent" />
              MCP Server
            </motion.span>
            <motion.h1
              className="text-display-sm md:text-display lg:text-display-lg text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Give every AI agent
              <br />
              <span className="text-muted-foreground">
                organizational memory
              </span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              The Cortex MCP server implements the Model Context Protocol
              standard to give AI agents direct, queryable access to your
              organization&apos;s knowledge graph. Instead of scraping web pages
              or relying on pre-trained knowledge, agents connect to Cortex via
              MCP and can search documents, traverse entity relationships, and
              retrieve cited answers in real time. Available as an open-source
              package at{" "}
              <a
                href="https://github.com/mocaOS/cortex-mcp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                github.com/mocaOS/cortex-mcp
              </a>
              , the server works with any MCP-compatible client including Claude
              Desktop, Cursor, Windsurf, and custom agent frameworks.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* TL;DR */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-b border-border">
        <div className="section-container py-10 md:py-14">
          <motion.div
            className="border-l-2 border-accent pl-6 max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="italic text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground not-italic">
                TL;DR:
              </span>{" "}
              Install <code className="font-mono text-accent not-italic">@cortex/mcp-server</code> via
              npx, point it at your Cortex instance, and every MCP-compatible AI
              client gains nine tools for searching, querying, and traversing
              your organization&apos;s knowledge graph. No SDK, no HTTP
              configuration, no port forwarding &mdash; the server communicates
              via stdio.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* What is MCP? */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                <span className="w-8 h-px bg-accent" />
                Protocol
              </span>
              <h2 className="text-display-sm md:text-display text-foreground mb-6">
                What is MCP?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The Model Context Protocol (MCP) is an open standard that
                defines how AI applications connect to external data sources and
                tools. Originally created by Anthropic and now broadly adopted,
                MCP provides a universal interface so that any compatible client
                can discover and invoke external capabilities without bespoke
                integration work.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Think of MCP as USB for AI agents. Just as USB lets any
                peripheral work with any computer, MCP lets any data source work
                with any AI client. The protocol uses JSON-RPC over stdio
                &mdash; no ports to expose, no HTTP servers to manage, no
                authentication headers to configure on the client side.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When an MCP client starts, it discovers which tools and
                resources the server provides. The client can then invoke those
                tools on behalf of the user or the AI model, passing structured
                parameters and receiving structured results. This is how the
                Cortex MCP server works: it exposes nine tools that let any
                connected agent search, query, and traverse your knowledge graph.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="border border-border p-8 bg-background h-full">
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-8">
                  How MCP works
                </h3>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 border border-accent/40 flex items-center justify-center">
                      <span className="text-sm font-mono text-accent">1</span>
                    </div>
                    <div>
                      <p className="text-foreground font-semibold mb-1">
                        Client connects
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Your AI client (Claude Desktop, Cursor, etc.) launches
                        the MCP server process and connects via stdio.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 border border-accent/40 flex items-center justify-center">
                      <span className="text-sm font-mono text-accent">2</span>
                    </div>
                    <div>
                      <p className="text-foreground font-semibold mb-1">
                        Tools discovered
                      </p>
                      <p className="text-sm text-muted-foreground">
                        The server advertises its tools (search, ask, list
                        documents, etc.) and the client registers them.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 border border-accent/40 flex items-center justify-center">
                      <span className="text-sm font-mono text-accent">3</span>
                    </div>
                    <div>
                      <p className="text-foreground font-semibold mb-1">
                        Agent invokes tools
                      </p>
                      <p className="text-sm text-muted-foreground">
                        When the AI model needs organizational context, it calls
                        the appropriate tool with structured parameters.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 border border-accent/40 flex items-center justify-center">
                      <span className="text-sm font-mono text-accent">4</span>
                    </div>
                    <div>
                      <p className="text-foreground font-semibold mb-1">
                        Real-time results
                      </p>
                      <p className="text-sm text-muted-foreground">
                        The server queries your Cortex knowledge base and
                        returns cited, structured data to the model.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* What the Cortex MCP Server Does */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-4xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Capabilities
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              What the Cortex
              <br />
              <span className="text-muted-foreground">MCP server does</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              The server exposes nine tools and one resource to any
              MCP-compatible client. Each tool maps to a core Cortex capability
              &mdash; search, Q&amp;A, document management, knowledge graph
              traversal, and analytics. The server communicates via stdio using
              JSON-RPC, so there are no ports to expose.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {mcpTools.map((tool) => (
              <motion.div
                key={tool.name}
                className="bg-background p-6"
                variants={itemVariants}
              >
                <div className="flex items-start gap-4 mb-3">
                  <tool.icon
                    className="h-5 w-5 text-accent shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <code className="text-sm font-mono text-foreground font-semibold">
                    {tool.name}
                  </code>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  {tool.description}
                </p>
                <p className="text-xs font-mono text-muted-foreground/60">
                  Params: {tool.params}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Resource callout */}
          <motion.div
            className="mt-8 p-6 border border-accent/30 bg-accent/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-foreground text-sm leading-relaxed">
              <span className="text-accent font-semibold">
                Plus one MCP resource:
              </span>{" "}
              <code className="font-mono text-accent">cortex://stats</code>{" "}
              provides live knowledge base statistics in JSON format &mdash;
              document count, entity count, relationship count, and processing
              status &mdash; available to any connected client.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* How to Get Started */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-4xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Setup
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              How to get started
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              The Cortex MCP server is distributed as an npm package. No
              installation is required &mdash;{" "}
              <code className="font-mono text-accent">npx</code> downloads and
              runs it on demand. You need two environment variables: the URL of
              your Cortex Library instance and an API key with at least{" "}
              <code className="font-mono text-accent">read</code> permission.
            </p>
          </div>

          {/* Steps */}
          <motion.div
            className="grid lg:grid-cols-4 gap-8 mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {setupSteps.map((step, i) => (
              <motion.div key={i} className="relative" variants={itemVariants}>
                <div className="text-6xl font-bold tracking-tighter text-border mb-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Config snippets */}
          <div className="grid lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
            >
              <CodeBlock
                title="claude_desktop_config.json / .cursor/mcp.json / .windsurf/mcp.json"
                code={configSnippet}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <CodeBlock
                title="Claude Code (CLI)"
                code={claudeCodeSnippet}
                language="bash"
              />
              <div className="mt-8 border border-border p-6 bg-background">
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-4">
                  Environment Variables
                </h3>
                <div className="space-y-4">
                  <div>
                    <code className="text-sm font-mono text-accent">
                      CORTEX_BASE_URL
                    </code>
                    <span className="text-xs text-muted-foreground ml-2">
                      Required
                    </span>
                    <p className="text-sm text-muted-foreground mt-1">
                      Full URL to your Cortex Library instance (e.g.,
                      http://localhost:8000)
                    </p>
                  </div>
                  <div>
                    <code className="text-sm font-mono text-accent">
                      CORTEX_API_KEY
                    </code>
                    <span className="text-xs text-muted-foreground ml-2">
                      Required
                    </span>
                    <p className="text-sm text-muted-foreground mt-1">
                      API key with minimum{" "}
                      <code className="font-mono">read</code> permission. Use{" "}
                      <code className="font-mono">manage</code> for upload
                      capabilities.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Supported clients */}
          <motion.div
            className="mt-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              Tested MCP Clients
            </p>
            <div className="flex flex-wrap gap-2">
              {clients.map((c) => (
                <motion.span
                  key={c.name}
                  className={`text-sm font-mono px-3 py-1 border ${
                    c.status === "supported"
                      ? "border-accent/40 text-accent bg-accent/5"
                      : "border-border text-muted-foreground border-dashed"
                  }`}
                  variants={itemVariants}
                >
                  {c.name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Skills Hub Integration */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-b border-border bg-muted">
        <div className="section-container py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                <span className="w-8 h-px bg-accent" />
                Skills Hub
              </span>
              <h2 className="text-display-sm md:text-display text-foreground mb-6">
                Skills Hub
                <br />
                <span className="text-muted-foreground">integration</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The MCP server gives agents access to your knowledge base. The{" "}
                <a
                  href="https://cortexskills.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Cortex Skills Hub
                </a>{" "}
                goes further: it teaches agents how to use every part of the
                Cortex ecosystem. Skills are curated Markdown files that agents
                fetch on demand via HTTP &mdash; living documentation that
                serves as ground-truth API knowledge.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Each skill covers a specific capability &mdash; document upload,
                hybrid search, knowledge graph operations, community detection,
                and more. An agent can fetch{" "}
                <code className="font-mono text-accent">
                  cortexskills.org/search/SKILL.md
                </code>{" "}
                to learn search parameters, or{" "}
                <code className="font-mono text-accent">
                  cortexskills.org/graph/SKILL.md
                </code>{" "}
                to learn entity traversal patterns. The skills evolve as the
                platform evolves &mdash; agents always get current documentation.
              </p>
              <ButtonLink
                href="https://cortexskills.org"
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="default"
              >
                Browse Skills Hub
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="border border-border bg-background p-6">
                <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground mb-6">
                  Available Skills
                </h3>
                <div className="space-y-3">
                  {skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-start gap-4 py-3 border-b border-border last:border-0"
                    >
                      <code className="text-sm font-mono text-accent shrink-0 w-28">
                        {skill.name}
                      </code>
                      <p className="text-sm text-muted-foreground">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Why MCP Matters */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="max-w-4xl mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              <span className="w-8 h-px bg-accent" />
              Why It Matters
            </span>
            <h2 className="text-display-sm md:text-display text-foreground mb-4">
              Why MCP matters
              <br />
              <span className="text-muted-foreground">for agent memory</span>
            </h2>
          </div>

          <motion.div
            className="grid md:grid-cols-2 gap-px bg-border border border-border"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div className="bg-background p-8" variants={itemVariants}>
              <Zap
                className="h-6 w-6 text-accent mb-4"
                strokeWidth={1.5}
              />
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Real-time organizational knowledge
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Agents query your live knowledge graph, not stale training data.
                When a document is uploaded or an entity relationship changes,
                every connected agent sees the update immediately. No
                retraining, no cache invalidation, no deployment.
              </p>
            </motion.div>

            <motion.div className="bg-background p-8" variants={itemVariants}>
              <Shield
                className="h-6 w-6 text-accent mb-4"
                strokeWidth={1.5}
              />
              <h3 className="text-lg font-semibold text-foreground mb-3">
                No web scraping required
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                MCP provides direct, structured data access. Agents don&apos;t
                need to scrape web pages, parse HTML, or navigate
                authentication flows. They call tools with typed parameters and
                receive structured JSON responses with source citations.
              </p>
            </motion.div>

            <motion.div className="bg-background p-8" variants={itemVariants}>
              <GitBranch
                className="h-6 w-6 text-accent mb-4"
                strokeWidth={1.5}
              />
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Agent-to-agent knowledge sharing
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Multiple agents can query the same knowledge graph
                simultaneously. Your Claude Desktop session, your Cursor
                workspace, and your custom agent framework all share a single
                source of truth &mdash; organizational knowledge is consistent
                across every AI tool in your stack.
              </p>
            </motion.div>

            <motion.div className="bg-background p-8" variants={itemVariants}>
              <Globe
                className="h-6 w-6 text-accent mb-4"
                strokeWidth={1.5}
              />
              <h3 className="text-lg font-semibold text-foreground mb-3">
                Standardized protocol, zero lock-in
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                MCP is an open standard. Any current or future client that
                implements the protocol will work with the Cortex server without
                modification. No proprietary plugins, no vendor-specific SDKs,
                no middleware. The protocol is the integration layer.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FAQ */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-b border-border">
        <div className="section-container py-20 md:py-28">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                <span className="w-8 h-px bg-accent" />
                FAQ
              </span>
              <h2 className="text-display-sm text-foreground mb-4">
                Frequently asked questions
              </h2>
              <p className="text-muted-foreground">
                Common questions about the Cortex MCP server, the Model Context
                Protocol, and agent integration.
              </p>
            </div>
            <div className="lg:col-span-3">
              <MCPFaq items={faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CTA */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-foreground text-background">
        <div className="section-container py-20 md:py-28 text-center">
          <h2 className="text-display-sm text-background mb-6">
            Connect your agents to what your organization knows
          </h2>
          <p className="text-lg text-background/70 mb-8 max-w-xl mx-auto">
            The Cortex MCP server is open source. Set it up in minutes, or
            explore the Skills Hub to teach your agents even more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
            <ButtonLink
              href="https://github.com/mocaOS/cortex-mcp"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              GitHub Repo
              <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="https://cortexskills.org"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              Skills Hub
              <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink
              href="https://cortexskills.org/mcp/SKILL.md"
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              MCP Documentation
            </ButtonLink>
            <ButtonLink
              href="/#waitlist"
              variant="ghost"
              size="lg"
              className="text-background/70 hover:text-background"
            >
              Join Waitlist
            </ButtonLink>
          </div>

          {/* Timestamp */}
          <p className="mt-12 text-xs font-mono text-background/40">
            Last updated: March 2026
          </p>
        </div>
      </section>
    </>
  );
}
