/**
 * Data access layer. Components MUST read content through these accessors,
 * never by importing /data/* directly, so a CMS or database can replace the
 * static files later without touching UI code.
 */
import { announcements } from "@/data/announcements";
import { banners } from "@/data/banners";
import { blogPosts } from "@/data/blog";
import { categories } from "@/data/categories";
import { certifications } from "@/data/certifications";
import { countries } from "@/data/countries";
import { currencies, defaultCurrency } from "@/data/currency";
import { faqs } from "@/data/faqs";
import { homepage } from "@/data/homepage";
import { footerQuickLinks, legalLinks, mainNav } from "@/data/navigation";
import { products } from "@/data/products";
import { testimonials } from "@/data/testimonials";
import type { Country, CurrencyCode, FAQ, Product } from "@/types";

/* Products */
export const getProducts = (): Product[] => products;
export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const getProductsByIds = (ids: string[]) =>
  ids.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => Boolean(p));
export const getProductsByCategory = (categorySlug: string) =>
  products.filter((p) => p.categorySlug === categorySlug);
export const getFeaturedProducts = (limit?: number) =>
  products.filter((p) => p.featured).slice(0, limit);
export const getNewArrivals = (limit = 8) =>
  [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit);
export const getRelatedProducts = (product: Product, limit = 4) =>
  products
    .filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug)
    .slice(0, limit);
/** Lowest retail variant price in INR. */
export const getStartingPrice = (product: Product) =>
  Math.min(...product.variants.map((v) => v.priceINR));

/* Categories */
export const getCategories = () => [...categories].sort((a, b) => a.order - b.order);
export const getCategoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

/* Marketing content */
export const getActiveBanners = () =>
  banners.filter((b) => b.active).sort((a, b) => a.order - b.order);
export const getActiveAnnouncements = () => announcements.filter((a) => a.active);
export const getHomepageContent = () => homepage;
export const getTestimonials = () => testimonials;

/* Trust & export */
export const getCertifications = () => certifications;
export const getCountries = () => countries;
export const getCountriesByRegion = () =>
  countries.reduce<Record<Country["region"], Country[]>>(
    (acc, c) => {
      acc[c.region].push(c);
      return acc;
    },
    { "Middle East": [], Europe: [], "North America": [], "Asia Pacific": [], Africa: [] },
  );

/* Support content */
export const getFaqs = (category?: FAQ["category"]) =>
  category ? faqs.filter((f) => f.category === category) : faqs;
export const getBlogPosts = () =>
  [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
export const getBlogPostBySlug = (slug: string) => blogPosts.find((p) => p.slug === slug);

/* Currency */
export const getCurrencies = () => currencies;
export const getDefaultCurrency = () => defaultCurrency;
export const getCurrency = (code: CurrencyCode) =>
  currencies.find((c) => c.code === code) ?? currencies[0];

/* Navigation */
export const getMainNav = () => mainNav;
export const getFooterQuickLinks = () => footerQuickLinks;
export const getLegalLinks = () => legalLinks;
