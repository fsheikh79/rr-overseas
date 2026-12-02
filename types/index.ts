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
  /** Minimum quantity (units) for this tier. */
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
  /** Minimum order quantity for wholesale / export. */
  moq: number;
  moqUnit: string;
  bulkPricing: PriceTier[];
  ingredients: string[];
  benefits: string[];
  howToUse?: string;
  rating: number;
  reviewCount: number;
  tags: string[];
  badges?: ("Bestseller" | "New" | "Organic" | "Export Favourite")[];
  featured?: boolean;
  createdAt: string;
}

export interface Banner {
  id: string;
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle: string;
  image: { desktop: ImageAsset; mobile: ImageAsset };
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  active: boolean;
  order: number;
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
  value: string;
  label: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface HomepageContent {
  trustStrip: Feature[];
  stats: Stat[];
  whyChooseUs: { title: string; subtitle: string; features: Feature[] };
  exportCta: { title: string; subtitle: string; cta: { label: string; href: string } };
}

export interface SocialLink {
  label: "Facebook" | "Instagram" | "LinkedIn" | "YouTube" | "X";
  href: string;
}
