import { useState } from "react";
import { motion } from "motion/react";
import { Share2 } from "lucide-react";
import type { Moon } from "../data/moons";
import { formatTime } from "../utils/timeUtils";

interface MoonObservationsProps {
  activeMoon: Moon;
  dateParam: string;
  location: {
    city: string;
    country: string;
  } | null;
  moonriseTime?: string | null;
  moonsetTime?: string | null;
  showObservationTimes: boolean;
  observationsLoading: boolean;
  observationsFailed: boolean;
  onRequestObservations: () => void;
}

export function MoonObservations({
  activeMoon, dateParam, location, moonriseTime, moonsetTime, showObservationTimes,
  observationsLoading, observationsFailed, onRequestObservations,
}: MoonObservationsProps) {
  const displayRise = formatTime(moonriseTime);
  const displaySet = formatTime(moonsetTime);

  const [copied, setCopied] = useState(false);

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
          {location && (
            <div className="text-[11px] md:text-xs uppercase tracking-[0.6em] text-white/60 font-body font-bold text-center px-4 leading-loose whitespace-nowrap">
              {location.city}{location.country ? `, ${location.country}` : ""}
            </div>
          )}

          {showObservationTimes ? (
            <dl className="moon-times">
              {[["Moonrise", displayRise], ["Moonset", displaySet]].map(([label, time]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <motion.dd
                    key={time}
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 1 }}
                  >
                    {time}
                  </motion.dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="flex min-h-[70px] flex-col items-center justify-center gap-2 font-body">
              <button
                type="button"
                aria-disabled={observationsLoading}
                onClick={observationsLoading ? undefined : onRequestObservations}
                className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/90 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {observationsLoading ? "Loading local times…" : "Show local rise and set times"}
              </button>
              {observationsFailed && <p role="status" className="text-xs text-white/80">Local times unavailable. Try again.</p>}
            </div>
          )}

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
