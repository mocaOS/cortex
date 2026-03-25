import {
  Youtube,
  Globe,
  MessageCircle,
  BarChart3,
  Code,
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
    id: "youtube-importer",
    icon: Youtube,
    name: "YouTube Channel Importer",
    tagline: "Turn any channel into searchable knowledge",
    description:
      "Paste a YouTube channel URL and Cortex transcribes every video, converts them to structured markdown, and feeds them into your knowledge graph via API. Hours of video become queryable knowledge in minutes.",
    category: "source",
    badge: "Premium",
  },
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
    id: "research-dashboard",
    icon: BarChart3,
    name: "Research Dashboard",
    tagline: "Visualize your knowledge graph",
    description:
      "A visual interface for exploring entities, relationships, and clusters in your graph. Map connections, spot patterns, and navigate your knowledge spatially.",
    category: "workflow",
    badge: "Free",
  },
  {
    id: "api-playground",
    icon: Code,
    name: "API Playground",
    tagline: "Test, prototype, and integrate faster",
    description:
      "Test queries, inspect results, and prototype integrations directly in your browser. Build confidence in your API calls before writing a single line of code.",
    category: "workflow",
    badge: "Free",
  },
];
