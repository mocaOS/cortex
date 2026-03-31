import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "MCP Server - Cortex",
  description:
    "Connect any AI agent to your organization's knowledge graph via the Model Context Protocol. The Cortex MCP server gives agents like Claude, ChatGPT, and custom builds direct access to institutional memory — no web scraping required.",
  openGraph: {
    title: "MCP Server - Cortex",
    description:
      "Connect any AI agent to your organization's knowledge graph via the Model Context Protocol. Direct access to institutional memory — no web scraping required.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MCP Server - Cortex",
    description:
      "Connect any AI agent to your organization's knowledge graph via the Model Context Protocol.",
  },
};

export default function MCPLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://cortex.so" },
          { name: "MCP Server", url: "https://cortex.so/mcp" },
        ]}
      />
      {children}
    </>
  );
}
