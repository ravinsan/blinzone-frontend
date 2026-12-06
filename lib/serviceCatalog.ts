import { serviceCategories } from "@/lib/serviceCategories";

type ServiceDefinition = {
  name: string;
  subcategory: string;
  id?: string;
};

const serviceDefinitions: Record<string, ServiceDefinition[]> = {
  cleaning: [
    { name: "Full Home Cleaning", subcategory: "Home Cleaning" },
    { name: "Kitchen Cleaning", subcategory: "Home Cleaning" },
    { name: "Routine House Cleaning", subcategory: "Home Cleaning" },
    { name: "Bathroom Deep Cleaning", subcategory: "Deep Cleaning" },
    { name: "Move-in / Move-out Cleaning", subcategory: "Deep Cleaning" },
    { name: "Window Deep Cleaning", subcategory: "Deep Cleaning" },
    { name: "Sofa Shampooing", subcategory: "Sofa & Carpet Cleaning" },
    { name: "Carpet Steam Cleaning", subcategory: "Sofa & Carpet Cleaning" },
    { name: "Mattress Cleaning", subcategory: "Sofa & Carpet Cleaning" },
    { name: "Office Cleaning", subcategory: "Deep Cleaning" },
  ],
  plumbing: [
    { name: "Leak Detection & Repair", subcategory: "Pipe Repair" },
    { name: "Drain Blockage Removal", subcategory: "Pipe Repair" },
    { name: "Water Tank Leak Repair", subcategory: "Pipe Repair" },
    { name: "Water Pump Repair", subcategory: "Pipe Repair" },
    { name: "Tap Leak Repair", subcategory: "Tap & Faucet Repair" },
    { name: "Faucet Installation", subcategory: "Tap & Faucet Repair" },
    { name: "Shower Mixer Repair", subcategory: "Tap & Faucet Repair" },
    { name: "Toilet Installation", subcategory: "Bathroom Fittings" },
    { name: "Washbasin Installation", subcategory: "Bathroom Fittings" },
    { name: "Bathroom Fixture Repair", subcategory: "Bathroom Fittings" },
  ],
  electrical: [
    { name: "Home Wiring Inspection", subcategory: "Wiring & Repairs" },
    { name: "Circuit Breaker Repair", subcategory: "Wiring & Repairs" },
    { name: "Power Fault Repair", subcategory: "Wiring & Repairs" },
    { name: "Inverter Connection", subcategory: "Wiring & Repairs" },
    { name: "Switchboard Repair", subcategory: "Switch & Socket Repair" },
    { name: "Socket Replacement", subcategory: "Switch & Socket Repair" },
    { name: "Smart Switch Setup", subcategory: "Switch & Socket Repair" },
    { name: "LED Light Installation", subcategory: "Lighting Installation" },
    { name: "Chandelier Installation", subcategory: "Lighting Installation" },
    { name: "Outdoor Lighting Setup", subcategory: "Lighting Installation" },
  ],
  "ac-appliances": [
    { name: "AC General Service", subcategory: "AC Service & Repair" },
    { name: "AC Deep Cleaning", subcategory: "AC Service & Repair" },
    { name: "AC Gas Refill", subcategory: "AC Service & Repair" },
    { name: "AC Breakdown Repair", subcategory: "AC Service & Repair" },
    { name: "Fridge Cooling Repair", subcategory: "Refrigerator Repair" },
    { name: "Refrigerator Installation", subcategory: "Refrigerator Repair" },
    { name: "Freezer Repair", subcategory: "Refrigerator Repair" },
    {
      name: "Washing Machine Installation",
      subcategory: "Washing Machine Repair",
    },
    { name: "Washer Drum Repair", subcategory: "Washing Machine Repair" },
    { name: "Washer Drain Repair", subcategory: "Washing Machine Repair" },
  ],
  "painting-carpentry": [
    {
      name: "Furniture Repair",
      subcategory: "Furniture Repair",
      id: "painting-carpentry-5",
    },
    {
      name: "Furniture Polishing",
      subcategory: "Furniture Repair",
      id: "painting-carpentry-6",
    },
    {
      name: "Cabinet Restoration",
      subcategory: "Furniture Repair",
      id: "painting-carpentry-7",
    },
    { name: "Door Repair", subcategory: "Carpentry", id: "painting-carpentry-8" },
    {
      name: "Wardrobe Installation",
      subcategory: "Carpentry",
      id: "painting-carpentry-9",
    },
    { name: "Custom Shelves", subcategory: "Carpentry", id: "painting-carpentry-10" },
  ],
  "pest-control": [
    { name: "Cockroach Treatment", subcategory: "General Pest Control" },
    { name: "Mosquito Control", subcategory: "General Pest Control" },
    { name: "Ant Control", subcategory: "General Pest Control" },
    { name: "General Home Pest Service", subcategory: "General Pest Control" },
    { name: "Termite Inspection", subcategory: "Termite Treatment" },
    { name: "Termite Treatment", subcategory: "Termite Treatment" },
    { name: "Wood Protection", subcategory: "Termite Treatment" },
    { name: "Bed Bug Treatment", subcategory: "Bed Bug Treatment" },
    {
      name: "Mattress Bed Bug Treatment",
      subcategory: "Bed Bug Treatment",
    },
    { name: "Upholstery Pest Treatment", subcategory: "Bed Bug Treatment" },
  ],
  "packers-movers": [
    { name: "1BHK Home Shifting", subcategory: "Local Shifting" },
    { name: "2BHK Home Shifting", subcategory: "Local Shifting" },
    { name: "Local Apartment Moving", subcategory: "Local Shifting" },
    { name: "Office Relocation", subcategory: "Local Shifting" },
    { name: "Fragile Item Packing", subcategory: "Home Packing" },
    { name: "Kitchen Packing", subcategory: "Home Packing" },
    { name: "Full Home Packing", subcategory: "Home Packing" },
    { name: "Furniture Disassembly", subcategory: "Furniture Moving" },
    { name: "Furniture Transport", subcategory: "Furniture Moving" },
    { name: "Furniture Assembly", subcategory: "Furniture Moving" },
  ],
  gardening: [
    { name: "Garden Cleanup", subcategory: "Garden Maintenance" },
    { name: "Seasonal Garden Maintenance", subcategory: "Garden Maintenance" },
    { name: "Hedge Trimming", subcategory: "Garden Maintenance" },
    { name: "Garden Soil Care", subcategory: "Garden Maintenance" },
    { name: "Lawn Mowing", subcategory: "Lawn Care" },
    { name: "Lawn Weed Removal", subcategory: "Lawn Care" },
    { name: "Lawn Fertilizing", subcategory: "Lawn Care" },
    { name: "Indoor Plant Care", subcategory: "Plant Care" },
    { name: "Plant Repotting", subcategory: "Plant Care" },
    { name: "Plant Installation", subcategory: "Plant Care" },
  ],
};

