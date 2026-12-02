import type { HomepageContent } from "@/types";

export const homepage: HomepageContent = {
  trustStrip: [
    { icon: "Leaf", title: "100% Natural", description: "Pure herbal ingredients" },
    { icon: "ShieldCheck", title: "Certified Quality", description: "GMP & ISO certified" },
    { icon: "Globe", title: "Global Export", description: "25+ countries served" },
    { icon: "Package", title: "Bulk Supply", description: "Flexible MOQs" },
    { icon: "Headset", title: "Dedicated Support", description: "Export desk assistance" },
  ],
  stats: [
    { value: "25+", label: "Countries Served" },
    { value: "150+", label: "Global Clients" },
    { value: "50+", label: "Products" },
    { value: "10+", label: "Years of Expertise" },
  ],
  whyChooseUs: {
    title: "Why Choose RR Overseas",
    subtitle: "Rooted in Indian botanical tradition, built for global standards.",
    features: [
      {
        icon: "Sprout",
        title: "Farm-Fresh Sourcing",
        description: "Direct partnerships with growers across Gujarat and Rajasthan.",
      },
      {
        icon: "FlaskConical",
        title: "Batch-Wise Testing",
        description: "COA with every shipment, tested for purity and safety.",
      },
      {
        icon: "Tag",
        title: "Private Label",
        description: "Custom formulations, packaging and branding support.",
      },
      {
        icon: "Ship",
        title: "Export Expertise",
        description: "Hassle-free documentation and reliable logistics partners.",
      },
    ],
  },
  exportCta: {
    title: "Partner With Us for Global Growth",
    subtitle: "Bulk orders, private labelling and distribution partnerships across the world.",
    cta: { label: "Get a Quote", href: "/contact" },
  },
};
