const SITE_URL = "https://cortex.eco";

const ORGANIZATION = {
  name: "Cortex",
  url: SITE_URL,
  description:
    "Cortex is the open-source institutional memory layer for AI agents from Our Creative Lab, built at the intersection of art and technology. It keeps documents, decisions, and conversations in a living, accountable knowledge graph served from one process over one SQLite file.",
  sameAs: [
    "https://twitter.com/museumofcrypto",
    "https://github.com/mocaOS",
    "https://museumofcrypto.substack.com/",
  ],
};

const CREATIVE_LAB_ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#creative-lab`,
  name: "Our Creative Lab",
  description:
    "Our Creative Lab builds at the intersection of art and technology.",
};

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORGANIZATION.name,
    legalName: "Cortex",
    url: ORGANIZATION.url,
    description: ORGANIZATION.description,
    sameAs: ORGANIZATION.sameAs,
    knowsAbout: [
      "institutional memory",
      "AI agent memory",
      "knowledge graphs",
      "bi-temporal beliefs",
      "Ed25519 provenance",
      "BM25 and vector search",
      "SQLite",
      "agent skills",
      "Model Context Protocol",
      "self-hosted AI infrastructure",
    ],
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: `${SITE_URL}/contact`,
      availableLanguage: ["English"],
    },
  };

  return <JsonLdScript data={data} />;
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: ORGANIZATION.name,
    url: ORGANIZATION.url,
    description: ORGANIZATION.description,
    inLanguage: "en-US",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return <JsonLdScript data={data} />;
}

export function SoftwareApplicationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: ORGANIZATION.name,
    description: ORGANIZATION.description,
    url: ORGANIZATION.url,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Linux, macOS, Windows",
    isAccessibleForFree: true,
    license: "https://www.apache.org/licenses/LICENSE-2.0",
    sameAs: "https://github.com/mocaOS/cortex-app",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description:
        "Open source under Apache-2.0. Self-hosted, no account, no invoices.",
    },
    creator: CREATIVE_LAB_ORGANIZATION,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    featureList: [
      "Accountable knowledge graph with Ed25519-signed immutable evidence",
      "Bi-temporal beliefs with six standings and visible contested claims",
      "Barrier-first crypto-shred forgetting with value-keyed tombstones",
      "Poisoning and prompt-injection defense with untrusted_external quarantine",
      "Modular Tiers A to D over the same SQLite file with no re-indexing",
      "FTS5 Porter BM25, binary/int8/float32 vector index, and typed graph in one process",
      "Native MCP server with eight composable tools over Streamable HTTP and stdio",
      "REST API under /v1/* with TypeScript and Python SDKs",
      "Zero-build /ui Graph Explorer and Curator Workbench",
      "Thirteen built-in zero-dependency connectors plus GitHub, GitLab, and Gitea sync",
      "One-command wiring for Hermes, OpenClaw, Claude Code, OpenCode, and Pi",
      "Open source (Apache-2.0), zero telemetry, no external database server",
    ],
  };

  return <JsonLdScript data={data} />;
}

export function FAQJsonLd({
  faqs,
}: {
  faqs: Array<{ question: string; answer: string }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return <JsonLdScript data={data} />;
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; url: string }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLdScript data={data} />;
}

export function HowToJsonLd({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };

  return <JsonLdScript data={data} />;
}
