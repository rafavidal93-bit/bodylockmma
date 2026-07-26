export interface RankingRow {
  rank: "champ" | number;
  name: string;
  record: string;
}

export interface DivisionRanking {
  id: string;
  label: string;
  fighters: RankingRow[];
}

export const UFC_DIVISIONS: DivisionRanking[] = [
  {
    id: "ufc-heavyweight",
    label: "Heavyweight",
    fighters: [
      { rank: "champ", name: "J. Mercer", record: "20–1" },
      { rank: 1, name: "T. Volkan", record: "18–2" },
      { rank: 2, name: "D. Ruiz", record: "17–3" },
      { rank: 3, name: "P. Novak", record: "15–1" },
      { rank: 4, name: "A. Stone", record: "19–4" },
    ],
  },
  {
    id: "ufc-light-heavyweight",
    label: "Light Heavyweight",
    fighters: [
      { rank: "champ", name: "I. Petrov", record: "20–1" },
      { rank: 1, name: "L. Bauer", record: "18–2" },
      { rank: 2, name: "M. Turner", record: "17–3" },
      { rank: 3, name: "K. Adeyemi", record: "15–1" },
      { rank: 4, name: "R. Falk", record: "19–4" },
    ],
  },
  {
    id: "ufc-middleweight",
    label: "Middleweight",
    fighters: [
      { rank: "champ", name: "B. Alves", record: "20–1" },
      { rank: 1, name: "C. Dumas", record: "18–2" },
      { rank: 2, name: "S. Iwan", record: "17–3" },
      { rank: 3, name: "G. Rossi", record: "15–1" },
      { rank: 4, name: "H. Kwan", record: "19–4" },
    ],
  },
  {
    id: "ufc-welterweight",
    label: "Welterweight",
    fighters: [
      { rank: "champ", name: "D. Reyes", record: "20–1" },
      { rank: 1, name: "D. Costa", record: "18–2" },
      { rank: 2, name: "N. Belov", record: "17–3" },
      { rank: 3, name: "O. Wright", record: "15–1" },
      { rank: 4, name: "T. Nakamura", record: "19–4" },
    ],
  },
  {
    id: "ufc-lightweight",
    label: "Lightweight",
    fighters: [
      { rank: "champ", name: "M. Silva", record: "20–1" },
      { rank: 1, name: "A. Koval", record: "18–2" },
      { rank: 2, name: "E. Kane", record: "17–3" },
      { rank: 3, name: "J. Park", record: "15–1" },
      { rank: 4, name: "R. Duarte", record: "19–4" },
    ],
  },
  {
    id: "ufc-featherweight",
    label: "Featherweight",
    fighters: [
      { rank: "champ", name: "L. Antunes", record: "20–1" },
      { rank: 1, name: "K. Mori", record: "18–2" },
      { rank: 2, name: "V. Sato", record: "17–3" },
      { rank: 3, name: "B. Idris", record: "15–1" },
      { rank: 4, name: "C. Wren", record: "19–4" },
    ],
  },
  {
    id: "ufc-womens-flyweight",
    label: "Women's Flyweight",
    fighters: [
      { rank: "champ", name: "H. Brooks", record: "20–1" },
      { rank: 1, name: "C. Wu", record: "18–2" },
      { rank: 2, name: "N. Rahman", record: "17–3" },
      { rank: 3, name: "S. Ray", record: "15–1" },
      { rank: 4, name: "A. Diallo", record: "19–4" },
    ],
  },
];

export interface OrganisationInfo {
  id: string;
  label: string;
}

export const ORGANISATIONS: OrganisationInfo[] = [
  { id: "UFC", label: "UFC" },
  { id: "PFL", label: "PFL" },
  { id: "KSW", label: "KSW" },
  { id: "OCTAGON", label: "OCTAGON" },
  { id: "ACA", label: "ACA" },
  { id: "HEXAGONE", label: "HEXAGONE" },
  { id: "ARES", label: "ARES" },
  { id: "LFA", label: "LFA" },
  { id: "HEX", label: "HEX" },
  { id: "ETERNALMMA", label: "ETERNAL MMA" },
];
