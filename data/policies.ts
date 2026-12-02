import type { PolicyPage } from "@/types";

const UPDATED = "2026-12-01";

export const policies: PolicyPage[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    tagline: "How we handle your information",
    updatedAt: UPDATED,
    intro:
      "This policy explains what information RR Overseas collects through this website, why we collect it and how you can control it.",
    sections: [
      {
        id: "collect",
        title: "Information we collect",
        body: ["We only collect what you choose to send us:"],
        bullets: [
          "Contact and quote forms: name, company, email, phone, country and your message.",
          "Newsletter: your email address.",
          "Cart, wishlist, compare and currency choices are stored in your own browser (localStorage) and are never sent to us.",
        ],
      },
      {
        id: "use",
        title: "How we use it",
        body: [
          "We use your details to reply to enquiries, prepare quotations, process orders and, if you subscribed, send occasional product news. We do not sell or rent your information.",
        ],
      },
      {
        id: "sharing",
        title: "Sharing",
        body: [
          "Form submissions may be delivered through a form service provider (for example Formspree). Order information is shared with logistics partners only as needed to ship your goods.",
        ],
      },
      {
        id: "cookies",
        title: "Cookies & local storage",
        body: [
          "This site does not use advertising cookies. Your browser stores your cart and preferences locally; clear your browser data at any time to remove them.",
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        body: [
          "You may ask us to access, correct or delete the information we hold about you, or to unsubscribe from emails. Contact us using the details below and we will respond within 30 days.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Use",
    tagline: "The rules for using this website",
    updatedAt: UPDATED,
    intro:
      "By using this website you agree to these terms. If you do not agree, please do not use the site.",
    sections: [
      {
        id: "info",
        title: "Product information",
        body: [
          "We try to keep descriptions, prices and specifications accurate, but they may change without notice. Prices shown are indicative; your written quotation or proforma invoice is final.",
        ],
      },
      {
        id: "orders",
        title: "Orders & quotations",
        body: [
          "Online cart and checkout on this site are for demonstration and do not create a binding order. Orders are confirmed only by a signed proforma invoice and the agreed payment.",
        ],
      },
      {
        id: "ip",
        title: "Intellectual property",
        body: [
          "The WRAQAH name, logos, text and images on this site belong to RR Overseas or its licensors. Do not copy or reuse them without written permission.",
        ],
      },
      {
        id: "liability",
        title: "Liability",
        body: [
          "Product information is for general guidance only and is not medical advice. Always patch-test cosmetic products. To the extent permitted by law, we are not liable for indirect losses arising from use of this site.",
        ],
      },
      {
        id: "law",
        title: "Governing law",
        body: [
          "These terms are governed by the laws of India, and the courts of Bhavnagar, Gujarat have jurisdiction.",
        ],
      },
    ],
  },
  {
    slug: "shipping-policy",
    title: "Shipping Policy",
    tagline: "Lead times, freight and delivery terms",
    updatedAt: UPDATED,
    intro:
      "We ship worldwide by sea and air. This policy summarises our standard terms; your quotation states the exact terms for your order.",
    sections: [
      {
        id: "lead-times",
        title: "Lead times",
        body: [
          "Stock items ship within 7–10 working days of payment. Made-to-order and private-label products take 2–4 weeks, plus artwork approval time.",
        ],
      },
      {
        id: "incoterms",
        title: "Incoterms",
        body: ["We quote on the following Incoterms 2020 terms:"],
        bullets: [
          "EXW (Ex Works): you collect from our Bhavnagar facility.",
          "FOB (Free On Board): we deliver to the vessel at Pipavav or Mundra port.",
          "CIF (Cost, Insurance & Freight): we pay freight and insurance to your destination port.",
          "DAP / DDP to selected markets on request.",
        ],
      },
      {
        id: "transit",
        title: "Transit times",
        body: ["Typical sea transit from Gujarat ports:"],
        bullets: [
          "Middle East: 5–10 days",
          "Europe: 20–28 days",
          "North America: 28–35 days",
          "Asia Pacific: 12–22 days",
          "Africa: 15–25 days",
        ],
      },
      {
        id: "documents",
        title: "Export documents",
        body: [
          "Each shipment includes a commercial invoice, packing list, certificate of origin, COA and bill of lading or airway bill. Halal and Free Sale certificates are available on request.",
        ],
      },
      {
        id: "damage",
        title: "Damage & shortages",
        body: [
          "Inspect goods on arrival and report any damage or shortage within 7 days, with photos and the batch codes. For CIF shipments we will help you file an insurance claim.",
        ],
      },
    ],
  },
];
