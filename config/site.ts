import type { SocialLink } from "@/types";

/** Global site configuration. No environment variables are required. */
export const siteConfig = {
  name: "RR OVERSEAS",
  tagline: "Beauty • Quality • Global Reach",
  shortTagline: "Exporting Beauty from India to the World",
  brand: "WRAQAH",
  description:
    "RR Overseas is a Bhavnagar-based exporter of premium herbal beauty-care products: aloe vera gel, bentonite clay, skin care, hair care and herbal beauty care under the WRAQAH brand.",
  url: "https://rr-overseas.vercel.app",
  email: "info@rroverseas.in",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  location: "Bhavnagar, Gujarat, India",
  address: {
    street: "Plot 24, GIDC Industrial Estate, Chitra",
    city: "Bhavnagar",
    state: "Gujarat",
    postalCode: "364004",
    country: "India",
  },
  businessHours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
  /** Digits only, international format, used to build wa.me links. */
  whatsappNumber: "919876543210",
  whatsappMessage: "Hello RR Overseas, I would like to know more about your WRAQAH products.",
  social: [
    { label: "Facebook", href: "https://facebook.com/" },
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "YouTube", href: "https://youtube.com/" },
  ] satisfies SocialLink[],
  /**
   * Optional Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxx").
   * Leave blank: forms then show a local success state without sending.
   */
  formspreeEndpoint: "",
  foundedYear: 2016,
} as const;

export type SiteConfig = typeof siteConfig;
