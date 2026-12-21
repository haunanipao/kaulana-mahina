export const palettes = {
  "deep-night": "Deep Night",
  "dusk-afterglow": "Dusk Afterglow",
  "blue-hour": "Blue Hour",
  midnight: "Midnight",
  "morning-haze": "Morning Haze",
} as const;

export type Palette = keyof typeof palettes;
export const paletteIds = Object.keys(palettes) as Palette[];
