// This file defines the data for the 30 moons of the Hawaiian lunar calendar.

const MOON_NAMES = [
  "Hilo", "Ho‘aka", "Kū Kahi", "Kū Lua", "Kū Kolu", "Kū Pau",
  "ʻOle Kū Kahi", "ʻOle Kū Lua", "ʻOle Kū Kolu", "ʻOle Pau", "Huna",
  "Mōhala", "Hua", "Akua", "Hoku", "Māhealani", "Kulu",
  "Lāʻau Kū Kahi", "Lāʻau Kū Lua", "Lāʻau Pau", "ʻOle Kū Kahi", "ʻOle Kū Lua",
  "ʻOle Pau", "Kāloa Kū Kahi", "Kāloa Kū Lua", "Kāloa Pau", "Kāne",
  "Lono", "Mauli", "Muku"
];

export interface Moon {
  id: number;
  name: string;
  image: string;
  anahulu: string;
  traditional: string;
  history: {
    title?: string;
    eventDate?: string;
    abstract?: string;
    story: string[];
    heroMedia?: {
      type: "image" | "video";
      url: string;
      alt?: string;
      caption?: string;
      align?: "top" | "center" | "bottom";
      aspect?: "landscape" | "portrait" | "square";
      thumbnail?: string; // for video
    }[];
    sources: { label: string; url?: string }[];
  };
}

const TRADITIONAL_DESCRIPTIONS: Record<number, string> = {
  1: "Hilo means twisted thread of light. First night of every month. First night of The Kapu Kū.",
  2: "Ho‘aka means a bright arch. A day of prayer. Second night of The Kapu Kū.",
  3: "Kū Kahi: Day for punishing wrongdoers. First day the moon rises while the sun is ascending. Third night of The Kapu Kū.",
  4: "Kū Lua: The Kapu Kū is lifted in the morning.",
  5: "Kū Kolu: First night of the rising moon (at sunset).",
  6: "Kū Pau: Last day the moon rises while the sun is ascending. End of the Kū nights of the month.",
  7: "ʻOle Kū Kahi: The first day the sun is descending while the moon is seen rising.",
  8: "ʻOle Kū Lua: Second day the sun is descending while moon is seen rising.",
  9: "ʻOle Kū Kolu: The third day the sun is descending while the moon is seen rising.",
  10: "ʻOle Pau: The last day the sun is descending while the moon is seen rising. End of the Ole period and a return to social activity by the community.",
  11: "Huna: Means 'hidden' in thoughts and deeds.",
  12: "Mōhala: Means 'unfolded, developed, shining forth.' People went to heiau for prayer. First night of The Kapu Hua.",
  13: "Hua: Means 'fruit' or 'egg.' Day of prayer. Second night of The Kapu Hua.",
  14: "Akua: Means 'god, spirit.' A sacred, well-rounded moon. The Kapu Hua is lifted on the morning.",
  15: "Hoku: Traditionally a night of the full moon. And as the Full Moon is celebrated all over the world, this is a high point of social and spiritual energy.",
  16: "Māhealani: Hazy moonlight of the 'second' Full moon and a time for transition of social duties.",
  17: "Kulu: The rounded moon begins to wane as a gibbous waning moon.",
  18: "Lāʻau Kū Kahi: First night of Lāʻau. A good time to focus on end of month protocols.",
  19: "Lāʻau Kū Lua: Second night of Lāʻau. Nothing Sacred.",
  20: "Lāʻau Pau: Last night of Lāʻau.",
  21: "ʻOle Kū Kahi: First waning ʻOle night.",
  22: "ʻOle Kū Lua: Second day the sun is descending while the moon is seen rising.",
  23: "ʻOle Pau: Last of the ʻOle nights. First night of The Kapu Kāloa/Kanaloa.",
  24: "Kāloa Kū Kahi: Rituals for deep ocean energy were practiced for those that manage these protocols. Second night of The Kapu Kāloa/Kanaloa.",
  25: "Kāloa Kū Lua: The Kapu Kāloa/Kanaloa is lifted on the morning.",
  26: "Kāloa Pau: Last night of Kāloa/Kanaloa and transition towards the final nights of the moon cycle.",
  27: "Kāne: Day of prayer. First night of The Kapu Kāne, a major god.",
  28: "Lono: Night devoted to Lono with prayers, a major god; Second night of The Kapu Kāne.",
  29: "Mauli: A faint, ghostly crescent leading the sun. The last of the life force of the moon. The Kapu Kāne is lifted in the morning.",
  30: "Muku: Means 'cut off.' The new moon has disappeared because of the light of the rising sun and its illuminated surface faces away from the earth."
};

export const MOON_DATA: Moon[] = MOON_NAMES.map((name, i) => {
  const id = i + 1;

  return {
    id: id,
    name: name,
    image: `/moons/${id}.png`,
    anahulu: id <= 10 ? "Hoʻonui/Growing" : id <= 20 ? "Poepoe/Rounding" : "Hoʻēmi/Diminishing",
    traditional: TRADITIONAL_DESCRIPTIONS[id] || "No traditional description available.",
    history: {
      title: "",
      eventDate: "",
      abstract: "",
      story: [],
      heroMedia: [],
      sources: []
    }
  };
});

export function moonDescription(activeMoon: Moon) {
  // Strip redundant moon name from the start of the description
  return activeMoon.traditional
    .replace(new RegExp(`^${activeMoon.name}[:\\s]*(means\\s+)?`, 'i'), (match) => {
      return match.toLowerCase().includes('means') ? 'Means ' : '';
    });
}
