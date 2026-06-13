/**
 * STORY_MAP
 * 
 * This is the "Command Center" for the narrative. 
 * Map a Moon ID (1-30) to a Story.
 * 
 */

export const STORY_MAP: Record<number, string> = {
  1: "who-discovered-hawaii",
  2: "guided-by-the-stars-hokulea",
  3: "kamehameha-the-great",
  4: "the-birth-of-kaahumanu",
  5: "Kū Kolu",
  6: "Kū Pau",
  7: "the-arrival-of-the-lono-illusion",
  8: "the-reckoning-at-kealakekua-bay",
  9: "hua",
  10: "olepau",
  11: "the-dismantling-of-the-state-religion",
  12: "the-battle-of-kuamoo",
  13: "mohala",
  14: "ku-lua",
  15: "the-overthrow-of-the-hawaiian-kingdom",
  16: "mahealani",
  17: "kulu",
  18: "the-severance-of-the-aina-the-great-mahele",
  19: "laau-ku-lua",
  20: "laau-pau",
  21: "hawaii-homes-commission-act",
  22: "ole-ku-lua",
  23: "the-hawaiian-soul-of-dietrich-varez",
  24: "the-repatriation-of-kalaniopuus-regalia",
  25: "aloha-on-the-world-stage",
  26: "kohemalamalama-the-fight-for-kahoolawe",
  27: "tourist-loses-his-damn-mind",
  28: "lono",
  29: "mauli",
  30: "wahaula-heiau-claimed-by-pele",
  // Add more mappings as needed
  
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
