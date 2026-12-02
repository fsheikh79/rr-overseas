import type { Category } from "@/types";

const img = (slug: string, name: string) => ({
  src: `/images/categories/${slug}.jpg`,
  alt: `${name} by WRAQAH`,
  width: 800,
  height: 600,
});

export const categories: Category[] = [
  {
    id: "cat-aloe",
    slug: "aloe-vera-gel",
    name: "Aloe Vera Gel",
    shortDescription: "Pure, cold-processed aloe gel for skin and hair.",
    description:
      "Sourced from organically grown Aloe barbadensis in Gujarat, our gels are cold-processed within hours of harvest to retain maximum polysaccharides and soothing actives.",
    image: img("aloe-vera-gel", "Aloe Vera Gel"),
    icon: "Leaf",
    order: 1,
  },
  {
    id: "cat-clay",
    slug: "bentonite-clay",
    name: "Bentonite Clay",
    shortDescription: "Sun-dried detoxifying clay from Kutch.",
    description:
      "Sodium and calcium bentonite clays, triple-sieved to an ultra-fine 200 mesh, ideal for detox masks, hair cleansing and spa formulations.",
    image: img("bentonite-clay", "Bentonite Clay"),
    icon: "Mountain",
    order: 2,
  },
  {
    id: "cat-skin",
    slug: "skin-care-products",
    name: "Skin Care Products",
    shortDescription: "Herbal face washes, creams and serums.",
    description:
      "Gentle, paraben-free skin care powered by Ayurvedic botanicals: neem, turmeric, saffron, sandalwood and rose.",
    image: img("skin-care-products", "Skin Care Products"),
    icon: "Sparkles",
    order: 3,
  },
  {
    id: "cat-hair",
    slug: "hair-care-products",
    name: "Hair Care Products",
    shortDescription: "Nourishing oils, shampoos and hair masks.",
    description:
      "Time-tested Indian hair rituals reformulated for modern markets: bhringraj, amla, hibiscus and onion seed blends.",
    image: img("hair-care-products", "Hair Care Products"),
    icon: "Droplets",
    order: 4,
  },
  {
    id: "cat-herbal",
    slug: "herbal-beauty-care",
    name: "Herbal Beauty Care",
    shortDescription: "Ubtans, multani mitti and botanical powders.",
    description:
      "Traditional herbal powders and beauty blends, milled in small batches and tested for heavy metals and microbial limits.",
    image: img("herbal-beauty-care", "Herbal Beauty Care"),
    icon: "Flower2",
    order: 5,
  },
];
