import type { QualityContent } from "@/types";

export const quality: QualityContent = {
  intro: [
    "Every batch of WRAQAH product is tested before it leaves Bhavnagar, and each shipment travels with its Certificate of Analysis. We keep retained samples of every batch for 3 years, so any query can be traced back to the raw material.",
  ],
  pillars: [
    {
      icon: "ShieldCheck",
      title: "GMP manufacturing",
      description:
        "Separate gel, powder and liquid zones with documented hygiene and cleaning controls.",
    },
    {
      icon: "Award",
      title: "ISO 9001:2015",
      description:
        "A certified quality system covering sourcing, production, storage and dispatch.",
    },
    {
      icon: "Microscope",
      title: "In-house lab",
      description:
        "Microbial, physico-chemical and stability testing on site, backed by NABL partner labs.",
    },
    {
      icon: "Recycle",
      title: "Traceability",
      description:
        "Batch codes link every pack to its raw-material lot, test results and retained sample.",
    },
  ],
  labTests: [
    { parameter: "Total microbial count", method: "IS 14648 / USP <61>", limit: "< 1,000 CFU/g" },
    { parameter: "Yeast & mould", method: "IS 14648 / USP <61>", limit: "< 100 CFU/g" },
    {
      parameter: "Pathogens (E. coli, S. aureus, P. aeruginosa)",
      method: "USP <62>",
      limit: "Absent / g",
    },
    {
      parameter: "Heavy metals (Pb, As, Hg, Cd)",
      method: "ICP-MS (partner lab)",
      limit: "Within EU / ASEAN limits",
    },
    { parameter: "pH", method: "pH meter, 10% solution", limit: "Per product specification" },
    {
      parameter: "Viscosity (gels)",
      method: "Brookfield viscometer",
      limit: "Per product specification",
    },
    { parameter: "Stability", method: "Accelerated, 40 °C / 75% RH", limit: "3 months, no change" },
  ],
  regulatory: [
    {
      id: "india",
      title: "India",
      body: [
        "Cosmetic manufacturing licence from the State FDA, Gujarat, and AYUSH licence for Ayurvedic preparations. Registered exporter with an Import Export Code (IEC) from DGFT.",
      ],
    },
    {
      id: "usa",
      title: "United States (FDA)",
      body: [
        "Our facility can be registered under the US FDA cosmetics programme (MoCRA) on a buyer's request. Labels follow 21 CFR 701 with INCI ingredient lists. We do not make drug claims.",
      ],
    },
    {
      id: "eu",
      title: "European Union & UK (CE / CPNP)",
      body: [
        "Cosmetics do not carry a CE mark. For the EU and UK we supply the Product Information File (PIF) data, safety assessment inputs and INCI labelling your Responsible Person needs for CPNP or SCPN notification.",
      ],
    },
    {
      id: "gcc",
      title: "GCC & Middle East",
      body: [
        "Halal certification, Arabic label translations and support for registration with local authorities such as Dubai Municipality and SFDA.",
      ],
    },
  ],
  documents: [
    {
      title: "Sample Certificate of Analysis",
      description: "Batch test report for Pure Aloe Vera Gel.",
      href: "/docs/sample-certificate-of-analysis.pdf",
      sizeLabel: "PDF",
    },
    {
      title: "Sample GMP Certificate",
      description: "Good Manufacturing Practice compliance certificate.",
      href: "/docs/sample-gmp-certificate.pdf",
      sizeLabel: "PDF",
    },
    {
      title: "Sample ISO 9001:2015 Certificate",
      description: "Quality management system certificate.",
      href: "/docs/sample-iso-9001-certificate.pdf",
      sizeLabel: "PDF",
    },
  ],
  image: {
    src: "/images/quality/lab-testing.jpg",
    alt: "Quality analyst testing a sample of aloe vera gel in the laboratory",
    width: 1200,
    height: 900,
  },
};
