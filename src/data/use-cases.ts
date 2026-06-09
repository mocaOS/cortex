import {
  Bot,
  Headphones,
  Users,
  BookOpen,
  Network,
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
    id: "sofia",
    name: "Sofia",
    role: "Head of Customer Support",
    company: "developer tools company",
    icon: Headphones,
    story: {
      moment:
        "A customer asks your support bot how to set up a new integration. It confidently walks them through the old flow — the one you redesigned three months ago — and they end up stuck on a screen that no longer exists.",
      frustration:
        "You updated the docs. You shipped the changelog. But the bot was trained on an old snapshot, so it keeps giving answers that used to be right. Every product update quietly breaks support.",
      withCortex:
        "Cortex connects your support agent to your live docs. Update a help article and every agent knows instantly — so the bot gives the current steps and links the exact doc it pulled them from. One source of truth, always current.",
    },
    capabilities: ["Always-current docs", "Answers with sources", "One source of truth"],
  },
  {
    id: "james",
    name: "James",
    role: "Sales Rep",
    company: "B2B SaaS company, started 3 weeks ago",
    icon: Users,
    story: {
      moment:
        "It’s James’s first big demo. The rep who closed most of the deals left last month — and everything she knew about which objections to expect and which stories land left with her. James has a generic script and a CRM full of “good call” notes.",
      frustration:
        "The team’s best sales knowledge lived in one person’s head. Every new hire starts from scratch, and getting up to speed takes months.",
      withCortex:
        "James asks his agent, “How do we win against Competitor X in fintech?” and gets the real answer — the pitch that closed similar deals and the objections that came up — pulled straight from past call notes and deal reviews. He sells like a veteran on day one.",
    },
    capabilities: ["Learns from call notes", "Competitive answers", "Faster ramp-up"],
  },
  {
    id: "sam",
    name: "Sam",
    role: "Founder & Builder",
    company: "AI product, small team",
    icon: Network,
    story: {
      moment:
        "Sam’s product runs five AI agents. One spends 40 minutes researching competitor pricing — then the next agent runs the exact same research, because it has no idea the first one already did it. Everything is slow and expensive.",
      frustration:
        "Each agent works alone with no shared memory. Sam tried gluing together caches and a vector database, but the agents still can’t see what the others already figured out.",
      withCortex:
        "Sam points all five agents at one shared Cortex graph. The first agent writes what it finds; the rest read it before doing any work. No duplicated effort, and she can trace which agent contributed which fact. Costs drop, answers come back instantly.",
    },
    capabilities: ["Shared memory for every agent", "No duplicated work", "See who found what"],
  },
  {
    id: "alex",
    name: "Alex",
    role: "Product Manager",
    company: "growth-stage startup",
    icon: BookOpen,
    story: {
      moment:
        "In a planning meeting, the team proposes a new pricing experiment. Alex half-remembers trying something like it last year — but can’t recall what happened, and everyone who ran it has moved on. He greenlights it anyway.",
      frustration:
        "Two sprints later he realizes they repeated a mistake the company already made. The results were sitting in an old doc nobody thought to check.",
      withCortex:
        "Alex asks, “What happened last time we tested this pricing?” and gets the old experiment back — what was tried, the numbers, and the recommendation to do it differently. The team skips the dead end and starts from what already worked.",
    },
    capabilities: ["Remembers past decisions", "Connects results over time", "Stop repeating mistakes"],
  },
];
