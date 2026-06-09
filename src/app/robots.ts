import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Bytespider",
          "CCBot",
          "anthropic-ai",
          "cohere-ai",
          "Google-Extended",
        ],
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: "https://cortex.eco/sitemap.xml",
  };
}
