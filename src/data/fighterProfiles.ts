export interface StatBox {
  label: string;
  value: string;
}

export interface PerformanceStat {
  label: string;
  percent: number;
}

export interface FightHistoryRow {
  result: "WIN" | "LOSS";
  opponent: string;
  method: string;
  event: string;
}

export interface FighterProfile {
  slug: string;
  name: string;
  nickname: string;
  gender: "men" | "women";
  division: string;
  rank: number;
  record: string;
  stats: StatBox[];
  bio: string;
  performance: PerformanceStat[];
  nextFight: {
    headline: string;
    subline: string;
    dateLine: string;
  };
  fightHistory: FightHistoryRow[];
}

const marcusSilva: FighterProfile = {
    slug: "marcus-silva",
    name: "MARCUS SILVA",
    nickname: '"The Lock"',
    gender: "men",
    division: "Lightweight",
    rank: 1,
    record: "18–2–0",
    stats: [
      { label: "Age", value: "28" },
      { label: "Height", value: "6'1\"" },
      { label: "Reach", value: "74\"" },
      { label: "Weight", value: "155" },
      { label: "Stance", value: "Orthodox" },
      { label: "Team", value: "Apex MT" },
      { label: "KO", value: "11" },
      { label: "SUB", value: "5" },
    ],
    bio: "A pressure-fighting lightweight out of Apex Muay Thai, Silva has finished eleven of his eighteen wins and rides a four-fight streak into his title shot at BL 171. Known for a relentless clinch game and a granite chin, he has never been finished.",
    performance: [
      { label: "Striking accuracy", percent: 58 },
      { label: "Takedown accuracy", percent: 47 },
      { label: "Takedown defence", percent: 82 },
      { label: "Finish rate", percent: 61 },
    ],
    nextFight: {
      headline: "VS KOVAL",
      subline: "BL 171 · Title Fight",
      dateLine: "Mar 15 · Dallas, TX",
    },
    fightHistory: [
      { result: "WIN", opponent: "vs D. Cross", method: "KO (punches) · R2 4:12", event: "BL 168" },
      { result: "WIN", opponent: "vs P. Nunez", method: "Submission (RNC) · R1 2:40", event: "BL 162" },
      { result: "WIN", opponent: "vs R. Vidal", method: "Decision (unanimous) · R3", event: "BL 157" },
      { result: "WIN", opponent: "vs J. Okafor", method: "TKO (knees) · R2 1:05", event: "BL 151" },
      { result: "LOSS", opponent: "vs A. Koval", method: "Decision (split) · R3", event: "BL 144" },
    ],
};

export const FIGHTER_PROFILES: Record<string, FighterProfile> = {
  "marcus-silva": marcusSilva,
  "m-silva": marcusSilva,
};
