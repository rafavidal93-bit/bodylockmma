export interface BrandOfMonth {
  name: string;
  blurb: string;
}

export const BRAND_OF_MONTH: BrandOfMonth = {
  name: "IRONCLAD",
  blurb:
    "Hand-stitched competition gloves trusted by champions across three organisations. Built to survive war and worn by six of our current top 15.",
};

export interface Brand {
  name: string;
  category: string;
  rating: number;
}

export const BRANDS: Brand[] = [
  { name: "Ironclad", category: "Gloves", rating: 5 },
  { name: "GuardUp", category: "Protective", rating: 4 },
  { name: "OctaGear", category: "Apparel", rating: 4 },
  { name: "FlowGi", category: "Gi / Kimono", rating: 5 },
  { name: "StrikeLab", category: "Gloves", rating: 4 },
  { name: "KO Nutrition", category: "Supplements", rating: 3 },
  { name: "GrappleX", category: "Gi / Kimono", rating: 5 },
  { name: "MatMonkey", category: "Apparel", rating: 4 },
  { name: "CageArmor", category: "Protective", rating: 4 },
  { name: "PoundForPound", category: "Apparel", rating: 5 },
  { name: "TapTech", category: "Gloves", rating: 3 },
  { name: "RollHard", category: "Gi / Kimono", rating: 4 },
];

export const FILTER_PILLS = [
  "All",
  "Gloves",
  "Gi / Kimono",
  "Apparel",
  "Protective",
  "Supplements",
];
