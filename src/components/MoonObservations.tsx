import { useState } from "react";
import { motion } from "motion/react";
import { Share2 } from "lucide-react";
import type { Moon } from "../data/moons";
import { formatTime, type TimeFormat } from "../utils/timeUtils";

import { ObservationPlace, type PlaceProps } from "./ObservationPlace";
import type { observe } from "../services/observations";

interface MoonObservationsProps extends PlaceProps {
  activeMoon: Moon;
  dateParam: string;
  timeFormat: TimeFormat;
  times: ReturnType<typeof observe> | null;
}

export function MoonObservations({
  activeMoon, dateParam, place, remembered, timeFormat, times, onChoose,
}: MoonObservationsProps) {
  const [copied, setCopied] = useState(false);

  const rise = ["Moonrise", times?.moonrise, times?.nextRise] as const;
  const set = ["Moonset", times?.moonset, times?.nextSet] as const;
  // When the Moon stays up all day, its next crossing is a set.
  const moonEvents = times?.moon === "above" || (times?.moonset && times.nextRise)
    ? [set, rise] : [rise, set];

  const handleShare = async () => {
    const url = new URL(window.location.href);
    url.hash = "";
    url.searchParams.set("date", dateParam);
    url.searchParams.set("moon", String(activeMoon.id));
    const shareData = {
      title: "Kaulana Mahina",
      text: `Check out tonight's Hawaiian Moon Phase: ${activeMoon.name}! 🌑`,
      url: url.href,
    };

    // 1. Mobile & Supported Systems Sheet Layer
    if (typeof window !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        // Soft catch: execution returns safely if the user manually dismisses or cancels the platform window
        console.log("Native web share cancelled or failed:", error);
      }
    }
    // 2. Desktop Universal Fallback
    else {
      try {
        await navigator.clipboard.writeText(shareData.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (error) {
        console.error("Desktop clipboard action fallback failure:", error);
      }
    }
  };

  return (
      <div className="flex flex-col items-center pointer-events-auto w-full">
        <div className="mt-[20px] observation-summary flex flex-col items-center pt-[20px] gap-[20px] w-full">
          <ObservationPlace place={place} remembered={remembered} onChoose={onChoose} />
          {times && <>
            {times.moon && <p className="font-body text-sm text-center">
              Moon {times.moon} the horizon all day
            </p>}
            <dl className="moon-times">
              {moonEvents.map(([label, time, next]) => (
                <div key={label}>
                  <dt>{next ? "Next " + label.toLowerCase() : label}</dt>
                  <motion.dd key={time ?? next?.day} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }}>
                    {time ? formatTime(time, timeFormat) : next ? <>
                      {formatTime(next.time, timeFormat)}
                      <span className="block font-body text-xs">{next.day}</span>
                    </> : "Unavailable"}
                  </motion.dd>
                </div>
              ))}
            </dl>
            <span className="font-body text-xs text-center">
              {times.sunset ? "Sunset · " + formatTime(times.sunset, timeFormat) : <>
                <strong className="block text-sm">{times.sun ?? "No sunset on this date"}</strong>
                {times.nextSun && <>
                  Next {times.sun === "Polar night" ? "sunrise" : "sunset"} · {times.nextSun.day} · {formatTime(times.nextSun.time, timeFormat)}
                </>}
              </>}
            </span>
          </>}

          <div className="flex justify-center w-full -mt-[10px] pt-[5px] pb-[20px]">
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[var(--color-accent-soft)] hover:bg-white/10 transition-colors active:scale-95 border border-transparent hover:border-white/10 cursor-pointer"
              title="Share current moon phase"
            >
              <Share2 size={14} aria-hidden="true" />
              <span className="sr-only">Share</span>
              <span aria-hidden="true" className="text-[10px] uppercase tracking-[0.2em] font-bold mt-0.5">
                {copied ? "Copied!" : "Share"}
              </span>
            </button>
            <span role="status" className="sr-only">{copied ? "Link copied" : ""}</span>
          </div>
        </div>
      </div>
  );
}
