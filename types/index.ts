/** Shared domain types. Data files and accessors in /lib/data.ts depend on these. */

export type CurrencyCode = "INR" | "USD" | "EUR" | "AED";

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  label: string;
  /** Units of this currency per 1 INR (static demo rates). */
  rateFromINR: number;
  locale: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: ImageAsset;
  icon: string;
  order: number;
}

export interface PriceTier {
  /** Minimum quantity (in the product's `moqUnit`) for this tier. */
  minQty: number;
  /** Price per unit in INR. */
  unitPriceINR: number;
}

export interface Variant {
  id: string;
  sku: string;
  label: string;
  size: string;
  /** Retail price in INR. */
  priceINR: number;
  compareAtPriceINR?: number;
  inStock: boolean;
  /** Net weight/volume of one pack in kg (1 L counted as 1 kg); used for MOQ and shipping. */
  weightKg: number;
  /** Index into `Product.images` of this variant's pack shot. */
  imageIndex: number;
}

export type SkinType = "Normal" | "Oily" | "Dry" | "Combination" | "Sensitive";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVideo {
  src: string;
  poster: string;
  title: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: "WRAQAH";
  categorySlug: string;
  shortDescription: string;
  description: string;
  images: ImageAsset[];
  variants: Variant[];
  /**
   * Minimum order quantity for wholesale / export, counted across all variants:
   * packs when `moqUnit` is "units", total net weight when it is "kg".
   */
  moq: number;
  moqUnit: "units" | "kg";
  bulkPricing: PriceTier[];
  ingredients: string[];
  benefits: string[];
  howToUse?: string;
  /** Filter facets. */
  skinTypes: SkinType[];
  keyIngredients: string[];
  certificationIds: string[];
  packaging: string[];
  specs: ProductSpec[];
  video?: ProductVideo;
  rating: number;
  reviewCount: number;
  tags: string[];
  badges?: ("Bestseller" | "New" | "Organic" | "Export Favourite")[];
  featured?: boolean;
  createdAt: string;
}

export type BannerPlacement = "hero" | "announcement" | "category-strip" | "mid-promo" | "popup";

export interface Cta {
  label: string;
  href: string;
}

/**
 * One banner model for every placement. Fields not relevant to a placement
 * are simply omitted. Scheduling: a banner is live when `isActive` is true and
 * the current time is within [startsAt, endsAt) (both optional, ISO 8601).
 */
export interface Banner {
  id: string;
  placement: BannerPlacement;
  isActive: boolean;
  startsAt?: string;
  endsAt?: string;
  order: number;
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  /** Small italic line, e.g. "Natural Care • Radiant Beauty • Global Trust". */
  tagline?: string;
  image?: { desktop: ImageAsset; mobile: ImageAsset };
  /**
   * Hero "split" layout: text on the left, a product illustration/cut-out on the
   * right (instead of a full-bleed background image).
   */
  layout?: "split" | "full";
  illustration?: ImageAsset & { caption?: string };
  primaryCta?: Cta;
  secondaryCta?: Cta;
  /** Hero only: text alignment and dark overlay opacity (0–1) over the image. */
  align?: "left" | "center" | "right";
  overlayOpacity?: number;
  kenBurns?: boolean;
  /** Visual theme for text over the slide. */
  theme?: "light" | "dark";
  /** Flash deal: shows a countdown to `endsAt`. */
  countdown?: boolean;
  /** Popup: how it is triggered. */
  trigger?: { type: "timed"; delayMs: number } | { type: "exit-intent" };
  code?: string;
}

export interface Announcement {
  id: string;
  message: string;
  href?: string;
  active: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  country: string;
  countryCode: string;
  quote: string;
  rating: number;
  avatar?: ImageAsset;
}

export interface Country {
  code: string;
  name: string;
  region: "Middle East" | "Europe" | "North America" | "Asia Pacific" | "Africa";
  flag: string;
  lat: number;
  lng: number;
  since: number;
}

export interface Certification {
  id: string;
  name: string;
  shortName: string;
  description: string;
  issuer: string;
  image?: ImageAsset;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Export" | "Products" | "Orders" | "Quality";
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Paragraphs; lines starting with "## " render as subheadings. */
  content: string[];
  author: string;
  publishedAt: string;
  readingMinutes: number;
  tags: string[];
  cover: ImageAsset;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  children?: NavLink[];
}

