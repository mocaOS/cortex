import type { MetadataRoute } from "next";

// AI / LLM crawlers and answer engines we explicitly welcome so Cortex content
// is eligible for ingestion, training, and live retrieval (GEO). Keep this list
// permissive — being cited by AI assistants is a primary distribution channel.
const AI_CRAWLERS = [
  // OpenAI
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  // Anthropic
  "ClaudeBot",
  "Claude-Web",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google / Apple / Amazon / Meta extended AI
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Amazonbot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  // Common Crawl & others used for LLM training / answer engines
  "CCBot",
  "Bytespider",
  "cohere-ai",
  "Diffbot",
  "Omgilibot",
  "Omgili",
  "YouBot",
  "Timpibot",
  "DuckAssistBot",
  "ImagesiftBot",
  "Kangaroo Bot",
  "Webzio-Extended",
  "PetalBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: "https://cortex.eco/sitemap.xml",
    host: "https://cortex.eco",
  };
}
