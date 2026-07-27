// Deterministic assignment of the original 55-character pixel-art roster
// (40 men, 15 women — see /public/characters) to fighter records.
// A given name always maps to the same character, so the same fighter
// shows the same face everywhere on the site.

const MEN_COUNT = 40;
const WOMEN_COUNT = 15;

function hashSeed(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i++) h = (h * 31 + input.charCodeAt(i)) >>> 0;
  return h;
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export type CharacterGender = "men" | "women";

/** Returns the /public path to a character portrait for a given seed (e.g. a fighter's name). */
export function getCharacterSrc(seed: string, gender?: CharacterGender): string {
  const hash = hashSeed(seed);

  if (gender === "women") {
    const index = (hash % WOMEN_COUNT) + 1;
    return `/characters/f${pad2(index)}.png`;
  }
  if (gender === "men") {
    const index = (hash % MEN_COUNT) + 1;
    return `/characters/m${pad2(index)}.png`;
  }

  // No gender given: draw from the combined 55-character pool.
  const total = MEN_COUNT + WOMEN_COUNT;
  const pick = hash % total;
  if (pick < MEN_COUNT) return `/characters/m${pad2(pick + 1)}.png`;
  return `/characters/f${pad2(pick - MEN_COUNT + 1)}.png`;
}
