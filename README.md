# RR OVERSEAS: Static Showcase Website

Client demo website for **RR OVERSEAS** (Bhavnagar, Gujarat, India) and its
**WRAQAH** beauty-care brand: _Beauty • Quality • Global Reach_.

It is a fully static Next.js site: no database, no login, no payments and **no
environment variables**. Cart, wishlist, compare and checkout work in the
browser only (localStorage) and are clearly marked as a demo.

Project rules for contributors live in [CLAUDE.md](./CLAUDE.md).

---

## 1. Quick start

You need **Node.js 20 or newer** (check with `node -v`).

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. The page reloads as you edit files.

| Command                | What it does                                |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Development server with hot reload          |
| `npm run build`        | Production build (must pass before deploy)  |
| `npm run start`        | Serve the production build locally          |
| `npm run lint`         | ESLint                                      |
| `npm run format`       | Format all files with Prettier              |
| `npm run format:check` | Check formatting without changing files     |

> **Hydration warning in development?** Browser extensions (password managers,
> form fillers) can add attributes such as `fdprocessedid` to the page. Try an
> incognito window. If the warning disappears, it is the extension, not the site.

---

## 2. Tech stack

Next.js 15 (App Router, static generation) · TypeScript (strict) · Tailwind CSS
v4 · Framer Motion · Embla Carousel · lucide-react · next/image · Fuse.js
(search) · Zod + React Hook Form (forms) · Zustand (cart, wishlist, compare,
currency; saved in localStorage) · next/font (Playfair Display, Cormorant
Garamond, Lora) · ESLint + Prettier.

---

## 3. Project structure

```
app/                  Pages (one folder per URL), sitemap.ts, robots.ts, icons, OG images
  products/           Listing, category pages and product detail pages
  blog/               Blog listing and article pages
  about/ export-wholesale/ quality-compliance/ faq/ contact/ quote/
  cart/ checkout/ wishlist/ compare/ privacy/ terms/ shipping-policy/
components/           Reusable UI, grouped by area (home, product, cart, forms, layout…)
config/site.ts        Company name, contact details, WhatsApp, social links, Formspree URL
data/*.ts             ALL site content (products, categories, banners, blog, FAQs…)
lib/data.ts           The only way components read content (accessor functions)
lib/                  Pricing, shipping, search, filters, SEO and form helpers
store/                Zustand stores (cart, wishlist, compare, currency…)
hooks/                Shared React hooks
types/index.ts        TypeScript types for all content
public/images/        Product, banner, category, blog and page images
public/docs/          Downloadable PDFs (sample certificates)
scripts/              Placeholder image and sample PDF generators
reference/design.png  Design reference (currently a temporary screenshot)
```

---

## 4. Editing content

All text, products and prices live in typed files in **`/data`**. Edit, save, and
the site updates. TypeScript will flag a missing or misspelled field when you run
`npm run build`.

| To change…                                   | Edit                       |
| -------------------------------------------- | -------------------------- |
| Company name, phone, email, address, socials | `config/site.ts`           |
| Products, sizes, prices, MOQs, bulk tiers    | `data/products.ts`         |
| Product categories                           | `data/categories.ts`       |
| Hero slides, promo banners, announcement bar | `data/banners.ts`          |
| Home page sections, stats, "Why choose us"   | `data/homepage.ts`         |
| Menu and footer links                        | `data/navigation.ts`       |
| About Us page                                | `data/about.ts`            |
| Export & Wholesale page                      | `data/export.ts`           |
| Quality & Compliance page and PDFs           | `data/quality.ts`          |
| Certifications                               | `data/certifications.ts`   |
| Blog articles                                | `data/blog.ts`             |
| FAQs                                         | `data/faqs.ts`             |
| Privacy, Terms and Shipping policy           | `data/policies.ts`         |
| Countries served (map and lists)             | `data/countries.ts`        |
| Testimonials                                 | `data/testimonials.ts`     |
| Shipping rates and Incoterms (checkout demo) | `data/shipping.ts`         |
| Currencies and exchange rates                | `data/currency.ts`         |

Tips:

- **Prices** are stored in INR. Other currencies are converted with the rates
  in `data/currency.ts`.
- **Banners** can be scheduled with `startsAt` / `endsAt` dates and switched off
  with `isActive: false`.
- **Blog articles**: each item in `content` is a paragraph. Start a line with
  `## ` to make it a subheading.
- Components never import `/data` directly; they call functions in
  `lib/data.ts`. To move content to a CMS or database later, change only
  `lib/data.ts`.

---

## 5. Adding real images

