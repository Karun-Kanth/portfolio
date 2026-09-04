# Lanka Karun Kanth — Portfolio

Interactive personal site for a **Cloud & DevOps Architect / Platform Engineering** leader.

## Stack

- React 19 + TypeScript + Vite
- Custom CSS (no UI kit) — control-plane visual language
- Interactive CLI, career pipeline stages, skill topology, expandable projects

## Develop

```bash
npm install
npm run dev
```

## Build & GitHub Pages

```bash
npm run build
npm run deploy
```

`vite.config.ts` sets `base: '/portfolio/'` for `https://karun-kanth.github.io/portfolio/`.

If you use a custom domain or user site (`username.github.io`), change `base` to `'/'`.

## Content

Resume-driven copy lives in `src/data/resume.ts` — edit there to update experience, skills, and projects.
