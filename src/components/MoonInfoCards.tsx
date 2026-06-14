import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { useMoonStory, MoonStoryData } from "../hooks/useMoonStory";
import { MoonMediaCarousel } from "./MoonMediaCarousel";
import { MoonStoryNavigation } from "./MoonStoryNavigation";
import { MoonStoryContent } from "./MoonStoryContent";

interface Moon {
  id: number;
  name: string;
  traditional: string;
  history: MoonStoryData;
}

interface MoonInfoCardsProps {
  moon: Moon;
  moonriseTime: string;
  moonsetTime: string;
  location: string;
  onNavigate?: (id: number) => void;
}

export const MoonInfoCards = ({ moon, onNavigate }: MoonInfoCardsProps) => {
  const history = useMoonStory(moon.id, moon.history);

  const handleNext = () => {
    const nextId = (moon.id % 30) + 1;
    if (onNavigate) onNavigate(nextId);
  };

  const handlePrev = () => {
    const prevId = moon.id === 1 ? 30 : moon.id - 1;
    if (onNavigate) onNavigate(prevId);
  };

  const mediaItems = Array.isArray(history.heroMedia) ? history.heroMedia : [];

  return (
    <div className="relative z-10 w-full max-w-6xl mx-auto mt-[40px] md:-mt-[40px] mb-[80px] px-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={`history-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden liquid-glass border-white/20 rounded-[40px] flex flex-col"
        >
          <MoonMediaCarousel mediaItems={mediaItems} />
          
          <MoonStoryNavigation 
            moonName={moon.name} 
            moonId={moon.id} 
            onPrev={handlePrev} 
            onNext={handleNext} 
          />

          <MoonStoryContent history={history} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
