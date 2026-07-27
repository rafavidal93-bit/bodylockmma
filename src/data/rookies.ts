export interface ProspectOfMonth {
  name: string;
  division: string;
  record: string;
  finishRate: string;
  age: string;
  bio: string;
  gender: "men" | "women";
}

export const PROSPECT_OF_MONTH: ProspectOfMonth = {
  name: "RICO VEGA",
  division: "Middleweight",
  record: "10–0",
  finishRate: "100%",
  age: "23",
  bio: "Undefeated at 10–0 with six first-round knockouts, the middleweight wrecking ball has finished every opponent inside the distance. Scouts have him a title contender within two years.",
  gender: "men",
};

export interface Prospect {
  name: string;
  division: string;
  record: string;
  note: string;
  gender: "men" | "women";
}

export const PROSPECTS: Prospect[] = [
  { name: "Kai Mendes", division: "Lightweight", record: "8–0", note: "100% finish rate", gender: "men" },
  { name: "Sofia Ray", division: "Flyweight", record: "6–0", note: "5 subs in 6", gender: "women" },
  { name: "Deon Clarke", division: "Welterweight", record: "9–1", note: "7 KOs", gender: "men" },
  { name: "Yuki Tan", division: "Featherweight", record: "7–0", note: "BJJ black belt", gender: "men" },
  { name: "Amara Diallo", division: "Bantamweight", record: "8–1", note: "Nat'l wrestling champ", gender: "women" },
  { name: "Rico Vega", division: "Middleweight", record: "10–0", note: "6 first-round KOs", gender: "men" },
  { name: "Nina Falk", division: "Strawweight", record: "7–0", note: "Undefeated as pro", gender: "women" },
  { name: "Omar Haddad", division: "Heavyweight", record: "6–0", note: "Every win by stoppage", gender: "men" },
];

export const FILTER_PILLS = [
  "All",
  "Heavyweight",
  "Middleweight",
  "Welterweight",
  "Lightweight",
  "Featherweight",
  "Women's",
];
