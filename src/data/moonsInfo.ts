import img1Hilo from "../../public/moons/1.png";
import img2Hoaka from "../../public/moons/2.png";
import img3KuKahi from "../../public/moons/3.png";
import img4KuLua from "../../public/moons/4.png";
import img5KuKolu from "../../public/moons/5.png";
import img6KuPau from "../../public/moons/6.png";
import img7OleKuKahi from "../../public/moons/7.png";
import img8OleKuLua from "../../public/moons/8.png";
import img9OleKuKolu from "../../public/moons/9.png";
import img10OlePau from "../../public/moons/10.png";
import img11Huna from "../../public/moons/11.png";
import img12Mohala from "../../public/moons/12.png";
import img13Hua from "../../public/moons/13.png";
import img14Akua from "../../public/moons/14.png";
import img15Hoku from "../../public/moons/15.png";
import img16Mahealani from "../../public/moons/16.png";
import img17Kulu from "../../public/moons/17.png";
import img18LaAuKuKahi from "../../public/moons/18.png";
import img19LaAuKuLua from "../../public/moons/19.png";
import img20LaAuPau from "../../public/moons/20.png";
import img21OleKuKahi from "../../public/moons/21.png";
import img22OleKuLua from "../../public/moons/22.png";
import img23OlePau from "../../public/moons/23.png";
import img24KaloaKuKahi from "../../public/moons/24.png";
import img25KaloaKuLua from "../../public/moons/25.png";
import img26KaloaPau from "../../public/moons/26.png";
import img27Kane from "../../public/moons/27.png";
import img28Lono from "../../public/moons/28.png";
import img29Mauli from "../../public/moons/29.png";
import img30Muku from "../../public/moons/30.png";

export type MoonData = {
  id: number;
  name: string;
  anahulu: string;
  image: string;
  description: string;
  modernContext: string;
};