const imageIdsByCategory: Record<string, number[]> = {
  cleaning: [6196694, 6195274, 7492922, 9462302, 4239036],
  plumbing: [8488035, 8486978, 33388390, 35290675, 40701259],
  electrical: [17018103, 11837451, 33020762, 34526423, 4792525],
  "ac-appliances": [
    33671149, 41253532, 7347538, 40908585, 19493018, 31725399,
  ],
  "painting-carpentry": [
    6764282, 5768187, 5583126, 3778138, 5691518, 37663438,
  ],
  "pest-control": [32681811, 39564718, 18087296, 12895278, 4894608],
  "packers-movers": [7217904, 4246086, 7464682, 7203883, 15084344],
  gardening: [33162373, 38673906, 9709224, 11654274, 9724482],
};

export type HomeService = ServiceDefinition & {
  id: string;
  image: string;
  slug?: string;
};

export const serviceCatalog = serviceCategories.map((category) => ({
  ...category,
  services: serviceDefinitions[category.slug].map((service, index) => {
    const imageId =
      imageIdsByCategory[category.slug][
        index % imageIdsByCategory[category.slug].length
      ];

    return {
      ...service,
      id: service.id ?? `${category.slug}-${index + 1}`,
      image: `https://images.pexels.com/photos/${imageId}/pexels-photo-${imageId}.jpeg?auto=compress&cs=tinysrgb&w=900`,
    };
  }),
}));
