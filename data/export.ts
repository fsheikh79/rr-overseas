import type { ExportContent } from "@/types";

export const exportContent: ExportContent = {
  intro: [
    "We handle the whole export: quotation, production, testing, documents, freight and customs paperwork. You deal with one team from enquiry to delivery.",
    "Whether you need a mixed pallet for a new market or full containers for an established brand, we size the order to suit you.",
  ],
  bulk: {
    title: "Bulk & wholesale orders",
    body: [
      "Every product has a minimum order quantity (MOQ) and tiered bulk pricing: the more you order, the lower the unit price. Retail packs are counted in units, and bulk gels and powders by net weight.",
    ],
    points: [
      {
        icon: "Boxes",
        title: "Low MOQs",
        description: "From 300 units for retail packs and 25 kg for bulk powders.",
      },
      {
        icon: "TrendingDown",
        title: "Tiered pricing",
        description: "Up to 22% off list price at volume tiers.",
      },
      {
        icon: "Package",
        title: "Mixed containers",
        description: "Combine products to fill a pallet or container.",
      },
      {
        icon: "FlaskConical",
        title: "Free samples",
        description: "Samples charged at cost and credited against your first order.",
      },
    ],
  },
  privateLabel: {
    title: "Private label & OEM",
    body: [
      "Launch your own brand with our formulations, or bring a brief and we will develop it with you. We take care of formulation, packaging, labelling and regulatory text for your market.",
    ],
    services: [
      {
        icon: "FlaskConical",
        title: "Custom formulation",
        description: "Adjust fragrance, actives and texture, or build a new product.",
      },
      {
        icon: "Palette",
        title: "Packaging & design",
        description: "Jars, tubes, pouches and bottles with your artwork.",
      },
      {
        icon: "FileCheck",
        title: "Label compliance",
        description: "INCI lists and claims checked for your destination.",
      },
      {
        icon: "Tag",
        title: "Your brand",
        description: "No RR Overseas or WRAQAH branding on your products.",
      },
    ],
    image: {
      src: "/images/export/private-label.jpg",
      alt: "Unbranded cosmetic jars and tubes ready for private-label artwork",
      width: 1200,
      height: 900,
    },
  },
  process: [
    {
      icon: "MessageSquare",
      title: "Enquiry",
      description: "Tell us your products, volumes and market.",
    },
    {
      icon: "FileText",
      title: "Quotation",
      description: "Pricing, MOQ, lead time and Incoterms within 24 hours.",
    },
    {
      icon: "FlaskConical",
      title: "Samples",
      description: "Approve the samples and the packaging artwork.",
    },
    {
      icon: "Factory",
      title: "Production",
      description: "Typically 2–4 weeks after order confirmation.",
    },
    {
      icon: "Microscope",
      title: "Quality check",
      description: "Batch testing and COA before release.",
    },
    {
      icon: "Ship",
      title: "Shipping",
      description: "Documents, freight and tracking until delivery.",
    },
  ],
  shipping: [
    {
      icon: "Ship",
      title: "Sea freight",
      description: "FCL and LCL from Pipavav and Mundra ports. Best for larger orders.",
    },
    {
      icon: "Plane",
      title: "Air freight",
      description: "From Ahmedabad and Mumbai airports for samples and urgent orders.",
    },
    {
      icon: "Truck",
      title: "Door delivery",
      description: "DAP and DDP available to selected markets through our partners.",
    },
  ],
  documents: [
    "Commercial invoice & packing list",
    "Certificate of Origin",
    "Certificate of Analysis (COA) per batch",
    "Material Safety Data Sheet (MSDS)",
    "Bill of lading / airway bill",
    "Halal certificate (on request)",
    "Free Sale Certificate (on request)",
  ],
};
