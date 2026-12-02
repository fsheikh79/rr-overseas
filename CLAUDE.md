# RR OVERSEAS: Project Rules (read before every task)

## What we are building

A polished STATIC SHOWCASE website (client demo) for "RR OVERSEAS"
(tagline: "Beauty • Quality • Global Reach"), an Indian beauty-care exporter
in Bhavnagar, Gujarat, India. Product brand: "WRAQAH".
The reference design is at /reference/design.png. Match its layout, colors,
fonts, spacing and imagery style exactly. Always view it when building UI.

## Project mode

- No database, no auth, no payments, no admin panel.
- Zero environment variables; must build and deploy on Vercel as-is.
- All content lives in typed files under /data/*.ts. Components read data
  ONLY through accessor functions in /lib/data.ts (getProducts(),
  getProductBySlug(), getActiveBanners(), etc.), never raw arrays, so a
  CMS/database can replace the data layer later.
- Forms: Zod + React Hook Form; POST to an optional Formspree URL in
  /config/site.ts, or show a success state if blank. Must work when blank.
- Cart/checkout: UI only, localStorage, with a "Demo mode" note.

## Stack

Next.js 14+ (App Router), TypeScript strict, Tailwind CSS, Framer Motion,
Embla Carousel, lucide-react, next/image (local images in /public/images),
Fuse.js (search), Zod, React Hook Form, Zustand (persisted to localStorage,
SSR/hydration-safe), next/font (Playfair Display, Cormorant Garamond, Lora),
ESLint + Prettier.

## Design tokens (use exactly; define as Tailwind tokens AND CSS variables)

Greens: Forest #0B4A26 | Deep #0F5B31 | Leaf #3FA535 | Fresh Light #CDE6A5 | Pale #F3F8E2
Gold: Primary #C9A227 | Light #E2C35A | Dark #A8841A
Neutrals: Cream bg #FBF8F0 | Trust strip #F6F1E3 | White #FFFFFF | Body text #1F2A22 | Muted #5C6B60
Gradients:

- Hero: linear-gradient(135deg, #CDE6A5 0%, #E8F2C8 50%, #F3F8E2 100%)
- Gold button: linear-gradient(180deg, #E2C35A 0%, #C9A227 100%)
- Green band: linear-gradient(90deg, #0B4A26 0%, #0F5B31 100%)

Rules: headings Forest Green; primary CTAs gold with white text; secondary
CTA Forest Green with white text; 1px gold divider lines flanking centered
titles; green-tinted soft shadows rgba(11,74,38,0.12), never pure black;
12px card radius, pill buttons.
Fonts: Playfair Display (headings 600-700), Cormorant Garamond italic
(taglines), Lora (body).

## Quality rules (apply to every phase)

- Mobile-first, responsive, WCAG AA, semantic HTML, focus states, ARIA for
  menus/carousels/modals, alt text on all images.
- Respect prefers-reduced-motion. Animate only transform/opacity.
- Only the first hero image uses priority loading; others lazy with blur.
- Keep every image under ~300 KB. Missing images: use clearly named
  placeholders with correct sizes (hero 1920x800 desktop / 800x1000 mobile,
  products 1200x1200 with 2+ angles, category cards 800x600).
- Reusable components, clean structure, no unused code, ESLint + Prettier clean.
- Run `npm run build` at the end of every phase and fix all errors/warnings.
- At the end of each phase: summarize what was built, list anything left
  incomplete, then STOP and wait for my confirmation.

## Repo notes

- Deploy on Vercel as a standard Next.js project (no settings or env vars needed).
- Tailwind v4: tokens live in `tailwind.config.ts` (loaded via `@config` in
  app/globals.css) and are mirrored as CSS variables in `:root`.
