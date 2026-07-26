export interface ForumCategory {
  name: string;
  description: string;
  threads: number;
  posts: string;
}

export const CATEGORIES: ForumCategory[] = [
  {
    name: "Events & Fight Cards",
    description: "Predictions, results and live-fight threads",
    threads: 312,
    posts: "8.4k",
  },
  {
    name: "Rankings & Debates",
    description: "Argue the pound-for-pound and division lists",
    threads: 198,
    posts: "6.1k",
  },
  {
    name: "Technique",
    description: "Striking, grappling, film breakdowns",
    threads: 540,
    posts: "14.2k",
  },
  {
    name: "BJJ",
    description: "Gi, no-gi, competition and the arts",
    threads: 421,
    posts: "9.7k",
  },
  {
    name: "Off-Topic",
    description: "Everything outside the cage",
    threads: 233,
    posts: "5.3k",
  },
];

export interface RecentThread {
  title: string;
  category: string;
  author: string;
  replies: number;
  timeAgo: string;
}

export const RECENT_THREADS: RecentThread[] = [
  { title: "Silva vs Koval — who takes it?", category: "Events", author: "octagon_ned", replies: 312, timeAgo: "2m" },
  { title: "Is the new P4P #1 deserved?", category: "Rankings", author: "glovesUp", replies: 198, timeAgo: "11m" },
  { title: "Best guard passers in the game", category: "Technique", author: "matrat", replies: 87, timeAgo: "34m" },
  { title: "BJJ Worlds predictions thread", category: "BJJ", author: "lapelmaster", replies: 143, timeAgo: "1h" },
  { title: "Rookie watch: who breaks out in 2026?", category: "Off-Topic", author: "cageside", replies: 76, timeAgo: "2h" },
  { title: "Reyes new contract — good deal?", category: "Events", author: "fightnerd", replies: 54, timeAgo: "3h" },
];

export interface TopPoster {
  name: string;
  posts: string;
}

export const TOP_POSTERS: TopPoster[] = [
  { name: "octagon_ned", posts: "9.8k" },
  { name: "matrat", posts: "8.7k" },
  { name: "glovesUp", posts: "7.6k" },
  { name: "lapelmaster", posts: "6.5k" },
  { name: "cageside", posts: "5.4k" },
];

export const ONLINE_NOW = 2481;
