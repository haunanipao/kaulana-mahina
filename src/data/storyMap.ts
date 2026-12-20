/**
 * STORY_MAP
 * 
 * This is the "Command Center" for the narrative. 
 * Map a Moon ID (1-30) to a Story.
 * 
 */

export const STORY_MAP: Record<number, string> = {
  1: "who-discovered-hawaii",
  2: "caste",
  3: "daughters-of-haumea",
  4: "kamehameha-the-great",
  5: "kaahumanu",
  6: "the-arrival-of-the-lono-illusion",
  7: "the-reckoning-at-kealakekua-bay",
  8: "the-dismantling-of-the-state-religion",
  9: "the-battle-of-kuamoo",
  10: "heiau-101",
  11: "the-arrival-of-the-lono-illusion",
  12: "moolelo-formatting-example",
  13: "",
  14: "wahaula-heiau-claimed-by-pele",
  15: "the-severance-of-the-aina-the-great-mahele",
  16: "the-overthrow-of-the-hawaiian-kingdom",
  17: "hawaiian-homes-commission-act",
  18: "duke-kahanamoku",
  19: "the-hawaiian-soul-of-dietrich-varez",
  20: "the-repatriation-of-kalaniopuus-regalia",
  21: "guided-by-the-stars-hokulea",
  22: "kohemalamalama-the-fight-for-kahoolawe",
  23: "tourist-loses-his-damn-mind",
  24: "",
  25: "",
  26: "",
  27: "",
  28: "",
  29: "kulu",
  30: "now-is-the-hour",

};

/**
 * Helper to get the file path from a moon ID
 */
export const getStoryPath = (moonId: number): string | null => {
  const slug = STORY_MAP[moonId];
  if (!slug) return null;
  
  // Now, the slug matches the filename exactly!
  // No more need for a manual mapping list.
  return `${slug}.md`;
};
