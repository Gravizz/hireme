# HireMe — Gravizz Portfolio

Personal portfolio and resume site for **Gravizz**, a full stack developer working on modern web, Industrial IoT and microservices. Live at [gravizz.dev](https://gravizz.dev).

## Features

- Single-page layout: Hero, Projects, Resume (experience, education, filterable skills) and Contact, with a scroll-spy navbar
- Light/dark theme via `next-themes`
- Animations with Framer Motion: typewriter hero, tech marquee, stat counters, timeline, scroll progress bar
- SEO: metadata, JSON-LD structured data, `sitemap.xml`, `robots.txt`, generated Open Graph and Twitter images
- Security headers and long-lived caching for static images (see `next.config.ts`)

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router), React 19 with React Compiler |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4, `clsx`, `tailwind-merge` |
| Animation & icons | Framer Motion, Lucide, React Icons |
| Tooling | ESLint 9 |

## Getting Started

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The page reloads as you edit files.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── app/                  # Routes, layout, SEO files (sitemap, robots, OG/Twitter images)
├── components/
│   ├── navbar/           # Desktop/mobile nav, scroll spy, social links
│   ├── sections/         # Hero, Projects, Resume, Contact
│   └── ui/               # Reusable pieces (marquee, timeline, counters, ...)
├── lib/utils.ts          # `cn` class-name helper
└── utils/
    ├── data.ts           # Skills, projects, experience and education content
    └── dateUtils.ts      # Duration formatting
public/                   # Static assets and web manifest
```

## Customizing Content

- **Resume and projects:** edit the arrays in [`src/utils/data.ts`](src/utils/data.ts) (`skillsData`, `ProjectsData`, `ExperienceData`, `EducationData`).
- **Site name, description, URL and social links:** edit `siteConfig` in [`src/app/layout.tsx`](src/app/layout.tsx).
- **Nav items:** edit [`src/components/navbar/NavItems.ts`](src/components/navbar/NavItems.ts).

## Deployment

The site is a standard Next.js app and deploys to [Vercel](https://vercel.com/new) without extra configuration. Any host that runs `npm run build` and `npm start` also works.
