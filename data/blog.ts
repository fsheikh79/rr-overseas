import type { BlogPost } from "@/types";

const cover = (slug: string, alt: string) => ({
  src: `/images/blog/${slug}.jpg`,
  alt,
  width: 1200,
  height: 750,
});

export const blogPosts: BlogPost[] = [
  {
    id: "bp-1",
    slug: "benefits-of-aloe-vera-gel",
    title: "7 Proven Benefits of Pure Aloe Vera Gel for Skin and Hair",
    excerpt:
      "From soothing sunburn to taming frizz, here's why aloe vera remains a beauty essential worldwide.",
    content: [
      "Aloe vera has been used for thousands of years across India, Egypt and the Mediterranean.",
      "Its inner-leaf gel is rich in polysaccharides, vitamins and amino acids that hydrate and soothe.",
      "Cold processing preserves these actives, which is why freshness from harvest to packing matters.",
    ],
    author: "RR Overseas Team",
    publishedAt: "2025-09-12",
    readingMinutes: 5,
    tags: ["aloe vera", "skin care", "hair care"],
    cover: cover("benefits-of-aloe-vera-gel", "Fresh aloe vera leaves and gel in a glass bowl"),
  },
  {
    id: "bp-2",
    slug: "bentonite-vs-multani-mitti",
    title: "Bentonite Clay vs Multani Mitti: Which Is Right for You?",
    excerpt:
      "Two powerful natural clays, two very different personalities. We compare texture, absorption and uses.",
    content: [
      "Bentonite clay is formed from volcanic ash and swells when mixed with water.",
      "Multani mitti is a gentler, cooling clay traditionally used across India.",
      "Oily skin often benefits from bentonite, while sensitive skin may prefer multani mitti.",
    ],
    author: "RR Overseas Team",
    publishedAt: "2025-07-28",
    readingMinutes: 6,
    tags: ["clay", "bentonite", "multani mitti"],
    cover: cover("bentonite-vs-multani-mitti", "Bowls of bentonite clay and multani mitti powder"),
  },
  {
    id: "bp-3",
    slug: "exporting-herbal-cosmetics-from-india",
    title: "A Buyer's Guide to Importing Herbal Cosmetics from India",
    excerpt:
      "Documentation, labelling and compliance tips for distributors sourcing Ayurvedic beauty products.",
    content: [
      "India is one of the world's leading sources of herbal and Ayurvedic beauty ingredients.",
      "Importers should request COAs, MSDS sheets and confirm labelling for their destination market.",
      "Working with a certified exporter shortens lead times and reduces customs risk.",
    ],
    author: "RR Overseas Export Desk",
    publishedAt: "2025-05-03",
    readingMinutes: 8,
    tags: ["export", "wholesale", "compliance"],
    cover: cover("exporting-herbal-cosmetics-from-india", "Shipping containers at an Indian port"),
  },
];
