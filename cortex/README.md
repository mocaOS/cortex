# Cortex - The Memory Layer for AI

Marketing website for Cortex, a managed knowledge graph cloud service powered by [MOCA Library](https://github.com/mocaOS/library).

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter, JetBrains Mono

## Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── pricing/           # Pricing page
│   ├── features/          # Features page
│   ├── use-cases/         # Use cases page
│   └── api/
│       └── waitlist/      # Waitlist API endpoint
├── components/
│   ├── ui/                # Design system primitives
│   ├── layout/            # Navbar, Footer
│   ├── sections/          # Page sections
│   └── forms/             # Form components
├── data/                  # Content data files
├── lib/                   # Utilities
└── styles/                # Global CSS
```

## Design System

This site uses the **Bold Typography** design system:

- **Colors**: Dark mode with orange (#FF9500) accent
- **Typography**: Large, bold headlines with tight tracking
- **Layout**: Sharp edges (0px radius), generous whitespace
- **Animation**: Fast, decisive transitions (150-200ms)

## Pages

- `/` - Landing page with hero, features, pricing preview, FAQ
- `/pricing` - Full pricing comparison with FAQ
- `/features` - Detailed feature breakdowns
- `/use-cases` - Use case examples with query/response demos

## Environment Variables

For production, configure:

```bash
# Optional: Email service for waitlist (Resend, Loops, etc.)
RESEND_API_KEY=your-api-key
```

## Deployment

Deploy to Vercel:

```bash
npx vercel
```

Or use the Vercel dashboard for automatic deployments from GitHub.

## License

MIT
