# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Marketing website for **Cortex**, a knowledge graph / agent-memory platform. This is a content-heavy, SEO-focused Next.js 15 site — not a product application. There is no backend, no database, and no test suite.

## Commands

```bash
npm run dev      # Dev server on http://localhost:3000
npm run build    # Production build
npm start        # Run production build
npm run lint     # ESLint (eslint-config-next, core-web-vitals + typescript)
```

Production URL is `https://cortex.eco` — it's hard-coded in `src/app/sitemap.ts` and `src/components/seo/json-ld.tsx`. Update both if the canonical domain changes.

## Stack

- **Next.js 16 (App Router)**, React 19, TypeScript strict
- **Tailwind CSS v4** — configured via `@theme inline` in [src/app/globals.css](src/app/globals.css). There is **no** `tailwind.config.js` — all tokens (colors, tracking, leading, easing) are CSS variables in `globals.css`.
- **Framer Motion** for animations, **Lucide React** for icons
- Path alias `@/*` → `src/*`

## Architecture

### Page structure: the `layout.tsx` + `page.tsx` split

Every route follows the same pattern because of a React Server vs Client constraint:

- `layout.tsx` — **server component**. Exports `metadata` (title/OG tags) and renders route-specific JSON-LD (`BreadcrumbJsonLd`, `FAQJsonLd`, etc.).
- `page.tsx` — often `"use client"` because pages use Framer Motion. `metadata` cannot be exported from a client component, which is why it lives in `layout.tsx`.
- For pages with heavy client logic (`about`, `contact`), the `page.tsx` is a server component that simply renders a `*-content.tsx` client component. This keeps `metadata` export available on the page itself.

When adding a new route, copy this split — do not put `metadata` in a `"use client"` file.

### Content vs. presentation

Structured content (personas, pricing tiers, features, apps, FAQs) lives in [src/data/](src/data/) as typed TS exports. Section components in [src/components/sections/](src/components/sections/) import and render that data. Treat `src/data/` as the editorial source of truth — prefer editing data over hardcoding copy inside components.

### SEO layer

This site is heavily optimized for AI crawlers and search (GEO — Generative Engine Optimization):

- **`pageMetadata()` in [src/lib/seo.ts](src/lib/seo.ts) is the canonical way to build a route's `Metadata`.** It emits the canonical URL, Open Graph (sized image + `siteName` + `url`) and the Twitter card from one input. Each route passes its own 1920×1080 hero (`/Background_0X.jpg`) as `image` so the social preview matches the page hero and renders as a large card; omit `image` only to fall back to the square `/social-prev.jpg`. The root layout adds `metadataBase` so relative `path`/`image` values resolve to absolute URLs. Do not hand-write `openGraph`/`twitter`/`alternates` blocks per route — call the helper.
- [src/components/seo/json-ld.tsx](src/components/seo/json-ld.tsx) exports reusable JSON-LD components: `OrganizationJsonLd`, `WebSiteJsonLd`, `SoftwareApplicationJsonLd`, `FAQJsonLd`, `ProductJsonLd`, `BreadcrumbJsonLd`, `HowToJsonLd`. Attach the relevant ones from a route's `layout.tsx`. Org/WebSite/SoftwareApplication share `@id` anchors so crawlers link them into one entity graph.
- [src/app/robots.ts](src/app/robots.ts) **explicitly allows** GPTBot, ClaudeBot, PerplexityBot, anthropic-ai, Google-Extended, etc. Don't disallow these without a very specific reason.
- [src/app/sitemap.ts](src/app/sitemap.ts) is a hand-maintained allowlist — **add new routes here** when you create them.
- [public/llms.txt](public/llms.txt) is a plain-text summary for LLM crawlers. Keep it in sync with major product changes.

### Design system

Design tokens are enforced through CSS variables, not Tailwind config:

- Dark mode is the default and only mode (`<html className="dark">` in [src/app/layout.tsx](src/app/layout.tsx))
- **Accent color** `#ff9500` (orange) — use `text-accent`, `bg-accent`, `border-accent`
- **Border radius is 0px everywhere** (`--radius: 0px`). Sharp edges are deliberate — don't add `rounded-*` utilities unless you have a specific reason
- Typography utilities `.text-display-xl/lg/-/sm` in globals.css for clamp-scaled headlines
- Transitions are fast (150–200ms) via `--animate-duration-fast/normal`
- Fonts: Inter (sans) + JetBrains Mono (mono/eyebrow labels), loaded via `next/font/google` in root layout
- `cn()` utility ([src/lib/utils.ts](src/lib/utils.ts)) = `clsx` + `tailwind-merge` — use it for any conditional className

### UI primitives

[src/components/ui/](src/components/ui/) holds the shared primitives (`Button`, `ButtonLink`, `Card`, `Input`, `PageTimestamp`). `Button` and `ButtonLink` are separate components (not `asChild`-based) — pick the right one for button-vs-anchor semantics. Variants: `primary | secondary | ghost | outline`; sizes: `sm | default | lg`.

### Ask Cortex chat

The site has a live chat against a real Cortex backend (the handbook + docs are ingested there): a floating widget mounted in the root layout ([src/components/chat/chat-widget.tsx](src/components/chat/chat-widget.tsx)) and its fullscreen home at `/ask`. Both share one hook ([src/lib/chat/use-cortex-chat.ts](src/lib/chat/use-cortex-chat.ts)) and the same localStorage history (`cortex-chats` + `cortex-active-chat` in [src/lib/chat/history.ts](src/lib/chat/history.ts)), so the widget's fullscreen button continues the same conversation on `/ask`.

- Configure with `CORTEX_API_URL` + `CORTEX_API_KEY` (read-only key, see `.env.example`). The key stays server-side — the browser talks to the SSE proxy at [src/app/api/ask/stream/route.ts](src/app/api/ask/stream/route.ts), which injects `X-API-Key` and requests `Accept-Encoding: identity` so streaming isn't gzip-buffered.
- Both modes stream over SSE; "Deep Research" (`use_agentic: true`) is the default, "Chat" secondary. The opaque `conversation_memory` blob is replayed verbatim each turn and replaced from the `memory_update` event — never construct it client-side.
- `[src_N]` citation markers in answers reference the backend's conversation-stable `sid`s; resolution + square badge rendering lives in [src/components/chat/message-bubble.tsx](src/components/chat/message-bubble.tsx), chat CSS (`.chat-markdown`, `.chat-citation`, `.chat-live-dot`) in `globals.css`.
- Answer-quality flags (Cortex 2026-09-03+): the `done` frame carries `refused: true` when the stream was the prompt-injection safe refusal and `truncated: true` when the writer hit its output-token cap. `askQuestionStream` folds them into `onDone(flags)`, the hook stamps `refused`/`truncated` on the message (persisted with the session), and the bubble shows a neutral notice under the answer. Older backends send no flag — `isRefusalText()` ([src/lib/chat/answer-flags.ts](src/lib/chat/answer-flags.ts)) matches the canned text as a fallback. Mirrors cortex-chat.

## Gotchas

- **The waitlist form is simulated.** [src/components/forms/waitlist-form.tsx](src/components/forms/waitlist-form.tsx) fakes a 600ms delay — there is no `/api/waitlist` endpoint despite what the README implies. If wiring up a real endpoint, replace the `setTimeout` in `handleSubmit`.
- **Smart quotes / em-dashes in copy** are written using Unicode escapes or HTML entities (`’`, `&mdash;`, `&apos;`) to avoid JSX/lint issues. Match the existing style when editing copy.
- `next-env.d.ts` is git-ignored and auto-generated — don't commit it.