export const MOON_DATA: MoonData[] = [
  { id: 1, name: "Hilo", anahulu: "Hoʻonui", image: img1Hilo, description: "First night of the new moon. A faint sliver of light appears.", modernContext: "A time for new beginnings. Set intentions for the coming cycle." },
  { id: 2, name: "Hoaka", anahulu: "Hoʻonui", image: img2Hoaka, description: "Crescent moon. Shadows are cast.", modernContext: "Good for gathering strength. The energy starts to build." },
  { id: 3, name: "Kū Kahi", anahulu: "Hoʻonui", image: img3KuKahi, description: "First night of Kū. Growth is rapid.", modernContext: "Take action and push forward. Ideal for starting projects." },
  { id: 4, name: "Kū Lua", anahulu: "Hoʻonui", image: img4KuLua, description: "Second night of Kū. Root systems strengthen.", modernContext: "Continue the momentum. A strong day for work and focus." },
  { id: 5, name: "Kū Kolu", anahulu: "Hoʻonui", image: img5KuKolu, description: "Third night of Kū.", modernContext: "A productive time. Keep steady on your goals." },
  { id: 6, name: "Kū Pau", anahulu: "Hoʻonui", image: img6KuPau, description: "Last night of Kū.", modernContext: "Wrap up the initial push of new tasks before shifting gears." },
  { id: 7, name: "ʻOle Kū Kahi", anahulu: "Hoʻonui", image: img7OleKuKahi, description: "First night of ʻOle. A time of rest and low energy.", modernContext: "Pace yourself. Unproductive for physical work, good for reflection." },
  { id: 8, name: "ʻOle Kū Lua", anahulu: "Hoʻonui", image: img8OleKuLua, description: "Second night of ʻOle.", modernContext: "Maintain your rest. Avoid starting major endeavors." },
  { id: 9, name: "ʻOle Kū Kolu", anahulu: "Hoʻonui", image: img9OleKuKolu, description: "Third night of ʻOle.", modernContext: "Observe the environment. Excellent for meditation and planning." },
  { id: 10, name: "ʻOle Pau", anahulu: "Hoʻonui", image: img10OlePau, description: "Last night of ʻOle. Nearing the half moon.", modernContext: "Prepare for the transition into a higher energy phase." },
  { id: 11, name: "Huna", anahulu: "Poepoe", image: img11Huna, description: "The moon begins to round out, hiding its dark side.", modernContext: "Secrets may be revealed. A good time for deeper research." },
  { id: 12, name: "Mōhala", anahulu: "Poepoe", image: img12Mohala, description: "Blossoming moon. Energy is expanding.", modernContext: "Things begin to flourish. Ideal for social connections." },
  { id: 13, name: "Hua", anahulu: "Poepoe", image: img13Hua, description: "Fruitful moon. Almost fully round.", modernContext: "Abundance is near. Highly productive for creative endeavors." },
  { id: 14, name: "Akua", anahulu: "Poepoe", image: img14Akua, description: "Night of the gods. The moon is exceptionally bright.", modernContext: "High energy, sometimes unpredictable. Stay grounded." },
  { id: 15, name: "Hoku", anahulu: "Poepoe", image: img15Hoku, description: "Full moon. Complete illumination.", modernContext: "Peak energy. Celebrate achievements and reap what you've sown." },
  { id: 16, name: "Māhealani", anahulu: "Poepoe", image: img16Mahealani, description: "Night after the full moon. Still very bright.", modernContext: "Sustain your momentum. Great for finalizing important tasks." },
  { id: 17, name: "Kulu", anahulu: "Poepoe", image: img17Kulu, description: "The moon begins to 'drop' or wane.", modernContext: "Begin the process of releasing what no longer serves you." },
  { id: 18, name: "Lāʻau Kū Kahi", anahulu: "Poepoe", image: img18LaAuKuKahi, description: "First night of Lāʻau. Good for healing plants.", modernContext: "Focus on health and wellness. Time for physical care." },
  { id: 19, name: "Lāʻau Kū Lua", anahulu: "Poepoe", image: img19LaAuKuLua, description: "Second night of Lāʻau.", modernContext: "Continue healing practices. Nurture yourself and others." },
  { id: 20, name: "Lāʻau Pau", anahulu: "Poepoe", image: img20LaAuPau, description: "Last night of Lāʻau.", modernContext: "Finalize your wellness routines before the cycle shifts." },
  { id: 21, name: "ʻOle Kū Kahi", anahulu: "Hōʻemi", image: img21OleKuKahi, description: "First waning ʻOle. Energy drops again.", modernContext: "Slow down. Perfect for organizing and cleaning." },
  { id: 22, name: "ʻOle Kū Lua", anahulu: "Hōʻemi", image: img22OleKuLua, description: "Second waning ʻOle.", modernContext: "Continue clearing clutter, both physical and mental." },
  { id: 23, name: "ʻOle Pau", anahulu: "Hōʻemi", image: img23OlePau, description: "Last waning ʻOle.", modernContext: "Prepare for deep rest. Wind down active projects." },
  { id: 24, name: "Kāloa Kū Kahi", anahulu: "Hōʻemi", image: img24KaloaKuKahi, description: "First night of Kāloa. Deep ocean energy.", modernContext: "Reflect deeply. Time for introspection and gratitude." },
  { id: 25, name: "Kāloa Kū Lua", anahulu: "Hōʻemi", image: img25KaloaKuLua, description: "Second night of Kāloa.", modernContext: "Honor your roots and ancestors. Grounding energy." },
  { id: 26, name: "Kāloa Pau", anahulu: "Hōʻemi", image: img26KaloaPau, description: "Last night of Kāloa.", modernContext: "Let go of past grievances. Find peace in closure." },
  { id: 27, name: "Kāne", anahulu: "Hōʻemi", image: img27Kane, description: "Dedicated to the god Kāne. Very dark night.", modernContext: "Spiritual connection is strong. Trust your intuition." },
  { id: 28, name: "Lono", anahulu: "Hōʻemi", image: img28Lono, description: "Dedicated to the god Lono. The moon is barely visible.", modernContext: "A time for peace and quiet. Focus on family and harmony." },
  { id: 29, name: "Mauli", anahulu: "Hōʻemi", image: img29Mauli, description: "Last sliver of the moon. The 'breath' of life.", modernContext: "Deep rest. Gather your internal resources for the next cycle." },
  { id: 30, name: "Muku", anahulu: "Hōʻemi", image: img30Muku, description: "Completely dark moon. The end of the cycle.", modernContext: "Total reset. Rest, rejuvenate, and prepare for Hilo." }
];