export interface Stat {
  /** Numeric target for the animated counter. */
  value: number;
  suffix?: string;
  label: string;
  icon: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export type HomeSection =
  | { type: "hero" }
  | { type: "trust-strip" }
  | { type: "categories"; title: string; subtitle: string }
  | { type: "category-strip" }
  | {
      type: "product-carousel";
      id: string;
      title: string;
      subtitle: string;
      source: "best-sellers" | "new-arrivals";
      cta?: Cta;
    }
  | { type: "why-choose-us" }
  | { type: "mid-promo" }
  | { type: "stats"; title: string; subtitle: string }
  | { type: "world-map"; title: string; subtitle: string }
  | { type: "testimonials"; title: string; subtitle: string }
  | { type: "country-marquee"; title: string }
  | { type: "recently-viewed"; title: string };

export interface HomepageContent {
  /** Hero slider behaviour. */
  hero: { transition: "fade" | "slide"; autoplayMs: number };
  trustStrip: Feature[];
  whyChooseUs: { title: string; subtitle: string; points: Feature[]; cta: Cta };
  stats: Stat[];
  /** Rendered top to bottom; reorder or remove entries to change the page. */
  sections: HomeSection[];
}

export interface SocialLink {
  label: "Facebook" | "Instagram" | "LinkedIn" | "YouTube" | "X";
  href: string;
}

export type Region = Country["region"];
export type ShippingMode = "sea" | "air";
export type IncotermCode = "EXW" | "FOB" | "CIF";

export interface ShippingZone {
  region: Region;
  /** Port the rates are quoted to. */
  port: string;
  rates: Record<ShippingMode, { perKgINR: number; minINR: number; transitDays: string }>;
}

export interface Incoterm {
  code: IncotermCode;
  name: string;
  description: string;
  /** Which costs the seller pays (and adds to the invoice). */
  includes: { inland: boolean; freight: boolean; insurance: boolean };
}

export interface ShippingSettings {
  /** Inland haulage Bhavnagar -> Mundra/Pipavav port. */
  inlandPerKgINR: number;
  inlandMinINR: number;
  /** Marine insurance as a share of goods + freight (CIF). */
  insuranceRate: number;
  /** Gross weight = net weight x this factor (cartons, pallets). */
  packagingFactor: number;
}

/** One item in a product gallery. */
export type ProductMedia =
  ({ type: "image" } & ImageAsset) | ({ type: "video"; alt: string } & ProductVideo);

/** A titled block of prose used across content pages. */
export interface ContentSection {
  id: string;
  title: string;
  body: string[];
  bullets?: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface TimelineStep {
  title: string;
  description: string;
  icon: string;
}

export interface AboutContent {
  intro: { eyebrow: string; title: string; body: string[]; image: ImageAsset };
  mission: Feature[];
  milestones: { year: number; title: string; description: string }[];
  team: TeamMember[];
  manufacturing: { title: string; body: string[]; image: ImageAsset; steps: TimelineStep[] };
}

export interface ExportContent {
  intro: string[];
  bulk: { title: string; body: string[]; points: Feature[] };
  privateLabel: { title: string; body: string[]; services: Feature[]; image: ImageAsset };
  process: TimelineStep[];
  shipping: Feature[];
  documents: string[];
}

export interface QualityDocument {
  title: string;
  description: string;
  /** Path under /public, e.g. "/docs/sample-coa.pdf". */
  href: string;
  sizeLabel: string;
}

export interface QualityContent {
  intro: string[];
  pillars: Feature[];
  labTests: { parameter: string; method: string; limit: string }[];
  regulatory: ContentSection[];
  documents: QualityDocument[];
  image: ImageAsset;
}

export interface PolicyPage {
  slug: "privacy" | "terms" | "shipping-policy";
  title: string;
  tagline: string;
  updatedAt: string;
  intro: string;
  sections: ContentSection[];
}

/** Attribution for a third-party photo used on the site. */
export interface ImageCredit {
  /** Path of the image in /public, e.g. "/images/products/x-1.jpg". */
  image: string;
  title: string;
  author: string;
  license: string;
  /** Source page (licence details live there). */
  sourceUrl: string;
}
