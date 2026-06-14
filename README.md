# Manan Aggarwal — Portfolio

A single-page, scroll-based narrative portfolio with a cinematic, spatial visual treatment.
Built with [Astro](https://astro.build) and vanilla TypeScript/CSS — no UI framework, minimal dependencies.

## Design language

- **Spatial scene model** — fixed environment layer + ambient particle field + scrollable content.
- **Restrained palette** — near-black room tone, warm off-white text, desaturated ivory accent. Color encodes meaning (green = available/completed, cyan = delivery, amber = in-progress/awards).
- **Three-role typography** — Cormorant Garamond (display serif), Inter (body sans), JetBrains Mono (metadata/labels).
- **Motion** — staggered hero reveal, pointer parallax, tilt-on-hover cards, custom cursor, reveal-on-scroll, single-RAF particle loop. All effects respect `prefers-reduced-motion`.

## Sections

Hero → About → Core Capabilities → Selected Work → Experience & Education → Contact

## Structure

```
src/
  data/content.ts        # single source of truth for all content
  layouts/Layout.astro   # head, fonts, scene layers, script bootstrap
  components/             # Nav, Hero, About, Skills, Projects, Timeline, Contact
  scripts/motion.ts      # particles, cursor, parallax, tilt, reveal
  styles/global.css      # design system tokens + base styles
```

To update content (roles, projects, skills, achievements), edit `src/data/content.ts`.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Deploy

Configured for Vercel (`vercel.json`). Any static host works — output is in `dist/`.

## Credits

Design direction inspired by the spatial-portfolio pattern; content and implementation for Manan Aggarwal.
