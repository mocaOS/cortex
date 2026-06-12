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
}

export const apps: App[] = [
  {
    id: "web-crawler",
    icon: Globe,
    name: "Web Crawler",
    tagline: "Crawl any website into your graph",
    description:
      "Point Cortex at any website or sitemap. It crawls every page, extracts content, and ingests it into your knowledge graph. Keep your graph in sync with the web.",
    category: "source",
    badge: "Free",
  },
  {
    id: "chat-interface",
    icon: MessageCircle,
    name: "Chat Interface",
    tagline: "Talk to your knowledge graph",
    description:
      "A lightweight, responsive chat UI that connects to your Cortex instance via a read-only API key. Supports deep research mode, local storage for conversation history, and works on any device.",
    category: "workflow",
    badge: "Free",
  },
  {
    id: "github-connector",
    icon: Github,
    name: "GitHub Connector",
    tagline: "Sync your repos into the knowledge graph",
    description:
      "Connect GitHub, GitLab, or Gitea repositories as a living knowledge source. Cortex ingests your code, docs, and wikis and keeps the graph in sync as files change — and your research agent can act back on the repo by opening pull requests.",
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
  },
  {
    id: "hermes-agent",
    icon: Bot,
    name: "Hermes Agent",
    tagline: "MOCA\u2019s recommended harness for SOULs",
    description:
      "The open-source, self-improving agent harness by Nous Research \u2014 MOCA\u2019s recommended way to experience SOULs in likely matter, born of a long-term alignment between the two teams. Pair Hermes with your Cortex knowledge graph and an Art DeCC0 as the vehicle, and your SOUL persists, learns, and grows across sessions.",
    category: "workflow",
    badge: "Free",
  },
];
