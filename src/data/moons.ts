const MOON_NAMES = [
  "Hilo", "Hoaka", "Kū Kahi", "Kū Lua", "Kū Kolu", "Kū Pau", 
  "ʻOle Kū Kahi", "ʻOle Kū Lua", "ʻOle Kū Kolu", "ʻOle Pau", "Huna", 
  "Mōhala", "Hua", "Akua", "Hoku", "Māhealani", "Kulu", 
  "Lāʻau Kū Kahi", "Lāʻau Kū Lua", "Lāʻau Pau", "ʻOle Kū Kahi", "ʻOle Kū Lua", 
  "ʻOle Pau", "Kāloa Kū Kahi", "Kāloa Kū Lua", "Kāloa Pau", "Kāne", 
  "Lono", "Mauli", "Muku"
];

export const MOON_DATA = MOON_NAMES.map((name, i) => {
  const id = i+1 ; // Array starts at 0, but your moons start at 1
  return {
    id: id,
    name: name,
    image: `/moons/${id}.png`, // This looks for public/moons/1.png, etc.
    anahulu: id <= 10 ? "Hoʻonui" : id <= 20 ? "Poepoe" : "Hoʻēmi"
  };
});