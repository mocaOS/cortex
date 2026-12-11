import {
  Youtube,
  Globe,
  Github,
  Archive,
  Cloud,
  Box,
  HardDrive,
  Landmark,
  Server,
  Triangle,
  Database,
  FileText,
  MessageSquare,
  ListChecks,
  Import,
} from "lucide-react";

/**
 * Built-in connectors that ship with Cortex. Zero dependencies, no plugin
 * runtime — each one reads from the source and writes into the same
 * accountable graph with provenance attached.
 */
export interface Connector {
  id: string;
  icon: typeof Youtube;
  name: string;
  tagline: string;
  description: string;
}

export const connectors: Connector[] = [
  {
    id: "paperless-ngx",
    icon: Archive,
    name: "Paperless-ngx",
    tagline: "Your document archive becomes living knowledge",
    description:
      "Every scanned invoice, contract, and letter flows into the graph with its original document attached, so the graph sees layout, tables, and images — not only OCR text.",
  },
  {
    id: "notion",
    icon: FileText,
    name: "Notion",
    tagline: "Workspaces and databases, kept current",
    description:
      "Pages and databases arrive as structured markdown with their properties intact. Edits update the existing record instead of creating a second copy.",
  },
  {
    id: "slack",
    icon: MessageSquare,
    name: "Slack",
    tagline: "The decisions that only exist in channels",
    description:
      "Selected channels become a searchable record of what the team actually decided, with authorship preserved as asserted_by evidence.",
  },
  {
    id: "linear",
    icon: ListChecks,
    name: "Linear",
    tagline: "Issues, projects, and the reasoning around them",
    description:
      "Issues, comments, and project updates sync as typed records, so agents can trace why a piece of work exists and who asked for it.",
  },
  {
    id: "s3",
    icon: Database,
    name: "S3 / R2",
    tagline: "Object storage as a knowledge source",
    description:
      "Point Cortex at a bucket or prefix and new objects are parsed on arrival. Works with S3-compatible stores including Cloudflare R2.",
  },
  {
    id: "webdav",
    icon: Server,
    name: "WebDAV",
    tagline: "One protocol, dozens of storage providers",
    description:
      "Sync from Nextcloud, ownCloud, Synology, QNAP, Koofr, pCloud, HiDrive, Fastmail, Hetzner, Seafile, rclone, and any other WebDAV server.",
  },
  {
    id: "nextcloud",
    icon: Cloud,
    name: "Nextcloud",
    tagline: "Your Nextcloud folders, always in the graph",
    description:
      "Pick folders and Cortex keeps them in sync on a schedule — new and edited files flow in even with the browser closed.",
  },
  {
    id: "dropbox",
    icon: Box,
    name: "Dropbox",
    tagline: "Selected folders, tracked by change feed",
    description:
      "Connect an account, choose folders, and Dropbox's own change feed tells Cortex exactly what changed since the last run.",
  },
  {
    id: "google-drive",
    icon: Triangle,
    name: "Google Drive",
    tagline: "Share a folder, and it is in the graph",
    description:
      "No OAuth consent screens: the instance gets its own service account and folders are shared with it like a colleague. Docs, Sheets, and Slides arrive as PDFs.",
  },
  {
    id: "onedrive",
    icon: HardDrive,
    name: "OneDrive",
    tagline: "OneDrive folders, tracked by change feed",
    description:
      "Device-code connection, no client secret. Microsoft Graph change feeds keep new and edited files flowing into the graph.",
  },
  {
    id: "sharepoint",
    icon: Landmark,
    name: "SharePoint",
    tagline: "Team libraries without the sign-in circus",
    description:
      "App-only access to exactly the sites an admin grants. No user sign-in, no tenant-wide permissions, no consent screens.",
  },
  {
    id: "youtube",
    icon: Youtube,
    name: "YouTube",
    tagline: "Videos and whole channels, as searchable text",
    description:
      "Paste a video or channel URL and Cortex transcribes, cleans, and files it. Hours of talks and interviews become queryable knowledge.",
  },
  {
    id: "web-crawl",
    icon: Globe,
    name: "Web crawl",
    tagline: "Harvest the web into the graph",
    description:
      "Paste URLs or discover links from a page, and Cortex converts them into clean content with the source URL kept as evidence.",
  },
];

/**
 * Ingestion paths built into the platform itself — no connector to configure.
 */
export interface App {
  id: string;
  icon: typeof Youtube;
  name: string;
  tagline: string;
  description: string;
}

export const builtinSources: App[] = [
  {
    id: "repository-sync",
    icon: Github,
    name: "Repository Sync",
    tagline: "GitHub, GitLab, and Gitea — incremental by default",
    description:
      "Add a repository as a living source. Cortex ingests code, docs, and wikis, then keeps its place between runs so only changed files are processed. Native to the instance, no connector process to deploy.",
  },
  {
    id: "file-parsers",
    icon: FileText,
    name: "File Parsers",
    tagline: "PDF, Office, EPUB, HTML, CSV, JSON/YAML — zero dependencies",
    description:
      "Parsers ship inside the binary. Drop documents in through the API, a connector, or the /ui workbench and Cortex extracts structure, text, and metadata without a Python or Java sidecar.",
  },
  {
    id: "importers",
    icon: Import,
    name: "Memory Importers",
    tagline: "Bring existing memory with you",
    description:
      "Import from COGX, Mem0, Letta, OpenClaw, and OKF. Existing beliefs arrive with their authors and sources attached, so accountability survives the move.",
  },
];
