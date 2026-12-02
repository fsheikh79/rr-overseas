# RR OVERSEAS: Static Showcase

Client demo site for RR Overseas (WRAQAH brand). Next.js App Router, TypeScript,
Tailwind CSS v4, Zustand, Framer Motion. No database, no environment variables.
Project rules live in [CLAUDE.md](./CLAUDE.md).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint       # ESLint
npm run format     # Prettier
```

- Content: `/data/*.ts`, read only through `/lib/data.ts`.
- Site settings (contact info, WhatsApp, optional Formspree URL): `/config/site.ts`.
- Images: `/public/images`. Run `python3 scripts/generate-placeholders.py` to
  create labelled placeholders for any image referenced in `/data` that is
  missing (existing files are never overwritten).
- Reference design: put it at `/reference/design.png`.
- Vercel: import the repo as a standard Next.js project; no environment variables needed.
