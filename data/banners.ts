import type { Banner } from "@/types";

/** Art-directed hero image pair: desktop 1920x800, mobile 800x1000. */
const heroImages = (name: string, alt: string) => ({
  desktop: { src: `/images/banners/${name}-desktop.jpg`, alt, width: 1920, height: 800 },
  mobile: { src: `/images/banners/${name}-mobile.jpg`, alt, width: 800, height: 1000 },
});

/**
 * All banners for every placement. A banner shows when `isActive` is true and
 * now is within [startsAt, endsAt). Dates are ISO 8601 (UTC unless offset given).
 */
export const banners: Banner[] = [
  /* ---------- Hero slider ---------- */
  {
    id: "hero-podium",
    placement: "hero",
    isActive: true,
    order: 1,
    title: "RR OVERSEAS",
    subtitle: "Premium Indian Beauty Care Products for Global Markets",
    tagline: "Natural Care • Radiant Beauty • Global Trust",
    layout: "split",
    // Illustrated placeholder. Replace with a transparent PNG/WebP photo
    // composite of the podium scene (same 720x560 proportions).
    illustration: {
      src: "/images/hero/podium-scene.svg",
      alt: "WRAQAH aloe vera gel jar, bentonite clay pouch, pump bottle and skin cream jar on a marble podium with aloe slices and a frangipani flower, in front of a world map with a plane flying from India",
      width: 720,
      height: 560,
      caption: "From India to the World",
    },
    primaryCta: { label: "Explore Our Products", href: "/products" },
    align: "left",
    theme: "light",
  },
  {
    id: "hero-new-arrivals",
    placement: "hero",
    isActive: true,
    order: 2,
    eyebrow: "New Arrivals",
    title: "Fresh From",
    highlight: "Our Botanical Lab",
    subtitle:
      "Aloe & cucumber cooling gel, hibiscus hair mask and rose petal powder: just launched.",
    image: heroImages("hero-new-arrivals", "New WRAQAH products surrounded by fresh botanicals"),
    primaryCta: { label: "Shop New Arrivals", href: "/products?sort=newest" },
    align: "left",
    overlayOpacity: 0.15,
    kenBurns: true,
    theme: "light",
  },
  {
    id: "hero-export-offer",
    placement: "hero",
    isActive: true,
    order: 3,
    eyebrow: "Export & Wholesale",
    title: "Free Samples on Your",
    highlight: "First Export Enquiry",
    subtitle:
      "Flexible MOQs, tiered bulk pricing and private-label support for distributors worldwide.",
    image: heroImages("hero-export", "Export cartons of WRAQAH products ready for shipping"),
    primaryCta: { label: "Request a Quote", href: "/quote" },
    secondaryCta: { label: "Export Services", href: "/export-wholesale" },
    align: "center",
    overlayOpacity: 0.55,
    kenBurns: true,
    theme: "dark",
  },
  {
    id: "hero-winter-glow",
    placement: "hero",
    isActive: true,
    startsAt: "2026-11-15T00:00:00Z",
    endsAt: "2027-02-01T00:00:00Z",
    order: 4,
    eyebrow: "Seasonal Campaign",
    title: "Winter Glow",
    highlight: "Collection",
    subtitle: "Saffron, sandalwood and rose: rich Ayurvedic care for dry winter skin.",
    image: heroImages("hero-seasonal", "Saffron and rose skin care for winter"),
    primaryCta: { label: "Discover the Collection", href: "/products/category/skin-care-products" },
    align: "right",
    overlayOpacity: 0.25,
    kenBurns: true,
    theme: "light",
  },
  {
    // Example of scheduling: this slide has ended and is filtered out.
    id: "hero-diwali",
    placement: "hero",
    isActive: true,
    startsAt: "2026-10-01T00:00:00Z",
    endsAt: "2026-11-10T00:00:00Z",
    order: 5,
    title: "Diwali Gifting",
    subtitle: "Festive gift boxes for retailers.",
    image: heroImages("hero-export", "Festive gift boxes"),
    align: "left",
  },

  /* ---------- Announcement bar ---------- */
  {
    id: "ann-countries",
    placement: "announcement",
    isActive: true,
    order: 1,
    title: "Now exporting to 25+ countries across 5 continents",
    primaryCta: { label: "Learn more", href: "/export-wholesale" },
  },
  {
    id: "ann-quote",
    placement: "announcement",
    isActive: true,
    order: 2,
    title: "Private label & bulk orders welcome: request a quote today",
    primaryCta: { label: "Get a quote", href: "/quote" },
  },
  {
    id: "ann-certified",
    placement: "announcement",
    isActive: true,
    order: 3,
    title: "GMP, ISO 9001 & Halal certified manufacturing",
    primaryCta: { label: "Our certifications", href: "/quality-compliance" },
  },

  /* ---------- Category strip ---------- */
  {
    id: "strip-bulk-clay",
    placement: "category-strip",
    isActive: true,
    order: 1,
    title: "Bulk bentonite clay from 100 kg",
    subtitle: "Ultra-fine 200 mesh, COA with every batch.",
    primaryCta: { label: "View clay range", href: "/products/category/bentonite-clay" },
  },

  /* ---------- Mid-page promo (flash deal) ---------- */
  {
    id: "flash-aloe",
    placement: "mid-promo",
    isActive: true,
    startsAt: "2026-11-01T00:00:00Z",
    endsAt: "2027-01-31T18:30:00Z",
    order: 1,
    eyebrow: "Flash Deal",
    title: "15% off Pure Aloe Vera Gel",
    subtitle: "On wholesale orders of 1,000+ units. Offer ends soon.",
    image: {
      desktop: {
        src: "/images/products/pure-aloe-vera-gel-1.jpg",
        alt: "WRAQAH Pure Aloe Vera Gel jar",
        width: 1200,
        height: 1200,
      },
      mobile: {
        src: "/images/products/pure-aloe-vera-gel-1.jpg",
        alt: "WRAQAH Pure Aloe Vera Gel jar",
        width: 1200,
        height: 1200,
      },
    },
    primaryCta: { label: "Claim This Deal", href: "/quote?product=pure-aloe-vera-gel" },
    countdown: true,
    code: "ALOE15",
  },

  /* ---------- Popup ---------- */
  {
    id: "popup-samples",
    placement: "popup",
    isActive: true,
    order: 1,
    eyebrow: "Importers & Distributors",
    title: "Get a Free Sample Kit",
    subtitle:
      "Tell us about your business and we'll send WRAQAH samples with your first export enquiry.",
    primaryCta: { label: "Request Samples", href: "/quote?samples=1" },
    trigger: { type: "timed", delayMs: 20000 },
  },
];
