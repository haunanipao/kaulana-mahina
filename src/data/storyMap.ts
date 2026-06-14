/**
 * STORY_MAP
 * 
 * This is the "Command Center" for the narrative. 
 * Map a Moon ID (1-30) to a Story.
 * 
 */

export const STORY_MAP: Record<number, string> = {
  1: "who-discovered-hawaii",
  2: "when-autocrats-ruled-the-islands",
  3: "kamehameha-the-great",
  4: "kaahumanu",
  5: "",
  6: "",
  7: "the-arrival-of-the-lono-illusion",
  8: "the-reckoning-at-kealakekua-bay",
  9: "the-death-of-kamehameha",
  10: "the-dismantling-of-the-state-religion",
  11: "the-battle-of-kuamoo",
  12: "the-severance-of-the-aina-the-great-mahele",
  13: "the-overthrow-of-the-hawaiian-kingdom",
  14: "the-apology",
  15: "aloha-on-the-world-stage",
  16: "kohemalamalama-the-fight-for-kahoolawe",
  17: "guided-by-the-stars-hokulea",
  18: "the-repatriation-of-kalaniopuus-regalia",
  19: "the-hawaiian-soul-of-dietrich-varez",
  20: "",
  21: "",
  22: "",
  23: "",
  24: "",
  25: "",
  26: "",
  27: "tourist-loses-his-damn-mind",
  28: "",
  29: "",
  30: "",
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
