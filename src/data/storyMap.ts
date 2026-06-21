/**
 * STORY_MAP
 * 
 * This is the "Command Center" for the narrative. 
 * Map a Moon ID (1-30) to a Story.
 * 
 */

export const STORY_MAP: Record<number, string> = {
  1: "kaahumanu",
  2: "kamehameha-the-great",
  3: "duke-kahanamoku",
  4: "tourist-loses-his-damn-mind",
  5: "",
  6: "",
  7: "",
  8: "",
  9: "",
  10: "",
  11: "",
  12: "",
  13: "",
  14: "",
  15: "",
  16: "",
  17: "",
  18: "",
  19: "",
  20: "",
  21: "",
  22: "",
  23: "",
  24: "",
  25: "",
  26: "",
  27: "",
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
