import type { NavLink } from "@/types";
import { categories } from "./categories";

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about", description: "A decade of exporting Indian beauty" },
      {
        label: "Our Process",
        href: "/about#process",
        description: "From farm to finished product",
      },
      { label: "Blog", href: "/blog", description: "Guides, tips and export insights" },
      { label: "FAQs", href: "/faq", description: "Answers to common questions" },
    ],
  },
  {
    label: "Our Products",
    href: "/products",
    children: [
      ...[...categories]
        .sort((a, b) => a.order - b.order)
        .map((c) => ({
          label: c.name,
          href: `/products/category/${c.slug}`,
          description: c.shortDescription,
        })),
      { label: "View All Products", href: "/products" },
    ],
  },
  {
    label: "Export & Wholesale",
    href: "/export-wholesale",
    children: [
      {
        label: "Bulk Orders",
        href: "/export-wholesale#bulk",
        description: "Tiered pricing and MOQs",
      },
      {
        label: "Private Label",
        href: "/export-wholesale#private-label",
        description: "Your brand, our expertise",
      },
      {
        label: "Countries We Serve",
        href: "/export-wholesale#countries",
        description: "Our global footprint",
      },
    ],
  },
  { label: "Quality & Compliance", href: "/quality-compliance" },
  { label: "Contact Us", href: "/contact" },
];

export const footerQuickLinks: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Our Products", href: "/products" },
  { label: "Export & Wholesale", href: "/export-wholesale" },
  { label: "Quality & Compliance", href: "/quality-compliance" },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Image Credits", href: "/image-credits" },
];
