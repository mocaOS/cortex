import {
  Youtube,
  Globe,
  MessageCircle,
  Github,
  Archive,
  Cloud,
  Box,
  HardDrive,
  Landmark,
  Server,
  Triangle,
  GraduationCap,
  Clapperboard,
  Waypoints,
} from "lucide-react";

/**
 * Installable apps from the public Cortex Registry (registry.cortex.eco).
 * These install into a Cortex instance with one click and run inside it —
 * sandboxed, with only the access they declare in their manifest.
 */
export interface RegistryApp {
  id: string;
  icon: typeof Youtube;
  name: string;
  tagline: string;
  description: string;
  repo: string;
}

export const registryApps: RegistryApp[] = [
  {
    id: "nextcloud-sync",
    icon: Cloud,
    name: "Nextcloud Sync",
    tagline: "Your Nextcloud folders, always in the graph",
    description:
      "Pick folders in your Nextcloud and Cortex keeps them in sync — new and edited files flow into your knowledge graph on a schedule, fully automatic, even with the browser closed. Edited files update their existing entry instead of piling up duplicates.",
    repo: "https://github.com/mocaOS/cortex-app-nextcloud",
  },
  {
    id: "dropbox-sync",
    icon: Box,
    name: "Dropbox Sync",
    tagline: "Selected Dropbox folders, synced on a schedule",
    description:
      "Connect your Dropbox account in a minute — no app secret, no server setup — choose folders, and Cortex tracks exactly what changed through Dropbox's own change feed. New and updated documents land in your knowledge graph automatically.",
    repo: "https://github.com/mocaOS/cortex-app-dropbox",
  },
  {
    id: "gdrive-sync",
    icon: Triangle,
    name: "Google Drive Sync",
    tagline: "Share a folder, and it's in the graph",
    description:
      "No OAuth consent screens, no app verification: your instance gets its own service account, and anyone — Workspace or personal Gmail — simply shares Drive folders with its email address, like sharing with a colleague. Regular files sync as-is; Docs, Sheets, and Slides arrive as PDFs.",
    repo: "https://github.com/mocaOS/cortex-app-gdrive",
  },
  {
    id: "onedrive-sync",
    icon: HardDrive,
    name: "OneDrive Sync",
    tagline: "Your OneDrive folders, tracked by change feed",
    description:
      "Connect with a simple device code — no client secret, no redirect servers — and Microsoft Graph's own change feed tells Cortex exactly what changed. New and edited files land in your knowledge graph on a schedule; updated files replace their previous version.",
    repo: "https://github.com/mocaOS/cortex-app-onedrive",
  },
  {
    id: "sharepoint-sync",
    icon: Landmark,
    name: "SharePoint Sync",
    tagline: "Team libraries, without the sign-in circus",
    description:
      "Sync SharePoint document libraries with app-only access to exactly the sites your admin grants — no user sign-in, no consent screens, no tenant-wide permissions. Microsoft Graph's change feeds keep selected libraries and folders flowing into the knowledge graph on a schedule.",
    repo: "https://github.com/mocaOS/cortex-app-sharepoint",
  },
  {
    id: "webdav-sync",
    icon: Server,
    name: "WebDAV Sync",
    tagline: "One app for a whole world of storage",
    description:
      "Sync folders from anything that speaks WebDAV: Nextcloud, ownCloud, Synology and QNAP NAS boxes, Koofr, pCloud, GMX & WEB.DE, Telekom MagentaCLOUD, HiDrive, Infomaniak kDrive, Fastmail, Yandex Disk, Hetzner, Seafile — plus self-hosted servers like rclone and dufs. One protocol, dozens of providers.",
    repo: "https://github.com/mocaOS/cortex-app-webdav",
  },
  {
    id: "paperless-sync",
    icon: Archive,
    name: "Paperless Sync",
    tagline: "Your document archive becomes living knowledge",
    description:
      "Connect your paperless-ngx archive and every scanned invoice, contract, and letter flows into the knowledge graph — on demand or on a schedule. Cortex ingests the full original documents, so the graph sees layout, tables, and images, not just the OCR text.",
    repo: "https://github.com/mocaOS/cortex-app-paperless",
  },
  {
    id: "yt-transcriber",
    icon: Youtube,
    name: "YT Transcriber",
    tagline: "Videos and whole channels, as searchable text",
    description:
      "Paste a video or channel URL and Cortex transcribes, cleans up, and files every video into your knowledge graph. Hours of talks, tutorials, and interviews become queryable knowledge you can ask questions about.",
    repo: "https://github.com/mocaOS/cortex-app-youtube-transcriber",
  },
];

/**
 * Ingestion paths built into the platform itself — no installation needed.
 */
