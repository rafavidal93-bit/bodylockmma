// UFC division data below reflects the official UFC media-panel rankings
// published at ufc.com/rankings (last updated Jul 18, 2026). Update this file
// whenever the official rankings change.

export interface RankingRow {
  rank: "champ" | number;
  name: string;
}

export interface DivisionRanking {
  id: string;
  label: string;
  fighters: RankingRow[];
}

export const UFC_DIVISIONS: DivisionRanking[] = [
  {
    id: "ufc-flyweight",
    label: "Flyweight",
    fighters: [
      { rank: "champ", name: "Joshua Van" },
      { rank: 1, name: "Alexandre Pantoja" },
      { rank: 2, name: "Manel Kape" },
      { rank: 3, name: "Brandon Royval" },
      { rank: 4, name: "Tatsuro Taira" },
    ],
  },
  {
    id: "ufc-bantamweight",
    label: "Bantamweight",
    fighters: [
      { rank: "champ", name: "Petr Yan" },
      { rank: 1, name: "Merab Dvalishvili" },
      { rank: 2, name: "Sean O'Malley" },
      { rank: 3, name: "Umar Nurmagomedov" },
      { rank: 4, name: "Mario Bautista" },
    ],
  },
  {
    id: "ufc-featherweight",
    label: "Featherweight",
    fighters: [
      { rank: "champ", name: "Alexander Volkanovski" },
      { rank: 1, name: "Movsar Evloev" },
      { rank: 2, name: "Diego Lopes" },
      { rank: 3, name: "Lerone Murphy" },
      { rank: 4, name: "Aljamain Sterling" },
    ],
  },
  {
    id: "ufc-lightweight",
    label: "Lightweight",
    fighters: [
      { rank: "champ", name: "Justin Gaethje" },
      { rank: 1, name: "Ilia Topuria" },
      { rank: 2, name: "Arman Tsarukyan" },
      { rank: 3, name: "Charles Oliveira" },
      { rank: 4, name: "Max Holloway" },
    ],
  },
  {
    id: "ufc-welterweight",
    label: "Welterweight",
    fighters: [
      { rank: "champ", name: "Islam Makhachev" },
      { rank: 1, name: "Ian Machado Garry" },
      { rank: 2, name: "Carlos Prates" },
      { rank: 3, name: "Michael Morales" },
      { rank: 4, name: "Jack Della Maddalena" },
    ],
  },
  {
    id: "ufc-middleweight",
    label: "Middleweight",
    fighters: [
      { rank: "champ", name: "Sean Strickland" },
      { rank: 1, name: "Khamzat Chimaev" },
      { rank: 2, name: "Dricus Du Plessis" },
      { rank: 3, name: "Nassourdine Imavov" },
      { rank: 4, name: "Brendan Allen" },
    ],
  },
  {
    id: "ufc-light-heavyweight",
    label: "Light Heavyweight",
    fighters: [
      { rank: "champ", name: "Carlos Ulberg" },
      { rank: 1, name: "Magomed Ankalaev" },
      { rank: 2, name: "Jiří Procházka" },
      { rank: 3, name: "Alex Pereira" },
      { rank: 4, name: "Jan Błachowicz" },
    ],
  },
  {
    id: "ufc-heavyweight",
    label: "Heavyweight",
    fighters: [
      { rank: "champ", name: "Tom Aspinall" },
      { rank: 1, name: "Ciryl Gane" },
      { rank: 2, name: "Alexander Volkov" },
      { rank: 3, name: "Sergei Pavlovich" },
      { rank: 4, name: "Josh Hokit" },
    ],
  },
  {
    id: "ufc-womens-strawweight",
    label: "Women's Strawweight",
    fighters: [
      { rank: "champ", name: "Mackenzie Dern" },
      { rank: 1, name: "Zhang Weili" },
      { rank: 2, name: "Tatiana Suarez" },
      { rank: 3, name: "Virna Jandiroba" },
      { rank: 4, name: "Yan Xiaonan" },
    ],
  },
  {
    id: "ufc-womens-flyweight",
    label: "Women's Flyweight",
    fighters: [
      { rank: "champ", name: "Valentina Shevchenko" },
      { rank: 1, name: "Natalia Silva" },
      { rank: 2, name: "Manon Fiorot" },
      { rank: 3, name: "Alexa Grasso" },
      { rank: 4, name: "Erin Blanchfield" },
    ],
  },
  {
    id: "ufc-womens-bantamweight",
    label: "Women's Bantamweight",
    fighters: [
      { rank: "champ", name: "Kayla Harrison" },
      { rank: 1, name: "Julianna Peña" },
      { rank: 2, name: "Raquel Pennington" },
      { rank: 3, name: "Joselyne Edwards" },
      { rank: 4, name: "Norma Dumont" },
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
