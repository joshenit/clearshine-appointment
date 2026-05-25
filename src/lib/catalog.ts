export type Service = {
  id: string;
  name: string;
  priceCents: number;
  duration: number; // minutes
  description: string;
  includes: string[];
};

export type Addon = {
  id: string;
  name: string;
  priceCents: number;
};

export const SERVICES: Service[] = [
  {
    id: "basic-interior",
    name: "Basic Interior Detail",
    priceCents: 12000,
    duration: 90,
    description: "A thorough interior refresh that leaves your cabin spotless.",
    includes: [
      "Full vacuum",
      "Wipe down of all surfaces",
      "Door jams cleaned",
      "Trash removal",
      "Floor mats cleaned",
      "Light stain spot cleaning",
    ],
  },
  {
    id: "basic-exterior",
    name: "Basic Exterior Detail",
    priceCents: 10000,
    duration: 75,
    description: "Hand-washed, protected, and gleaming — driveway delivered.",
    includes: [
      "Hand wash",
      "Wheels & tires cleaned",
      "Tire shine applied",
      "Spray wax protection",
    ],
  },
  {
    id: "full-detail",
    name: "Full Detail",
    priceCents: 22000,
    duration: 180,
    description: "Our signature top-to-bottom transformation, inside and out.",
    includes: [
      "Full interior detail",
      "Full exterior detail",
      "Deep cleaning inside and out",
      "Longer lasting protection",
      "Windows cleaned in & out",
    ],
  },
];

export const ADDONS: Addon[] = [
  { id: "pet-hair", name: "Pet hair removal", priceCents: 2500 },
  { id: "seat-shampoo", name: "Seat shampoo / extraction", priceCents: 5000 },
  { id: "carpet-shampoo", name: "Carpet shampoo", priceCents: 5000 },
  { id: "engine-bay", name: "Engine bay cleaning", priceCents: 5000 },
  { id: "clay-bar", name: "Clay bar treatment", priceCents: 6500 },
  { id: "sealant", name: "Spray sealant", priceCents: 3000 },
  { id: "odor", name: "Odor removal", priceCents: 7000 },
];

export const TIME_SLOTS = [
  "08:00", "09:30", "11:00", "12:30", "14:00", "15:30", "17:00",
];

import { parse, format } from "date-fns";

export function formatTimeSlot(time24: string) {
  try {
    const d = parse(time24, "HH:mm", new Date());
    return format(d, "h:mm a");
  } catch (e) {
    return time24;
  }
}

export function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(0)}`;
}

export function computeTotal(serviceIds: string[], addonIds: string[]) {
  const s = SERVICES.filter((x) => serviceIds.includes(x.id)).reduce((a, x) => a + x.priceCents, 0);
  const a = ADDONS.filter((x) => addonIds.includes(x.id)).reduce((acc, x) => acc + x.priceCents, 0);
  return s + a;
}

export const BUSINESS = {
  name: "Clear & Clean Mobile Detailing",
  shortName: "Clear & Clean",
  phone: "(443) 534-9319",
  phoneHref: "tel:+14435349319",
  smsHref: "sms:+14435349319",
  tiktok: "https://www.tiktok.com/",
  instagram: "https://www.instagram.com/",
  hours: [
    { day: "Mon – Fri", time: "8:00 AM – 7:00 PM" },
    { day: "Saturday", time: "8:00 AM – 6:00 PM" },
    { day: "Sunday", time: "By appointment" },
  ],
};
