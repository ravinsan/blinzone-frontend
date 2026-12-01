export const serviceCategories = [
  {
    name: "Cleaning",
    slug: "cleaning",
    subcategories: ["Home Cleaning", "Deep Cleaning", "Sofa & Carpet Cleaning"],
  },
  {
    name: "Plumbing",
    slug: "plumbing",
    subcategories: [
      "Pipe Repair",
      "Tap & Faucet Repair",
      "Bathroom Fittings",
    ],
  },
  {
    name: "Electrical",
    slug: "electrical",
    subcategories: [
      "Wiring & Repairs",
      "Switch & Socket Repair",
      "Lighting Installation",
    ],
  },
  {
    name: "AC & Appliances",
    slug: "ac-appliances",
    subcategories: [
      "AC Service & Repair",
      "Refrigerator Repair",
      "Washing Machine Repair",
    ],
  },
  {
    name: "Painting & Carpentry",
    slug: "painting-carpentry",
    subcategories: ["Furniture Repair", "Carpentry"],
  },
  {
    name: "Pest Control",
    slug: "pest-control",
    subcategories: ["General Pest Control", "Termite Treatment", "Bed Bug Treatment"],
  },
  {
    name: "Packers & Movers",
    slug: "packers-movers",
    subcategories: ["Local Shifting", "Home Packing", "Furniture Moving"],
  },
  {
    name: "Gardening",
    slug: "gardening",
    subcategories: ["Garden Maintenance", "Lawn Care", "Plant Care"],
  },
] as const;

export function serviceSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
