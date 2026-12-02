import type { Certification } from "@/types";

export const certifications: Certification[] = [
  {
    id: "c-gmp",
    name: "Good Manufacturing Practice",
    shortName: "GMP",
    description: "WHO-GMP aligned manufacturing processes and hygiene controls.",
    issuer: "State FDA, Gujarat",
  },
  {
    id: "c-iso",
    name: "ISO 9001:2015",
    shortName: "ISO 9001",
    description: "Certified quality management system across sourcing, production and dispatch.",
    issuer: "Accredited Certification Body",
  },
  {
    id: "c-halal",
    name: "Halal Certified",
    shortName: "Halal",
    description: "Formulations and facilities certified for Halal compliance.",
    issuer: "Halal Certification Authority",
  },
  {
    id: "c-iec",
    name: "Import Export Code",
    shortName: "IEC",
    description: "Registered exporter with the Directorate General of Foreign Trade.",
    issuer: "DGFT, Government of India",
  },
  {
    id: "c-ayush",
    name: "AYUSH Licensed",
    shortName: "AYUSH",
    description: "Licensed for the manufacture of Ayurvedic cosmetic preparations.",
    issuer: "Ministry of AYUSH",
  },
  {
    id: "c-cruelty-free",
    name: "Cruelty Free",
    shortName: "Cruelty Free",
    description: "No animal testing at any stage of formulation or production.",
    issuer: "Self-declared policy",
  },
];
