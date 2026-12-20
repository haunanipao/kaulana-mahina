// MoonHeart.tsx
// This component displays the heart of the moon dial, showing the active moon's image and details.

import React, { useState } from "react";
import { Share2 } from "lucide-react"; // Swapped out generic Link icon for modern system share indicator
import { motion, AnimatePresence } from "motion/react";
import { HawaiianTerm } from "./HawaiianTerm";
import type { getCalendarMoonAppearance } from "../utils/lunarMath";
import { MoonArtwork } from "./MoonArtwork";
import { formatTime } from "../utils/timeUtils";
import MoonRiseIcon from "../assets/icon-moon-rise.svg";
import MoonSetIcon from "../assets/icon-moon-set.svg";

interface MoonHeartProps {
  activeMoon: {
    id: number;
    name: string;
    image: string;
    anahulu: string;
    traditional: string; // Added to interface to satisfy cleanTraditional typing context safely
  };
  appearance: ReturnType<typeof getCalendarMoonAppearance>;
  dateParam: string;
  isSouthernHemisphere: boolean;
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

export const MoonHeart = ({ 
  activeMoon, 
  appearance,
  dateParam,
  isSouthernHemisphere, 
  location,
  moonriseTime,
  moonsetTime,
  showObservationTimes,
  observationsLoading,
  observationsFailed,
  onRequestObservations,
}: MoonHeartProps) => {
  const illumination = Math.round(appearance.illuminatedFraction * 100);
  const displayRise = formatTime(moonriseTime);
  const displaySet = formatTime(moonsetTime);

  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = new URL(window.location.href);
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

  // Strip redundant moon name from the start of the description
  const cleanTraditional = activeMoon.traditional
    .replace(new RegExp(`^${activeMoon.name}[:\\s]*(means\\s+)?`, 'i'), (match) => {
      return match.toLowerCase().includes('means') ? 'Means ' : '';
    });

  // Consolidated content for the popover
  const consolidatedDescription = (
    <div className="space-y-3">
      <p className="text-[var(--color-accent-soft)] font-bold uppercase tracking-[0.2em] text-xs">
        Anahulu: {activeMoon.anahulu}
      </p>
      <p className="font-body text-sm text-white/90">
        <span className="font-semibold uppercase">{appearance.phaseName}</span>
        {" · "}{illumination}% illuminated
      </p>
      <p className="border-t border-white/15 pt-3 font-body font-light text-base leading-relaxed text-white/90">
        {cleanTraditional}
      </p>
    </div>
  );

  return (
    <div className="absolute z-5 flex flex-col items-center justify-center text-center w-[360px] h-[360px] sm:w-[380px] sm:h-[380px] md:w-[450px] md:h-[450px] p-6 md:p-10 rounded-full border moon-heart-surface pointer-events-none">
      
      {/* 1. ANIMATED MOON & NAME (INSTANT UPDATE) */}
      <div className="relative flex-1 w-full flex items-center justify-center pt-[10px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeMoon.id}-${isSouthernHemisphere}`}
            initial={{ opacity: 0, scale: 0.95, filter: "blur(15px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col items-center pointer-events-auto"
          >
            <div className="relative flex flex-col items-center group">
              <MoonArtwork
                night={activeMoon.id}
                appearance={appearance}
                alt={`Moon, ${illumination}% illuminated`}
                className={`heart-art w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] md:w-[240px] md:h-[240px] object-cover transition-transform duration-300 group-hover:scale-105
                  ${isSouthernHemisphere ? "rotate-180" : "rotate-0"}`}
              />

              <div className="heart-caption flex flex-col mt-[20px] gap-[10px]">
                <span className="text-[var(--color-accent-soft)] text-xs sm:text-sm md:text-xs font-body font-bold uppercase tracking-[0.5em]">
                  Moon {activeMoon.id} of 30 <br />
                  {activeMoon.anahulu}
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-body font-bold text-white tracking-tight group-hover:text-[var(--color-accent-soft)] transition-colors leading-tight">
                  {activeMoon.name}
                </h2>
                <span className="orbit-phase md:hidden text-sm font-body text-[#ffefd9]">
                  {appearance.phaseName} · {illumination}% illuminated
                </span>
              </div>
              <HawaiianTerm
                term={activeMoon.name}
                definition={consolidatedDescription}
                source="David Malo, Hawaiian Antiquities"
                showHighlight={false}
                triggerAsChild
              >
                <button
                  type="button"
                  aria-label={`About ${activeMoon.name}`}
                  className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                />
              </HawaiianTerm>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
        
      {/* 2. STABLE CELESTIAL TIMING (ASYNC UPDATE) */}
      <div className="flex flex-col items-center pointer-events-auto w-full">
        <div className="mt-[20px] observation-summary flex flex-col items-center border-t border-white/10 pt-[20px] gap-[20px] w-full">
          {location && (
            <div className="text-[11px] md:text-xs uppercase tracking-[0.6em] text-white/60 font-body font-bold text-center px-4 leading-loose whitespace-nowrap">
              {location.city}{location.country ? `, ${location.country}` : ""}
            </div>
          )}

          {showObservationTimes ? (
          <div className="flex items-center justify-center gap-[30px] md:gap-[50px] w-full">
            <div className="flex flex-col items-center gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <div 
                  className="w-5 h-5 md:w-6 md:h-6 bg-[var(--color-accent-soft)]/80"
                  style={{ 
                    maskImage: `url(${MoonRiseIcon})`,
                    WebkitMaskImage: `url(${MoonRiseIcon})`,
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                  }}
                />
                <span className="text-[11px] uppercase tracking-[0.3em] text-white/40 font-bold">Rise</span>
              </div>
              <motion.span 
                key={displayRise}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                className="text-xl sm:text-2xl md:text-3xl text-white font-light tabular-nums whitespace-nowrap"
              >
                {displayRise}
              </motion.span>
            </div>
            
            <div className="w-px h-[50px] bg-white/10" />

            <div className="flex flex-col items-center gap-[10px]">
              <div className="flex items-center gap-[10px]">
                <span className="text-[11px] uppercase tracking-[0.3em] text-white/40 font-bold">Set</span>
                <div 
                  className="w-5 h-5 md:w-6 md:h-6 bg-[var(--color-accent-soft)]/80"
                  style={{ 
                    maskImage: `url(${MoonSetIcon})`,
                    WebkitMaskImage: `url(${MoonSetIcon})`,
                    maskRepeat: 'no-repeat',
                    WebkitMaskRepeat: 'no-repeat',
                    maskPosition: 'center',
                    WebkitMaskPosition: 'center',
                    maskSize: 'contain',
                    WebkitMaskSize: 'contain',
                  }}
                />
              </div>
              <motion.span 
                key={displaySet}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                className="text-xl sm:text-2xl md:text-3xl text-white font-light tabular-nums whitespace-nowrap"
              >
                {displaySet}
              </motion.span>
            </div>
          </div>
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

          <div className="flex justify-center w-full pt-[5px] pb-[10px]">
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
    </div>
  );
};
