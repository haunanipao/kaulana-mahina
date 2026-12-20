import { describe, expect, it } from "vitest";
import { createAucklandSkyClock } from "./aucklandSkyClock";
import { defaultSkyFrames, interpolateSky, parseSkyPalette, serializeSkyPalette } from "./skyPalette";

describe("Auckland Sky Colour Lab", () => {
  it("reaches Late Afternoon at 16:00 and follows Auckland's seasonal sunset", () => {
    const clock = createAucklandSkyClock();
    const midday = clock(new Date("2026-12-08T00:59:00Z"));
    expect(midday.minute).toBe(13 * 60 + 59);
    expect(midday.paletteMinute).toBeGreaterThanOrEqual(12 * 60);
    expect(midday.paletteMinute).toBeLessThan(16 * 60);
    const lateAfternoon = clock(new Date("2026-12-08T03:00:00Z"));
    expect(lateAfternoon.minute).toBe(16 * 60);
    expect(interpolateSky(defaultSkyFrames, lateAfternoon.paletteMinute)).toEqual(
      interpolateSky(defaultSkyFrames, 16 * 60),
    );
    const summerEvening = clock(new Date("2026-12-08T05:00:00Z"));
    expect(summerEvening.minute).toBe(18 * 60);
    expect(summerEvening.paletteMinute).toBeGreaterThan(16 * 60);
    expect(summerEvening.paletteMinute).toBeLessThan(20 * 60);
    expect(summerEvening.sunset).toBeGreaterThan(20 * 60 + 15);
    expect(summerEvening.sunset).toBeLessThan(20 * 60 + 45);
    const nearSunset = clock(new Date("2026-12-08T07:30:00Z"));
    expect(Math.abs(nearSunset.paletteMinute - 20 * 60)).toBeLessThan(30);
    const winterEvening = clock(new Date("2026-06-08T06:00:00Z"));
    expect(winterEvening.minute).toBe(summerEvening.minute);
    expect(winterEvening.paletteMinute).toBeGreaterThan(20 * 60);
  });

  it("round-trips the six-frame palette and blends sunset back into Deep Night", () => {
    expect(defaultSkyFrames).toHaveLength(6);
    expect(parseSkyPalette(serializeSkyPalette(defaultSkyFrames))).toEqual(defaultSkyFrames);
    expect(interpolateSky(defaultSkyFrames, 20 * 60).base).toBe(defaultSkyFrames[5].base);
    expect(interpolateSky(defaultSkyFrames, 23 * 60).base).toContain("75%");
    expect(interpolateSky(defaultSkyFrames, 24 * 60)).toEqual(interpolateSky(defaultSkyFrames, 0));
  });
});
