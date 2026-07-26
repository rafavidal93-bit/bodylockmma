export interface FeaturedArticle {
  headline: string;
  blurb: string;
  meta: string;
}

export const FEATURED_ARTICLE: FeaturedArticle = {
  headline: "What new studies say about rehydration in combat sports",
  blurb:
    "We round up the latest peer-reviewed findings on how fighters recover fluid and performance after weigh-ins — and where the science is still unsettled.",
  meta: "Research roundup · 9 min read",
};

export interface NutritionArticle {
  headline: string;
  blurb: string;
  category: string;
  readTime: string;
}

export const ARTICLES: NutritionArticle[] = [
  {
    headline: "The science of the rehydration window",
    blurb:
      "A look at what current studies suggest about recovering fluid and glycogen after weigh-ins.",
    category: "Latest Research",
    readTime: "6 min read",
  },
  {
    headline: "How fighters eat around double sessions",
    blurb: "Reporting on the way pros time meals through hard training weeks.",
    category: "Fuelling",
    readTime: "5 min read",
  },
  {
    headline: "Sleep and the repair curve",
    blurb: "Why researchers point to the first 48 hours post-fight for recovery.",
    category: "Recovery",
    readTime: "7 min read",
  },
  {
    headline: "Creatine in combat sports: the evidence",
    blurb: "What the research actually says for explosive, weight-class athletes.",
    category: "Supplements",
    readTime: "8 min read",
  },
  {
    headline: "Reading hydration status",
    blurb: "How athletes and coaches monitor fluid balance in camp.",
    category: "Hydration",
    readTime: "4 min read",
  },
  {
    headline: "Protein intake: revisiting the numbers",
    blurb: "New reviews on how much protein combat athletes actually use.",
    category: "Latest Research",
    readTime: "6 min read",
  },
];

export const FILTER_PILLS = [
  "All",
  "Latest Research",
  "Fuelling",
  "Recovery",
  "Hydration",
  "Supplements",
];
