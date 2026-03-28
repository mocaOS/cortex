import {
  Bot,
  Building2,
  Headphones,
  Users,
  BookOpen,
  Scale,
  Wrench,
  Network,
  Puzzle,
} from "lucide-react";

export interface Persona {
  id: string;
  name: string;
  role: string;
  company: string;
  icon: typeof Bot;
  story: {
    moment: string;
    frustration: string;
    withCortex: string;
  };
  capabilities: string[];
}

export const personas: Persona[] = [
  {
    id: "maya",
    name: "Maya",
    role: "Senior SRE",
    company: "fintech company, 200 engineers",
    icon: Wrench,
    story: {
      moment:
        "3:14am. PagerDuty fires. The payments service is throwing 503s. Maya opens four Confluence spaces, a GitHub wiki, and searches last year's Slack threads. Forty minutes in, a junior engineer finds the answer in an incident postmortem nobody bookmarked.",
      frustration:
        "The knowledge existed. It was written down after the last outage. But it was buried in a doc that didn't surface in search, authored by someone who left six months ago.",
      withCortex:
        "Maya's on-call agent knows the full incident history. She asks: \"Payments 503s — what happened last time?\" and gets the Jan 12 postmortem, the connection pool fix, and the note from the Feb architecture review — cited, linked, in seconds. The institutional memory of every engineer who ever debugged this system is available at 3am.",
    },
    capabilities: [
      "Knowledge graph traversal",
      "Postmortem ingestion",
      "Cited responses",
      "Source attribution",
    ],
  },
  {
    id: "james",
    name: "James",
    role: "Account Executive",
    company: "B2B SaaS company, joined 3 weeks ago",
    icon: Users,
    story: {
      moment:
        "James is prepping for his first enterprise demo. The top rep — the one who closed 60% of enterprise deals — left last month. Her mental model from 300+ calls — which objections kill deals in fintech, which customer stories resonate with healthcare buyers, which competitive angles actually work — is gone. James has a generic battlecard and a CRM full of \"had good call\" notes.",
      frustration:
        "The sales org's collective intelligence lived in one person's head. Every new rep starts from zero. Ramping takes 6 months instead of 6 weeks.",
      withCortex:
        "James asks his sales agent: \"What works against Competitor X in enterprise fintech?\" and gets the actual differentiators that closed Acme Corp, the objection handling that won over their VP of Engineering, and the pricing angle that beat Competitor X's bundling strategy — all sourced from real call transcripts and deal reviews. He's selling with the pattern recognition of a 10-year veteran on day one.",
    },
    capabilities: [
      "Call transcript intelligence",
      "Competitive battlecards",
      "Contextual retrieval by industry/vertical",
    ],
  },
  {
    id: "sofia",
    name: "Sofia",
    role: "Head of Customer Support",
    company: "B2B developer tools, 15-person team",
    icon: Headphones,
    story: {
      moment:
        "A customer tweets that your support bot just confidently walked them through the old API key rotation flow — the one you deprecated in January. The new flow has a 24-hour grace period that prevents data loss. The bot didn't know. The customer almost lost production data.",
      frustration:
        "The docs were updated. The changelog was published. But the support agent's knowledge was stale — trained on a snapshot from November, not the living documentation. Every product update creates a window where support agents are confidently wrong.",
      withCortex:
        "Sofia's support agents read from the live knowledge graph. When the API key docs were updated in January, every agent immediately knew the new flow. The customer asks \"How do I reset my API key?\" and gets the correct 4-step process with the grace period, cited to Section 4.2 of the current docs. One source of truth. Zero confidence drift.",
    },
    capabilities: [
      "Live document sync",
      "Cited responses",
      "Single source of truth",
      "Immediate propagation",
    ],
  },
  {
    id: "dev",
    name: "Dev",
    role: "Staff Engineer",
    company: "Series C startup, AI platform team",
    icon: Network,
    story: {
      moment:
        "Dev's pipeline has five agents. The research agent spends 40 minutes gathering competitor pricing. The analysis agent doesn't know it happened — so it runs the same research again. The summary agent asks for context that the planning agent already produced. Each agent starts from a blank slate. The pipeline costs 3x what it should and takes 5x as long.",
      frustration:
        "There's no shared memory layer. Every agent is an island. Dev has tried stitching together Redis caches, Pinecone indexes, and custom middleware — but there's no way for agents to traverse each other's findings or know what's already been done.",
      withCortex:
        "Dev points all five agents at a shared Cortex knowledge graph. The research agent writes its findings. The analysis agent checks the graph before running — sees the research is done, reads the results, and moves straight to analysis. Run-level attribution means Dev can trace which agent contributed which fact. Pipeline cost drops 60%. \"What did the research agent find on competitor pricing?\" returns the answer in milliseconds, not minutes.",
    },
    capabilities: [
      "Multi-agent shared memory",
      "Run attribution",
      "Collections/namespacing",
      "Duplicate work elimination",
    ],
  },
  {
    id: "rachel",
    name: "Rachel",
    role: "General Counsel",
    company: "mid-market company, small legal team",
    icon: Scale,
    story: {
      moment:
        "The board wants a risk assessment of all vendor contracts with auto-renewal clauses triggering in Q2. Rachel's paralegal has been manually reading contracts for three days. They've found 8 so far. The audit committee meets in two weeks. Rachel knows there are more — but keyword search for \"auto-renewal\" misses the ones that say \"automatic extension\" or \"evergreen provision\" or bury the clause in a referenced exhibit.",
      frustration:
        "Contract intelligence isn't a search problem — it's a traversal problem. The obligation in Exhibit B references a definition in the Master Agreement that cross-references a notice period in the Amendment. No keyword search connects those dots.",
      withCortex:
        "Rachel's legal agent traverses the full contract graph. \"Which vendor contracts have auto-renewal clauses expiring in Q2?\" returns 14 contracts — not 8 — because Cortex followed the cross-references, matched the semantic variations, and calculated the notice period deadlines. Total ARR exposure: $3.2M. Rachel has the board report before lunch.",
    },
    capabilities: [
      "Cross-document traversal",
      "Community detection",
      "Semantic matching",
      "Obligation graph",
      "Citation audit trail",
    ],
  },
  {
    id: "alex",
    name: "Alex",
    role: "Senior Product Manager",
    company: "growth-stage startup, 2 years in",
    icon: BookOpen,
    story: {
      moment:
        "Alex is in a roadmap meeting. Someone proposes a freemium conversion experiment. Three engineers nod. Alex has a vague memory that they tried something similar — maybe Q2 last year? — but can't remember what happened. Nobody else was on the team then. They approve the experiment. Two sprints later, they discover they're repeating the exact same mistake: time-limited trials with a 7% conversion rate, when usage-based triggers hit 18%.",
      frustration:
        "The experiment results are in a Google Doc from Q2 2025. The PM who ran it left. The learnings never made it into any system anyone checks. The organization pays to re-learn lessons it already learned — at the cost of two engineering sprints.",
      withCortex:
        "Alex asks: \"What did we learn the last time we tried freemium?\" and gets the full experiment log — three triggers tested, conversion rates for each, the PM's recommendation to wait for Q1 2026 with refined usage triggers. The graph connects the experiment to the feature outcome to the revenue data. Alex skips the bad approach and starts from the best one.",
    },
    capabilities: [
      "Experiment/decision history",
      "Cross-document connection",
      "Organizational learning preservation",
    ],
  },
  {
    id: "priya",
    name: "Priya",
    role: "Platform Engineering Lead",
    company: "Series B healthtech, 80 engineers",
    icon: Puzzle,
    story: {
      moment:
        "Priya's team runs Cortex as the shared knowledge layer for 12 internal agents. Compliance just mandated that every AI response touching patient data must cite its source and flag potential PHI. Priya's options: write custom retrieval logic for each of the 12 agents — each on a different framework — or find another way. The compliance deadline is in two weeks.",
      frustration:
        "Every agent has its own retrieval pipeline. The Claude Code agent parses documents differently from the LangChain agent. Adding a compliance check means touching 12 codebases, testing 12 integrations, and maintaining 12 divergent implementations. The team built an agent platform, but the agents don't share capabilities — they share nothing but the database.",
      withCortex:
        "Priya writes a single HIPAA compliance skill — a SKILL.md file that teaches Cortex to flag PHI entities, require source citations, and add compliance metadata to every response. She installs it from the command line. Within minutes, all 12 agents — regardless of framework — gain the compliance capability. When the regulation updates, she updates one file. The skill is version-controlled, auditable, and portable. Two weeks of cross-team integration work becomes an afternoon.",
    },
    capabilities: [
      "Skills Hub (agentskills.io)",
      "One-file capability deployment",
      "Framework-agnostic extensibility",
      "Version-controlled compliance",
      "Instant propagation to all agents",
    ],
  },
];
