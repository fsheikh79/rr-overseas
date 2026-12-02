import type { Banner } from "@/types";

const heroImages = (name: string, alt: string) => ({
  desktop: { src: `/images/banners/${name}-desktop.jpg`, alt, width: 1920, height: 800 },
  mobile: { src: `/images/banners/${name}-mobile.jpg`, alt, width: 800, height: 1000 },
});

export const banners: Banner[] = [
  {
    id: "b-1",
    eyebrow: "Premium Herbal Beauty Care",
    title: "Nature's Purity,",
    highlight: "Global Beauty",
    subtitle:
      "WRAQAH aloe vera gel, bentonite clay and herbal beauty care, crafted in Bhavnagar and exported to 25+ countries.",
    image: heroImages(
      "hero-podium",
      "WRAQAH products arranged on a gold podium with fresh aloe leaves",
    ),
    primaryCta: { label: "Explore Products", href: "/products" },
    secondaryCta: { label: "Get a Quote", href: "/contact" },
    active: true,
    order: 1,
  },
  {
    id: "b-2",
    eyebrow: "Export & Wholesale",
    title: "Bulk Supply,",
    highlight: "Private Label Ready",
    subtitle:
      "Flexible MOQs, tiered bulk pricing and export-ready documentation for distributors worldwide.",
    image: heroImages("hero-export", "Export cartons of WRAQAH products ready for shipping"),
    primaryCta: { label: "Wholesale Enquiry", href: "/export-wholesale" },
    secondaryCta: { label: "Download Catalogue", href: "/contact" },
    active: true,
    order: 2,
  },
  {
    id: "b-3",
    eyebrow: "Quality & Compliance",
    title: "Certified Quality,",
    highlight: "Trusted Worldwide",
    subtitle:
      "GMP-certified manufacturing, batch-wise lab testing and full traceability from farm to finished product.",
    image: heroImages("hero-quality", "Laboratory quality testing of herbal cosmetics"),
    primaryCta: { label: "Our Certifications", href: "/quality-compliance" },
    active: true,
    order: 3,
  },
];