Every image currently on the site is a **labelled placeholder** showing its
file name and size. To use real photos, save each one **with exactly the same
file name and path**, replacing the placeholder:

| Image type          | Folder                     | Size (px)                                 |
| ------------------- | -------------------------- | ----------------------------------------- |
| Hero banner         | `public/images/banners/`   | 1920×800 (`-desktop`), 800×1000 (`-mobile`) |
| Product photos      | `public/images/products/`  | 1200×1200, square (`-1` main, `-2`… extra angles) |
| Category cards      | `public/images/categories/`| 800×600                                   |
| Blog covers         | `public/images/blog/`      | 1200×750                                  |
| About / Export / Quality | `public/images/about/`, `export/`, `quality/` | 1200×900 |

- Keep each file **under ~300 KB** (JPEG quality 75–80 is usually enough).
  Next.js automatically serves resized WebP/AVIF versions.
- The **logo** is drawn in code (`components/ui/Logo.tsx`), and the favicon is
  `app/icon.svg`. Replace both with the client's artwork.
- New image file names must also be referenced in the matching `/data` file
  (and alt text written there).
- `python3 scripts/generate-placeholders.py` recreates placeholders for any
  referenced image that is missing. It never overwrites existing files.
- Replace the sample certificates in `public/docs/` with real PDFs (same names,
  or update `data/quality.ts`).

---

## 6. Forms (optional Formspree)

The Contact, Quote, Newsletter and Checkout forms validate input and show a
success message. By default **nothing is sent anywhere** (demo mode).

To receive submissions by email:

1. Create a free form at [formspree.io](https://formspree.io).
2. Copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
3. Paste it into `config/site.ts`:
   ```ts
   formspreeEndpoint: "https://formspree.io/f/abcdwxyz",
   ```
4. Commit and redeploy. No environment variable is needed.

The quote form's file-attachment box is visual only. Formspree file uploads need
a paid plan, so ask buyers to email attachments.

---

## 7. Deploy: GitHub + Vercel (step by step)

### a) Push the code to GitHub

1. Create an empty repository on [github.com/new](https://github.com/new) (no
   README, no .gitignore).
2. In the project folder:
   ```bash
   git remote add origin https://github.com/<your-account>/<repo-name>.git
   ```
   ```bash
   git push -u origin main
   ```
   (If the repository already exists on GitHub, just push your latest changes.)

### b) Import into Vercel

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New… → Project**, then **Import** your repository.
3. Vercel detects **Next.js** automatically. Leave every setting as default.
   There are **no environment variables** to add.
4. Click **Deploy**. After about 1–2 minutes you get a live URL like
   `https://rr-overseas.vercel.app`.

Every later `git push` to `main` redeploys automatically. Pushes to other
branches create preview URLs.

### c) Connect a custom domain (e.g. `rroverseas.in`)

1. In Vercel, open the project → **Settings → Domains** → enter
   `rroverseas.in` → **Add**. Add `www.rroverseas.in` too, and choose which one
   redirects to the other.
2. Vercel shows the DNS records to create. At your domain registrar's DNS
   settings (GoDaddy, Namecheap, Hostinger, BigRock…), add:

   | Type  | Name / Host | Value                  |
   | ----- | ----------- | ---------------------- |
   | A     | `@`         | `76.76.21.21`          |
   | CNAME | `www`       | `cname.vercel-dns.com` |

   Always use the exact values Vercel shows if they differ from these. Remove
   any old A/CNAME records for `@` and `www` that point elsewhere.
3. Wait for DNS to update (minutes to a few hours). Vercel then shows
   **Valid Configuration** and issues the HTTPS certificate automatically.
4. Set `url` in `config/site.ts` to the final domain (e.g.
   `https://rroverseas.in`). It is used for canonical links, the sitemap,
   social cards and structured data. Commit and push.

### d) After launch

- Submit `https://<your-domain>/sitemap.xml` in
  [Google Search Console](https://search.google.com/search-console).
- Test a page's social preview with the
  [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).

---

## 8. Quality notes

- Every page is pre-rendered as static HTML (`npm run build` lists them).
- SEO: per-page titles and descriptions, canonical URLs, Open Graph and Twitter
  cards with generated images, `sitemap.xml`, `robots.txt`, and JSON-LD
  (Organization, WebSite, Product, BlogPosting, FAQPage, BreadcrumbList).
- Accessibility: WCAG AA colours, keyboard navigation, focus states, ARIA for
  menus, carousels and dialogs, skip link, and reduced-motion support.
- Performance: optimised images, lazy loading, a priority image only for each
  page's main image, and heavy code (forms, search, overlays) loaded on demand.
