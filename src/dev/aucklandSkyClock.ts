import { Body, Observer, SearchRiseSet } from "astronomy-engine";
import { minutesPerDay, minutesPerFrame } from "./skyPalette";

const auckland = new Observer(-36.8485, 174.7633, 0);
const zone = "Pacific/Auckland";
const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
});
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: zone,
  hourCycle: "h23",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
});

function aucklandMinute(date: Date) {
  const [hour, minute, second] = timeFormat.format(date).split(":").map(Number);
  return hour * 60 + minute + second / 60;
}

export function createAucklandSkyClock() {
  let cachedDay = "";
  let sunrise: number | undefined;
  let sunset: number | undefined;

  return (now: Date) => {
    const parts = dayFormat.formatToParts(now);
    const day = ["year", "month", "day"].map((type) => parts.find((part) => part.type === type)?.value).join("-");
    if (day !== cachedDay) {
      cachedDay = day;
      // Noon UTC on the previous day is midnight or 01:00 in Auckland.
      const start = new Date(Date.parse(`${day}T12:00:00Z`) - 86_400_000);
      const rise = SearchRiseSet(Body.Sun, auckland, +1, start, 1);
      const set = SearchRiseSet(Body.Sun, auckland, -1, start, 1);
      sunrise = rise ? aucklandMinute(rise.date) : undefined;
      sunset = set ? aucklandMinute(set.date) : undefined;
    }

    const minute = aucklandMinute(now);
    if (sunrise === undefined || sunset === undefined) {
      return { minute, paletteMinute: minute, sunset };
    }

    const noon = (sunrise + sunset) / 2;
    const anchors = [
      0, sunrise, (sunrise + noon) / 2, noon, 16 * 60, sunset, minutesPerDay,
    ];
    const end = anchors.findIndex((value) => value > minute);
    const start = end - 1;
    const amount = (minute - anchors[start]) / (anchors[end] - anchors[start]);

    return { minute, paletteMinute: (start + amount) * minutesPerFrame, sunset, anchors };
  };
}
