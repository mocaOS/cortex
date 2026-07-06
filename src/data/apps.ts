import {
  Youtube,
  Globe,
  MessageCircle,
  Github,
  Bot,
} from "lucide-react";

export interface App {
  id: string;
  icon: typeof Youtube;
  name: string;
  tagline: string;
  description: string;
  category: "source" | "workflow";
  badge: "Free" | "Premium";
  /** Not yet available — renders a "Coming Soon" badge and marks the app as unreleased. */
  comingSoon?: boolean;
}

export const apps: App[] = [
  {
    id: "web-crawler",
    icon: Globe,
    name: "Web Import",
    tagline: "Built in: harvest the web into your graph",
    description:
      "Paste URLs or discover links from any page, and Cortex harvests them into clean markdown — then chunks, embeds, and runs entity extraction just like an upload. Built in and powered by crawl4ai.",
    category: "source",
    badge: "Free",
  },
  {
    id: "chat-interface",
    icon: MessageCircle,
    name: "Cortex Chat",
    tagline: "A multi-user chat app for your whole team",
    description:
      "The multi-tenant chat app for Cortex. As an admin, provision an account for each team member and assign them to a group scoped to the collections they should see. Every conversation is saved to their own history and follows them across devices, with answers grounded in your knowledge graph — deep research mode, streaming, and inline citations included. No agent to build.",
    category: "workflow",
    badge: "Free",
  },
  {
    id: "github-connector",
    icon: Github,
    name: "Git Integration",
    tagline: "Built in: sync your repos into the graph",
    description:
      "Connect GitHub, GitLab, or Gitea repositories as a living knowledge source. Cortex ingests your code, docs, and wikis and keeps the graph in sync as files change — and your research agent can act back on the repo by opening pull requests. Built in, with incremental sync.",
    category: "source",
    badge: "Free",
  },
  {
    id: "youtube-importer",
    icon: Youtube,
    name: "Youtube Importer",
    tagline: "Turn any channel into searchable knowledge",
    description:
      "Paste a YouTube channel URL and Cortex transcribes every video, converts them to structured markdown, and feeds them into your knowledge graph via API. Hours of video become queryable knowledge in minutes.",
    category: "source",
    badge: "Premium",
    comingSoon: true,
  },
  {
    id: "hermes-agent",
    icon: Bot,
    name: "Hermes Agent",
    tagline: "The recommended agent harness for Cortex",
    description:
      "The open-source, self-improving agent harness by Nous Research \u2014 our recommended way to run agents on top of Cortex. Drop in the Cortex skill and Hermes gains your knowledge graph as memory, so it persists, learns, and grows across sessions.",
    category: "workflow",
    badge: "Free",
  },
];
