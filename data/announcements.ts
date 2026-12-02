import type { Announcement } from "@/types";

export const announcements: Announcement[] = [
  {
    id: "a-1",
    message: "Now exporting to 25+ countries across 5 continents",
    href: "/export-wholesale",
    active: true,
  },
  {
    id: "a-2",
    message: "Private label & bulk orders welcome: request a quote today",
    href: "/contact",
    active: true,
  },
  {
    id: "a-3",
    message: "GMP, ISO 9001 & Halal certified manufacturing",
    href: "/quality-compliance",
    active: true,
  },
  { id: "a-4", message: "Seasonal offer: free samples on first wholesale enquiry", active: false },
];
