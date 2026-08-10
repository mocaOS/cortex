const SITE_URL = "https://cortex.eco";

const ORGANIZATION = {
  name: "Cortex",
  url: SITE_URL,
  description:
    "Cortex is the memory layer for AI agents — a shared knowledge graph that ingests your documents, channels, and repositories so any agent can read, write, and reason over what your organization knows.",
  sameAs: [
    "https://twitter.com/museumofcrypto",
    "https://github.com/mocaOS",
    "https://museumofcrypto.substack.com/",
  ],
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
      "knowledge graphs",
      "AI agent memory",
      "GraphRAG",
      "retrieval-augmented generation",
      "hybrid search",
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
    parentOrganization: {
      "@type": "Organization",
      name: "Museum of Crypto Art",
      url: "https://museumofcryptoart.com",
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

export function SoftwareApplicationJsonLd({
  offers,
}: {
  offers: Array<{
    name: string;
    price: string;
    priceCurrency?: string;
    description: string;
  }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: ORGANIZATION.name,
    description: ORGANIZATION.description,
    url: ORGANIZATION.url,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web, API",
    offers: offers.map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      price: offer.price,
      priceCurrency: offer.priceCurrency || "USD",
      description: offer.description,
      url: `${SITE_URL}/pricing`,
    })),
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    featureList: [
      "Knowledge graph construction (GraphRAG)",
      "Hybrid search (vector, keyword, graph traversal)",
      "RAG Q&A with citations and deep research mode",
      "Persistent cross-session conversation memory",
      "Bi-directional skill system",
      "100+ REST API endpoints, an official TypeScript SDK (@mocaos/cortex-client), and a native MCP server (npx @mocaos/cortex-mcp)",
      "Outbound webhooks for document and task lifecycle events",
      "One-click app registry (Google Drive, OneDrive, SharePoint, Dropbox, Nextcloud, WebDAV, paperless-ngx, YouTube)",
      "Multi-user team workspace with SSO (OpenID Connect) via Cortex Chat",
      "Pay-per-query monetization via the open x402 standard",
      "Collections and granular access control",
      "Open source (Apache-2.0) with one-command self-hosting",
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

export function ProductJsonLd({
  name,
  description,
  offers,
}: {
  name: string;
  description: string;
  offers: Array<{
    name: string;
    price: string;
    priceCurrency?: string;
    description: string;
  }>;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    brand: {
      "@type": "Organization",
      name: ORGANIZATION.name,
    },
    offers: offers.map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      price: offer.price,
      priceCurrency: offer.priceCurrency || "USD",
      description: offer.description,
      url: `${SITE_URL}/pricing`,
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
