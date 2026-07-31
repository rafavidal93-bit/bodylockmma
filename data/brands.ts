export interface BrandOfMonth {
  name: string;
  blurb: string;
}

export const BRAND_OF_MONTH: BrandOfMonth = {
  name: "VENUM",
  blurb:
    "One of the biggest names in combat sports gear. Venum has outfitted fighters and promotions worldwide with gloves, apparel, and equipment across MMA, boxing, and Muay Thai.",
};

export interface Brand {
  name: string;
  category: string;
  specialty: string;
}

export const BRANDS: Brand[] = [
  { name: "Venum", category: "Gloves", specialty: "Fight gear worn by pros worldwide" },
  { name: "Hayabusa", category: "Gloves", specialty: "Premium MMA & Muay Thai gloves" },
  { name: "Fairtex", category: "Gloves", specialty: "Muay Thai-rooted striking gear" },
  { name: "Engage", category: "Gloves", specialty: "Gloves & rashguards from India's fight scene" },
  { name: "Wicked One", category: "Apparel", specialty: "French combat sports apparel since 1998" },
  { name: "StreetX", category: "Apparel", specialty: "Aussie fight wear & streetwear since 2011" },
  { name: "Champion", category: "Apparel", specialty: "Classic athletic apparel staple" },
  { name: "Under Armour", category: "Apparel", specialty: "Global performance apparel giant" },
  { name: "Tatami Fightwear", category: "Gi / Kimono", specialty: "BJJ gis & competition wear" },
  { name: "Fuji Sports", category: "Gi / Kimono", specialty: "Grappling gis since 1972" },
  { name: "Shock Doctor", category: "Protective", specialty: "Mouthguards & protective gear" },
  { name: "Onnit", category: "Supplements", specialty: "Performance supplements" },
];

export const FILTER_PILLS = [
  "All",
  "Gloves",
  "Gi / Kimono",
  "Apparel",
  "Protective",
  "Supplements",
];
