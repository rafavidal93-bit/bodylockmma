export type Gender = "men" | "women";

export interface DivisionInfo {
  id: string;
  label: string;
  weight: number;
  gender: Gender;
}

export const MEN_DIVISIONS: DivisionInfo[] = [
  { id: "men-flyweight", label: "Flyweight", weight: 125, gender: "men" },
  { id: "men-bantamweight", label: "Bantamweight", weight: 135, gender: "men" },
  { id: "men-featherweight", label: "Featherweight", weight: 145, gender: "men" },
  { id: "men-lightweight", label: "Lightweight", weight: 155, gender: "men" },
  { id: "men-welterweight", label: "Welterweight", weight: 170, gender: "men" },
  { id: "men-middleweight", label: "Middleweight", weight: 185, gender: "men" },
  { id: "men-light-heavyweight", label: "Light Heavy", weight: 205, gender: "men" },
  { id: "men-heavyweight", label: "Heavyweight", weight: 265, gender: "men" },
];

export const WOMEN_DIVISIONS: DivisionInfo[] = [
  { id: "women-strawweight", label: "Strawweight", weight: 115, gender: "women" },
  { id: "women-flyweight", label: "Flyweight", weight: 125, gender: "women" },
  { id: "women-bantamweight", label: "Bantamweight", weight: 135, gender: "women" },
  { id: "women-featherweight", label: "Featherweight", weight: 145, gender: "women" },
];

export const ALL_DIVISIONS = [...MEN_DIVISIONS, ...WOMEN_DIVISIONS];

export interface FighterRow {
  rank: number;
  name: string;
  country: string;
  record: string;
  move: "up" | "down" | "same";
  amount: number;
}

// Exact top-15 from the design handoff mockup for Men's Lightweight.
const MEN_LIGHTWEIGHT_TOP15: FighterRow[] = [
  { rank: 1, name: "Marcus Silva", country: "USA", record: "18–2", move: "same", amount: 3 },
  { rank: 2, name: "Andre Koval", country: "UKR", record: "15–1", move: "up", amount: 1 },
  { rank: 3, name: "Elias Kane", country: "USA", record: "13–3", move: "up", amount: 2 },
  { rank: 4, name: "Junho Park", country: "KOR", record: "16–4", move: "down", amount: 1 },
  { rank: 5, name: "Rafael Duarte", country: "BRA", record: "20–5", move: "same", amount: 2 },
  { rank: 6, name: "Tom Whitlock", country: "ENG", record: "14–2", move: "up", amount: 1 },
  { rank: 7, name: "Yuki Tanaka", country: "JPN", record: "17–3", move: "down", amount: 1 },
  { rank: 8, name: "Dmitri Sokolov", country: "RUS", record: "19–6", move: "up", amount: 2 },
  { rank: 9, name: "Omar Nasser", country: "MAR", record: "12–1", move: "up", amount: 3 },
  { rank: 10, name: "Leon Fischer", country: "GER", record: "15–5", move: "same", amount: 1 },
  { rank: 11, name: "Caleb Moore", country: "USA", record: "13–4", move: "down", amount: 1 },
  { rank: 12, name: "Pedro Nunez", country: "MEX", record: "16–7", move: "up", amount: 2 },
  { rank: 13, name: "Sam Okafor", country: "NGA", record: "11–2", move: "up", amount: 1 },
  { rank: 14, name: "Viktor Bauer", country: "CZE", record: "18–8", move: "same", amount: 1 },
  { rank: 15, name: "Kai Mendes", country: "BRA", record: "8–0", move: "up", amount: 4 },
];

const FIRST_NAMES = [
  "Marcus", "Andre", "Elias", "Junho", "Rafael", "Tom", "Yuki", "Dmitri", "Omar",
  "Leon", "Caleb", "Pedro", "Sam", "Viktor", "Kai", "Jonas", "Mateus", "Aleksander",
  "Diego", "Connor", "Bruno", "Ivan", "Hiroshi", "Malik", "Lucas", "Erik", "Rashid",
  "Noah", "Felix", "Sione",
];
const LAST_NAMES = [
  "Silva", "Koval", "Kane", "Park", "Duarte", "Whitlock", "Tanaka", "Sokolov",
  "Nasser", "Fischer", "Moore", "Nunez", "Okafor", "Bauer", "Mendes", "Petrov",
  "Costa", "Nowak", "Reyes", "Walsh", "Almeida", "Kuznetsov", "Sato", "Diallo",
  "Ferreira", "Larsen", "Haddad", "Bennett", "Kowalski", "Tupou",
];
const COUNTRIES = [
  "USA", "UKR", "KOR", "BRA", "ENG", "JPN", "RUS", "MAR", "GER", "MEX", "NGA",
  "CZE", "POL", "FRA", "AUS", "CAN", "IRE", "NED", "SWE", "ARG", "GEO", "KAZ",
];

function hashSeed(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}

/** Deterministic (non-random) placeholder rankings for a division. */
function generateDivision(divisionId: string, count: number): FighterRow[] {
  const seed = hashSeed(divisionId);
  const rows: FighterRow[] = [];
  for (let i = 0; i < count; i++) {
    const rank = i + 1;
    const fi = (seed + i * 7) % FIRST_NAMES.length;
    const li = (seed * 3 + i * 11) % LAST_NAMES.length;
    const ci = (seed + i * 5) % COUNTRIES.length;
    const wins = Math.max(6, 20 - Math.floor(rank / 1.4) - (i % 3));
    const losses = 1 + ((seed + i) % 6);
    const moveRoll = (seed + rank * 13) % 5;
    const move: FighterRow["move"] = moveRoll === 0 ? "down" : moveRoll <= 2 ? "up" : "same";
    const amount = 1 + ((seed + rank) % 4);
    rows.push({
      rank,
      name: `${FIRST_NAMES[fi]} ${LAST_NAMES[li]}`,
      country: COUNTRIES[ci],
      record: `${wins}–${losses}`,
      move,
      amount,
    });
  }
  return rows;
}

export function getDivisionFighters(divisionId: string, count = 30): FighterRow[] {
  if (divisionId === "men-lightweight") {
    const rest = generateDivision(divisionId, count - MEN_LIGHTWEIGHT_TOP15.length).map((r, i) => ({
      ...r,
      rank: MEN_LIGHTWEIGHT_TOP15.length + i + 1,
    }));
    return [...MEN_LIGHTWEIGHT_TOP15, ...rest].slice(0, count);
  }
  return generateDivision(divisionId, count);
}
