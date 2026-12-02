import type { Incoterm, ShippingSettings, ShippingZone } from "@/types";

/** Static demo freight rates from India (not live quotes). */
export const shippingZones: ShippingZone[] = [
  {
    region: "Middle East",
    port: "Jebel Ali / Dammam",
    rates: {
      sea: { perKgINR: 14, minINR: 6000, transitDays: "8–12" },
      air: { perKgINR: 120, minINR: 4500, transitDays: "2–4" },
    },
  },
  {
    region: "Europe",
    port: "Rotterdam / Felixstowe",
    rates: {
      sea: { perKgINR: 24, minINR: 9000, transitDays: "24–30" },
      air: { perKgINR: 210, minINR: 7500, transitDays: "4–6" },
    },
  },
  {
    region: "North America",
    port: "New York / Toronto",
    rates: {
      sea: { perKgINR: 30, minINR: 11000, transitDays: "30–38" },
      air: { perKgINR: 260, minINR: 9000, transitDays: "5–7" },
    },
  },
  {
    region: "Asia Pacific",
    port: "Singapore / Sydney",
    rates: {
      sea: { perKgINR: 20, minINR: 8000, transitDays: "14–22" },
      air: { perKgINR: 170, minINR: 6000, transitDays: "3–5" },
    },
  },
  {
    region: "Africa",
    port: "Lagos / Mombasa / Durban",
    rates: {
      sea: { perKgINR: 22, minINR: 8500, transitDays: "18–26" },
      air: { perKgINR: 230, minINR: 8000, transitDays: "4–7" },
    },
  },
];

export const incoterms: Incoterm[] = [
  {
    code: "EXW",
    name: "Ex Works",
    description: "You collect from our Bhavnagar facility and arrange all transport.",
    includes: { inland: false, freight: false, insurance: false },
  },
  {
    code: "FOB",
    name: "Free On Board",
    description: "We deliver to the Indian port and clear export; you pay sea/air freight.",
    includes: { inland: true, freight: false, insurance: false },
  },
  {
    code: "CIF",
    name: "Cost, Insurance & Freight",
    description: "We pay freight and marine insurance to your destination port.",
    includes: { inland: true, freight: true, insurance: true },
  },
];

export const shippingSettings: ShippingSettings = {
  inlandPerKgINR: 3,
  inlandMinINR: 2500,
  insuranceRate: 0.005,
  packagingFactor: 1.15,
};
