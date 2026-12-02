import type { AboutContent, ImageAsset } from "@/types";

const photo = (src: string, width: number, height: number, alt: string): ImageAsset => ({
  src,
  alt,
  width,
  height,
});

export const about: AboutContent = {
  intro: {
    eyebrow: "Our story",
    title: "From the coast of Gujarat to vanities around the world",
    body: [
      "RR Overseas began in 2016 in Bhavnagar, Gujarat, with one product: cold-processed aloe vera gel made from leaves grown a few hours from our door. Buyers in the Gulf asked for more, and the WRAQAH range grew to clays, skin care, hair care and traditional Ayurvedic blends.",
      "Today we supply distributors, retailers and private-label brands in more than 25 countries. We are still a family business, and we still believe a product is only as good as the plant it started from.",
    ],
    image: photo(
      "/images/about/bhavnagar-facility.jpg",
      1200,
      900,
      "The RR Overseas production unit in Bhavnagar, Gujarat",
    ),
  },
  mission: [
    {
      icon: "Target",
      title: "Our Mission",
      description:
        "Bring honest, effective Indian botanicals to every market, with the paperwork and consistency global buyers rely on.",
    },
    {
      icon: "Eye",
      title: "Our Vision",
      description:
        "Be the most trusted name in Indian herbal beauty exports, known for transparency from farm to finished pack.",
    },
    {
      icon: "Heart",
      title: "Our Values",
      description:
        "Natural ingredients, fair farmer partnerships, cruelty-free formulation and long-term relationships over quick sales.",
    },
  ],
  milestones: [
    {
      year: 2016,
      title: "Founded in Bhavnagar",
      description: "First aloe vera gel batches for local retail.",
    },
    {
      year: 2017,
      title: "First export",
      description: "Shipments to the UAE under the WRAQAH brand.",
    },
    {
      year: 2019,
      title: "GMP & ISO 9001",
      description: "New production unit certified for export.",
    },
    {
      year: 2021,
      title: "Private label launch",
      description: "OEM and custom packaging for partner brands.",
    },
    { year: 2023, title: "20 countries", description: "Distribution across five continents." },
    { year: 2025, title: "In-house lab", description: "Batch testing and COAs issued on site." },
  ],
  team: [
    {
      name: "Rahul Raval",
      role: "Founder & Managing Director",
      bio: "Leads sourcing and partner relationships, with 15 years in agri-exports.",
    },
    {
      name: "Riya Raval",
      role: "Director, Export & Compliance",
      bio: "Manages documentation, registrations and market entry for every destination.",
    },
    {
      name: "Dr. Meera Joshi",
      role: "Head of Quality",
      bio: "Pharmacist overseeing formulation, stability and batch release.",
    },
    {
      name: "Imran Shaikh",
      role: "Production Manager",
      bio: "Runs the Bhavnagar unit, from raw-material intake to dispatch.",
    },
  ],
  manufacturing: {
    title: "How we make it",
    body: [
      "Our unit at GIDC Chitra, Bhavnagar runs under GMP-aligned hygiene controls, with separate zones for gels, powders and liquids.",
      "Aloe leaves reach us within 24 hours of harvest. Clays are sun-dried, sieved and sterilised before packing.",
    ],
    image: photo(
      "/images/about/production-line.jpg",
      1200,
      900,
      "Aloe vera gel being filled into jars on the production line",
    ),
    steps: [
      {
        icon: "Sprout",
        title: "Sourcing",
        description: "Aloe, herbs and clays from audited farms and mines in Gujarat and Rajasthan.",
      },
      {
        icon: "FlaskConical",
        title: "Processing",
        description: "Cold-processing and gentle drying keep active compounds intact.",
      },
      {
        icon: "Microscope",
        title: "Testing",
        description: "Every batch is checked for microbes, heavy metals and pH.",
      },
      {
        icon: "Package",
        title: "Packing",
        description: "Filled, sealed and labelled to each market's rules.",
      },
      {
        icon: "Ship",
        title: "Dispatch",
        description: "Shipped by sea or air from Pipavav, Mundra or Ahmedabad.",
      },
    ],
  },
};