export interface App {
  id: string;
  icon: typeof Youtube;
  name: string;
  tagline: string;
  description: string;
  /** Public source repository, when the app is open source. */
  repo?: string;
  /** Something to try or watch — rendered as a link beside the source. */
  demo?: { href: string; label: string };
  /**
   * Still in beta: self-host today, not yet launched on the Cortex cloud
   * (AaaS) offering. Rendered as a "Beta" badge.
   */
  beta?: boolean;
}

export const builtinApps: App[] = [
  {
    id: "web-crawler",
    icon: Globe,
    name: "Web Import",
    tagline: "Built in: harvest the web into your graph",
    description:
      "Paste URLs or discover links from any page, and Cortex harvests them into clean markdown — then chunks, embeds, and runs entity extraction just like an upload. Built in and powered by crawl4ai.",
  },
  {
    id: "github-connector",
    icon: Github,
    name: "Git Integration",
    tagline: "Built in: sync your repos into the graph",
    description:
      "Connect GitHub, GitLab, or Gitea repositories as a living knowledge source. Cortex ingests your code, docs, and wikis and keeps the graph in sync as files change — and your research agent can act back on the repo by opening pull requests. Built in, with incremental sync.",
  },
];

/**
 * Standalone apps — full applications that live OUTSIDE the Cortex instance
 * (their own deployment, their own users) but connect to it seamlessly
 * through the REST API with scoped keys.
 */
export const standaloneApps: App[] = [
  {
    id: "chat-interface",
    icon: MessageCircle,
    name: "Cortex Chat",
    tagline: "The collaborative AI workspace for your whole team",
    description:
      "The multi-tenant workspace for Cortex. Team members sign in with their own account — provisioned by an admin or straight through your identity provider via single sign-on (OpenID Connect) — and every group is scoped to exactly the collections it should see. Shared projects turn research into teamwork: any member continues any thread, and questions and streaming answers appear live for everyone in the room. Portable SOUL.md personalities tune the assistant per team or project — including a generator that writes one from your own knowledge base — with voice dictation and read-aloud, deep research, and inline citations throughout. No agent to build.",
    repo: "https://github.com/mocaOS/cortex-chat",
    demo: {
      // Public demo instance (shared demo login, chats stay in the browser),
      // connected to the Cortex that indexes the handbook and docs.
      href: "https://chat-support.cortex.eco",
      label: "Try Cortex Chat",
    },
  },
  {
    id: "cortex-explorer",
    icon: Waypoints,
    name: "Cortex Explorer",
    tagline: "Fly through your knowledge graph in 2D and 3D",
    description:
      "Every Cortex builds a knowledge graph — Cortex Explorer makes it something you can see and touch. Drop it in front of any instance with a read-only API key and you get a full-screen force-directed visualization of your entities and relationships: search for anything, click a node for its description, relations, and source documents, and expand outward hop by hop. Switch to 3D and fly through your knowledge with spaceship controls. It ships as a single static bundle that embeds in any iframe, and the whole palette rebrands off one accent color.",
    repo: "https://github.com/mocaOS/cortex-explorer",
    demo: {
      // Live instance on the support Cortex — the same knowledge graph
      // that answers questions on /ask.
      href: "https://explorer.cortex.eco/",
      label: "Try Cortex Explorer",
    },
  },
  {
    id: "cortex-trainings",
    icon: GraduationCap,
    name: "Cortex Trainings",
    tagline: "Turn your knowledge base into interactive courses",
    description:
      "Describe a topic and an audience, and Cortex Trainings researches your knowledge base to write a complete curriculum — levels, scripts, quizzes, every source cited. You approve it as a plain document; only then does production generate cinematic AI video, narrated voiceover, and gamified interactions, delivered as a single HTML file that runs offline on double-click. Upload reference images and your own character and visual style carry through every scene — onboarding, compliance, and product training in about half an hour.",
    repo: "https://github.com/mocaOS/cortex-trainings",
    demo: {
      // A real training, generated about Cortex itself from a Cortex instance.
      href: "/demo/cortex-trainings.html",
      label: "Try a real training",
    },
    beta: true,
  },
  {
    id: "cortex-videogen",
    icon: Clapperboard,
    name: "Cortex Videogen",
    tagline: "Marketing videos, grounded in your knowledge base",
    description:
      "Your knowledge base already holds the substance of a marketing video — Cortex Videogen adds the production. One form in, and it researches your instance for grounded claims, drafts a retention-first storyboard for your approval, then directs AI footage with gapless narration, karaoke subtitles, a color grade, and a CTA end card in your brand accent. Every dollar is quoted before it's spent — a 30-second video runs single-digit dollars — and the finished 16:9 or 9:16 MP4 arrives in about half an hour.",
    repo: "https://github.com/mocaOS/cortex-videogen",
    demo: {
      // Thread of videos generated with Cortex Videogen.
      href: "https://x.com/reneil1337/status/2087501283594735644",
      label: "View a multi-gen video thread",
    },
    beta: true,
  },
];
