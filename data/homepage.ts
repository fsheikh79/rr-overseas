import type { HomepageContent } from "@/types";

export const homepage: HomepageContent = {
  hero: { transition: "fade", autoplayMs: 5000 },

  trustStrip: [
    { icon: "Gem", title: "Premium Quality", description: "Cosmetic Products" },
    { icon: "Leaf", title: "Natural & Safe", description: "Beauty Care" },
    { icon: "Globe", title: "Global Exporter", description: "from India" },
    { icon: "Handshake", title: "Reliable Partner", description: "Worldwide" },
  ],

  whyChooseUs: {
    title: "Why Choose RR OVERSEAS?",
    subtitle: "Rooted in Indian botanical tradition, built for global standards.",
    points: [
      {
        icon: "Check",
        title: "High Quality Standards",
        description: "GMP & ISO certified production with a COA for every batch.",
      },
      {
        icon: "Check",
        title: "Natural Ingredients",
        description: "Farm-fresh aloe, clays and herbs sourced across Gujarat and Rajasthan.",
      },
      {
        icon: "Check",
        title: "Global Export Expertise",
        description: "Documentation, compliance and logistics handled end to end.",
      },
      {
        icon: "Check",
        title: "Customer Satisfaction",
        description: "Dedicated export desk and private-label support for every client.",
      },
    ],
    cta: { label: "Contact Us Today", href: "/contact" },
  },

  stats: [
    { value: 25, suffix: "+", label: "Countries Served", icon: "Globe" },
    { value: 50, suffix: "+", label: "Products", icon: "Package" },
    { value: 150, suffix: "+", label: "Happy Clients", icon: "Smile" },
    { value: 10, suffix: "+", label: "Years of Expertise", icon: "Award" },
  ],

  sections: [
    { type: "hero" },
    { type: "trust-strip" },
    {
      type: "categories",
      title: "Our Products",
      subtitle: "Discover our range of premium beauty care products",
    },
    {
      type: "product-carousel",
      id: "best-sellers",
      title: "Best Sellers",
      subtitle: "Most requested by our partners worldwide",
      source: "best-sellers",
      cta: { label: "View All Products", href: "/products" },
    },
    { type: "why-choose-us" },
    {
      type: "product-carousel",
      id: "new-arrivals",
      title: "New Arrivals",
      subtitle: "Fresh additions to the WRAQAH range",
      source: "new-arrivals",
      cta: { label: "Shop New Arrivals", href: "/products?sort=newest" },
    },
    { type: "mid-promo" },
    {
      type: "stats",
      title: "Our Global Footprint",
      subtitle: "Trusted by partners on five continents",
    },
    {
      type: "world-map",
      title: "From India to the World",
      subtitle: "Shipping from Bhavnagar, Gujarat to export destinations worldwide",
    },
    { type: "category-strip" },
    {
      type: "testimonials",
      title: "What Our Partners Say",
      subtitle: "Real feedback from importers and brands",
    },
    { type: "country-marquee", title: "Countries We Export To" },
    { type: "recently-viewed", title: "Recently Viewed" },
  ],
};
