// This file defines the data for the 30 moons of the Hawaiian lunar calendar.

const MOON_NAMES = [
  "Hilo", "Hoaka", "Kū Kahi", "Kū Lua", "Kū Kolu", "Kū Pau",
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
  description: string;
  modernContext: string;
}

export const MOON_DATA: Moon[] = MOON_NAMES.map((name, i) => {
  const id = i + 1; // Array starts at 0, the moon number start at 1, eg in public/moons/1.png etc

  const moonInfo = {
    1: { description: "means twisted thread of light. First night of every month. ", modernContext: "A time for new beginnings. Set intentions for the coming cycle." },
    2: { description: " means the arch over a door of a house is name after this crescent moon. In pre-colonial times it was a day of prayer.", modernContext: "I like to call it the Banana Moon, but that's just silly." },
    3: { description: "First night of Kū. Growth is rapid.", modernContext: "Take action and push forward. Ideal for starting projects." },
    4: { description: "Second night of Kū. Root systems strengthen.", modernContext: "Continue the momentum. A strong day for work and focus." },
    5: { description: "Third night of Kū.", modernContext: "A productive time. Keep steady on your goals." },
    6: { description: "Last night of Kū.", modernContext: "Wrap up the initial push of new tasks before shifting gears." },
    7: { description: "Last day the moon rises while the sun is ascending", modernContext: "On this moon, in 26 January 1779, Kalani'opu'u gave his cloak to Captain Cook. It resided in Wellington, Aotearoa until they repatriated it back to Hawai'i, at the Bishop Museum. Mahalo Te Papa!" },
    8: { description: "The first day the sun is descending while the moon is seen rising.", modernContext: "Maintain your rest. Avoid starting major endeavors." },
    9: { description: "The second day the sun is descending while the moon is seen rising", modernContext: "Observe the environment. Excellent for meditation and planning." },
    10: { description: "The last day the sun is descending while the moon is seen rising", modernContext: "Prepare for the transition into a higher energy phase." },
    11: { description: "means hidden.", modernContext: "Secrets may be revealed. A good time for deeper research." },
    12: { description: "round like the shape of this moon. first day of The Kapu Kāne. people of pre-colonial time went to heiau for prayer (unfolded, developed, shining forth", modernContext: "Things begin to flourish. Ideal for social connections." },
    13: { description: "means round like an egg, or fruit (mango). pre-colonial times it was a day of prayer. second day of the The Kapu Kāne / hua", modernContext: "I mean, who doesn't like a mango?" },
    14: { description: "means god spiritual and is a well rounded moon. third night of The Kapu Kāne. in pre-colonial times it was a kapu day and night. hua", modernContext: "Pre full moon and full of mischief." },
    15: { description: "Full moon. Complete illumination.", modernContext: "I hear howling at the moon in Harry Potter films."},
    16: { description: "Night after the full moon. means the hazy moonlight of the waning full moon.", modernContext: "I have met women named Mahealani" },
    17: { description: "The moon begins to 'drop' or wane.", modernContext: "Begin the process of releasing what no longer serves you." },
    18: { description: "First night of Lāʻau. Good for healing plants.", modernContext: "Focus on health and wellness. Time for physical care." },
    19: { description: "Second night of Lāʻau.", modernContext: "Continue healing practices. Nurture yourself and others." },
    20: { description: "Last night of Lāʻau.", modernContext: "Finalize your wellness routines before the cycle shifts." },
    21: { description: "First waning ʻOle. Energy drops again.", modernContext: "Slow down. Perfect for organizing and cleaning." },
    22: { description: "Second waning ʻOle. Last Quarter", modernContext: "In January 1779, Kalani'opu'u gave his cloak to Captain Cook. It resided in Wellington, Aotearoa until they repatriated it back to Hawai'i." },
    23: { description: "last of Ole nights. pre-colonial - kapu began for akua kanaloa", modernContext: "Prepare for deep rest. Wind down active projects." },
    24: { description: "First night of Kāloa or Kanaloa wiht deep ocean energy.", modernContext: "Reflect deeply. Time for introspection and gratitude." },
    25: { description: "Second night of Kāloa. Pre-colonial, the end of kapu of akua Kanaloa", modernContext: "Honor your roots and ancestors. Grounding energy." },
    26: { description: "Last night of Kāloa.", modernContext: "Let go of past grievances. Find peace in closure." },
    27: { description: "Dedicated to the god Kāne, a major akua. pre-colonial - day of prayer", modernContext: "Spiritual connection is strong. Trust your intuition." },
    28: { description: "name of major akua. pre-colonial - end the prayers started on night of Kane. Devoted to the akua Lono, and yet said to still be under the kapu of Kāne, the solemnity remains", modernContext: "A time for peace and quiet. Focus on family and harmony." },
    29: { description: "Last sliver of the moon. The 'breath' of life. End of the Kapu Kāne goes Noa.  The name can mean a ghost or spirit, and this moon may or may not be seen. If it can be seen, look for its slim ghostly crescent leading the sun", modernContext: "Deep rest. Gather your internal resources for the next cycle." },
    30: { description: "means cut off. The end of the lunar month with then moon has disappeared. It is so close to the sun that the illuminated surface is away from the Earth. Tomorrow it will rise later and we may see the slim crescent of the Hilo moon once again.", modernContext: "New Moon. Total reset. Rest, rejuvenate, and prepare for Hilo." }
  };

  const info = moonInfo[id] || { description: "No description available.", modernContext: "No modern context available." }; // Fallback

  return {
    id: id,
    name: name,
    image: `/moons/${id}.png`,
    anahulu: id <= 10 ? "Hoʻonui/Growing" : id <= 20 ? "Poepoe/Rounding" : "Hoʻēmi/ Diminishing",
    description: info.description,
    modernContext: info.modernContext
  };
});