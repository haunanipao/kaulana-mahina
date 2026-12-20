const swatches = [
  ["Deep Night", "#06040d", "#d45096", "#d45096"],
  ["Dawn", "#393052", "#98728d", "#e3ac9e"],
  ["Morning", "#355675", "#88a8b7", "#e3c6a8"],
  ["Midday", "#2e537c", "#749fbb", "#b5c9ca"],
  ["Late Afternoon", "#3a5574", "#819bab", "#d5ac88"],
  ["Sunset", "#483064", "#a45a86", "#d99382"],
] as const;

export interface SkyFrame {
  base: string;
  glow: string;
  horizon: string;
  glowStrength: number;
  horizonStrength: number;
  ringStrength: number; // Retained for round-tripping existing palette files.
}

export const skyFrameNames = swatches.map(([name]) => name);
export const defaultSkyFrames: SkyFrame[] = swatches.map(([, base, glow, horizon], index) => ({
  base,
  glow,
  horizon,
  glowStrength: index >= 2 && index <= 4 ? 0.8 : 1,
  horizonStrength: [1, 1.5, 1.2, 1.2, 1.2, 1.5][index],
  ringStrength: index === 0 ? 1 : 0,
}));

export const isHexColour = (value: unknown): value is string =>
  typeof value === "string" && /^#[\da-f]{6}$/i.test(value);

const isStrength = (value: unknown, maximum: number): value is number =>
  typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= maximum;

export function parseSkyPalette(json: string): SkyFrame[] {
  const palette: unknown = JSON.parse(json);
  if (!palette || typeof palette !== "object" || !("version" in palette)
    || (palette.version !== 1 && palette.version !== 2)
    || !("frames" in palette) || !Array.isArray(palette.frames)) {
    throw new Error("Choose a Sky Colour Lab palette JSON file.");
  }
  const legacy = palette.version === 1;
  if (palette.frames.length !== (legacy ? 12 : swatches.length)) {
    throw new Error(legacy ? "Choose a version 1 palette with 12 frames." : "Choose a version 2 palette with 6 frames.");
  }

  const frames = palette.frames.map((frame: SkyFrame | null, index) => {
    if (!frame || !isHexColour(frame.base) || !isHexColour(frame.glow) || !isHexColour(frame.horizon)
      || !isStrength(frame.glowStrength, 2) || !isStrength(frame.horizonStrength, 2)
      || !isStrength(frame.ringStrength, 1)) {
      throw new Error(`Check the colours and strength values in frame ${index + 1}.`);
    }
    const { base, glow, horizon, glowStrength, horizonStrength, ringStrength } = frame;
    return { base, glow, horizon, glowStrength, horizonStrength, ringStrength };
  });
  return legacy ? [0, 2, 4, 6, 8, 9].map((index) => frames[index]) : frames;
}

export const serializeSkyPalette = (frames: SkyFrame[]) => JSON.stringify({ version: 2, frames }, null, 2);

export const minutesPerFrame = 240;
export const minutesPerDay = 1440;

export function interpolateSky(frames: SkyFrame[], minute: number) {
  const position = ((minute % minutesPerDay) + minutesPerDay) % minutesPerDay / minutesPerFrame;
  const index = Math.floor(position);
  const next = (index + 1) % frames.length;
  const amount = position - index;
  const start = frames[index];
  const end = frames[next];
  const mix = (a: string, b: string) => amount === 0 || a === b ? a
    : `color-mix(in oklab, ${a}, ${b} ${amount * 100}%)`;
  const blend = (a: number, b: number) => a + (b - a) * amount;

  return {
    base: mix(start.base, end.base),
    glow: mix(start.glow, end.glow),
    horizon: mix(start.horizon, end.horizon),
    glowStrength: blend(start.glowStrength, end.glowStrength),
    horizonStrength: blend(start.horizonStrength, end.horizonStrength),
  };
}
