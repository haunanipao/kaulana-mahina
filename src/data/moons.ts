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
  const id = i + 1; // Array starts at 0, but the moon number start at 1, eg in public/moons/1.png etc

  // Manually extracted descriptions and modernContexts from moonsInfo.ts
  const moonInfo = {
    1: { description: "First night of the new moon. A faint sliver of light appears.", modernContext: "A time for new beginnings. Set intentions for the coming cycle." },
    2: { description: "Crescent moon. Shadows are cast.", modernContext: "Good for gathering strength. The energy starts to build." },
    3: { description: "First night of Kū. Growth is rapid.", modernContext: "Take action and push forward. Ideal for starting projects." },
    4: { description: "Second night of Kū. Root systems strengthen.", modernContext: "Continue the momentum. A strong day for work and focus." },
    5: { description: "Third night of Kū.", modernContext: "A productive time. Keep steady on your goals." },
    6: { description: "Last night of Kū.", modernContext: "Wrap up the initial push of new tasks before shifting gears." },
    7: { description: "First night of ʻOle. A time of rest and low energy.", modernContext: "Pace yourself. Unproductive for physical work, good for reflection." },
    8: { description: "Second night of ʻOle.", modernContext: "Maintain your rest. Avoid starting major endeavors." },
    9: { description: "Third night of ʻOle.", modernContext: "Observe the environment. Excellent for meditation and planning." },
    10: { description: "Last night of ʻOle. Nearing the half moon.", modernContext: "Prepare for the transition into a higher energy phase." },
    11: { description: "The moon begins to round out, hiding its dark side.", modernContext: "Secrets may be revealed. A good time for deeper research." },
    12: { description: "Blossoming moon. Energy is expanding.", modernContext: "Things begin to flourish. Ideal for social connections." },
    13: { description: "Fruitful moon. Almost fully round.", modernContext: "Abundance is near. Highly productive for creative endeavors." },
    14: { description: "Night of the gods. The moon is exceptionally bright.", modernContext: "High energy, sometimes unpredictable. Stay grounded." },
    15: { description: "Full moon. Complete illumination.", modernContext: "Peak energy. Celebrate achievements and reap what you've sown." },
    16: { description: "Night after the full moon. Still very bright.", modernContext: "Sustain your momentum. Great for finalizing important tasks." },
    17: { description: "The moon begins to 'drop' or wane.", modernContext: "Begin the process of releasing what no longer serves you." },
    18: { description: "First night of Lāʻau. Good for healing plants.", modernContext: "Focus on health and wellness. Time for physical care." },
    19: { description: "Second night of Lāʻau.", modernContext: "Continue healing practices. Nurture yourself and others." },
    20: { description: "Last night of Lāʻau.", modernContext: "Finalize your wellness routines before the cycle shifts." },
    21: { description: "First waning ʻOle. Energy drops again.", modernContext: "Slow down. Perfect for organizing and cleaning." },
    22: { description: "Second waning ʻOle.", modernContext: "Continue clearing clutter, both physical and mental." },
    23: { description: "Last waning ʻOle.", modernContext: "Prepare for deep rest. Wind down active projects." },
    24: { description: "First night of Kāloa. Deep ocean energy.", modernContext: "Reflect deeply. Time for introspection and gratitude." },
    25: { description: "Second night of Kāloa.", modernContext: "Honor your roots and ancestors. Grounding energy." },
    26: { description: "Last night of Kāloa.", modernContext: "Let go of past grievances. Find peace in closure." },
    27: { description: "Dedicated to the god Kāne. Very dark night.", modernContext: "Spiritual connection is strong. Trust your intuition." },
    28: { description: "Dedicated to the god Lono. The moon is barely visible.", modernContext: "A time for peace and quiet. Focus on family and harmony." },
    29: { description: "Last sliver of the moon. The 'breath' of life.", modernContext: "Deep rest. Gather your internal resources for the next cycle." },
    30: { description: "Completely dark moon. The end of the cycle.", modernContext: "Total reset. Rest, rejuvenate, and prepare for Hilo." }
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