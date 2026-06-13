import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { AutoHighlight } from "../utils/hawaiianUtils";
import { parseMarkdownStory } from "../utils/storyEngine";
import { getStoryPath } from "../data/storyMap";

// Standard way to load ALL markdown files at once in Vite
const allStories = import.meta.glob('../data/stories/*.md', { query: '?raw', import: 'default', eager: true });

interface HeroMedia {
  type: "image" | "video";
  url: string;
  alt?: string;
  caption?: string;
  align?: "top" | "center" | "bottom";
  aspect?: "landscape" | "portrait" | "square";
  thumbnail?: string;
}

interface Moon {
  id: number;
  name: string;
  traditional: string;
  history: {
    title?: string;
    eventDate?: string;
    abstract?: string;
    story: string[];
    heroMedia?: HeroMedia[];
    sources: { label: string; url?: string }[];
  };
}

interface MoonInfoCardsProps {
  moon: Moon;
  moonriseTime: string;
  moonsetTime: string;
  location: string;
  onNavigate?: (id: number) => void;
}

export const MoonInfoCards = ({ moon, moonriseTime, moonsetTime, location, onNavigate }: MoonInfoCardsProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [displayHistory, setDisplayHistory] = useState(moon.history);
  
  // Handle Markdown migration via Story Map
  useEffect(() => {
    const fileName = getStoryPath(moon.id);
    if (!fileName) return;

    // Look up the content using both relative and clean keys
    const relativeKey = `../data/stories/${fileName}`;
    const cleanKey = fileName;
    
    const storyRaw = (allStories[relativeKey] || allStories[cleanKey]) as string;

    if (storyRaw) {
      const { metadata, story } = parseMarkdownStory(storyRaw);
      // PRIORITY: Markdown content
      setDisplayHistory({
        ...moon.history,
        title: metadata.title || moon.history.title,
        abstract: metadata.abstract || moon.history.abstract,
        eventDate: metadata.eventDate || moon.history.eventDate,
        story: story.length > 0 ? story : moon.history.story,
        // CRITICAL FIX: Only fallback if the metadata is actually missing or empty,
        // but remember that moon.history.sources is now always []!
        heroMedia: (metadata.heroMedia && metadata.heroMedia.length > 0) ? metadata.heroMedia : moon.history.heroMedia,
        sources: (metadata.sources && metadata.sources.length > 0) ? metadata.sources : moon.history.sources
      });
    } else {
      // FALLBACK: Original moons.ts content
      setDisplayHistory(moon.history);
    }
  }, [moon]);

  const handleNext = () => {
    const nextId = (moon.id % 30) + 1;
    if (onNavigate) onNavigate(nextId);
  };

  const handlePrev = () => {
    const prevId = moon.id === 1 ? 30 : moon.id - 1;
    if (onNavigate) onNavigate(prevId);
  };

  // CRITICAL FIX: Ensure the rest of the component uses 'displayHistory' and not 'moon.history'
  const history = displayHistory;
  
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, skipSnaps: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);

  // SAFETY CHECK: Ensure mediaItems is ALWAYS an array to prevent crashes
  const mediaItems = Array.isArray(history.heroMedia) ? history.heroMedia : [];

  const getObjectPosition = (align?: string) => {
    switch (align) {
      case "top": return "object-top";
      case "bottom": return "object-bottom";
      default: return "object-center";
    }
  };

  const getYoutubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  const renderMedia = (item: HeroMedia) => {
    const isSpecialAspect = item.aspect === "portrait" || item.aspect === "square";
    const objectPos = getObjectPosition(item.align);

    if (item.type === "video") {
      const embedUrl = getYoutubeEmbedUrl(item.url);
      return embedUrl ? (
        <iframe
          className="w-full h-full"
          src={embedUrl}
          title={item.caption || "Video"}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-white/50">Invalid Video</div>
      );
    }

    if (isSpecialAspect) {
      return (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-black/20">
          <div 
            className="absolute inset-0 scale-110 blur-3xl opacity-30 grayscale saturate-50 pointer-events-none"
            style={{ backgroundImage: `url(${item.url})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          />
          <img 
            src={item.url} 
            alt={item.alt || ""}
            className={`relative z-10 h-[90%] w-auto max-w-[90%] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-lg`}
          />
        </div>
      );
    }

    return (
      <img 
        src={item.url} 
        alt={item.alt || ""}
        className={`w-full h-full object-cover ${objectPos}`}
      />
    );
  };

  return (
    <div className="relative z-10 w-full max-w-6xl mx-auto mt-10 md:-mt-10 mb-20 px-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={`history-${moon.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden liquid-glass border-white/20 rounded-[2.5rem] flex flex-col"
        >
          {/* 1. MEDIA CAROUSEL */}
          <div className="relative w-full h-[350px] md:h-[500px] overflow-hidden group/carousel bg-black">
            {mediaItems.length > 0 ? (
              <div className="w-full h-full overflow-hidden" ref={emblaRef}>
                <div className="flex h-full">
                  {mediaItems.map((item, index) => (
                    <div className="relative flex-[0_0_100%] min-w-0 h-full cursor-pointer" key={index} onClick={scrollNext}>
                      {renderMedia(item)}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full bg-white/[0.02] flex items-center justify-center">
                 <div className="absolute inset-0 tapa-dots opacity-10" />
                 <span className="text-[20px] text-white/30 uppercase tracking-[0.8em] font-brand">
                   Landscape Hero 16:9
                 </span>
              </div>
            )}
            
            {/* Navigation Controls */}
            {mediaItems.length > 1 && (
              <>
                <div className="absolute top-1/2 -translate-y-1/2 left-4 z-50">
                   <button onClick={scrollPrev} className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all backdrop-blur-sm">
                    <ChevronLeft size={24} />
                  </button>
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 right-4 z-50">
                  <button onClick={scrollNext} className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all backdrop-blur-sm">
                    <ChevronRight size={24} />
                  </button>
                </div>
                
                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-50">
                  {mediaItems.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 rounded-full transition-all duration-300 ${i === selectedIndex ? 'w-8 bg-white' : 'w-1.5 bg-white/50'}`} 
                    />
                  ))}
                </div>
              </>
            )}

            {/* Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0514] via-transparent to-transparent opacity-60 pointer-events-none z-30" />
          </div>

          {/* CAPTION DISPLAY */}
          {mediaItems[selectedIndex] && mediaItems[selectedIndex].caption && (
             <div className="bg-white/5 p-6 text-white/70 font-body font-light italic text-sm md:text-base border-b border-white/10">
                {mediaItems[selectedIndex].caption}
             </div>
          )}

          {/* PERSISTENT NAVIGATION BAR */}
          <div className="bg-white/[0.02] px-8 md:px-16 py-6 border-b border-white/10 flex items-center justify-between gap-10">
            <button 
              onClick={handlePrev}
              className="flex items-center gap-3 text-white/40 hover:text-white transition-all group cursor-pointer"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-xs font-body uppercase tracking-[0.3em]">Prev Moʻolelo</span>
            </button>

            <div className="flex-1 flex justify-center">
               <span className="text-[10px] font-body font-bold uppercase tracking-[0.5em] text-white/40">
                 {moon.name} • Moon Phase {moon.id}
               </span>
            </div>

            <button 
              onClick={handleNext}
              className="flex items-center gap-3 text-white/40 hover:text-white transition-all group cursor-pointer text-right"
            >
              <span className="text-xs font-body uppercase tracking-[0.3em]">Next Moʻolelo</span>
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* 2. CONTENT AREA */}
          <div className="p-8 md:p-16 flex flex-col gap-10">
            <div className="flex flex-col gap-6 max-w-4xl">               
                <div className="flex flex-col gap-2">
                  <span className="text-white/40 font-body font-bold uppercase tracking-[0.3em] text-xs">
                    {history.eventDate || "Date Pending Research"}
                  </span>
                  <h3 className="text-3xl md:text-5xl font-brand text-white font-bold uppercase tracking-wider leading-tight">
                    {history.title || "Untitled Moʻolelo"}
                  </h3>
                </div>

                <p className="text-white/90 text-xl md:text-2xl font-body font-light leading-relaxed italic border-l-2 border-white/20 pl-6 my-4">
                  {history.abstract || "A research journey through the nights of the Hawaiian lunar cycle."}
                </p>
            </div>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.04, 0.62, 0.23, 0.98] }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col lg:flex-row gap-12 md:gap-20 pt-10 border-t border-white/10">
                    <div className="flex-1 lg:w-[65%] text-white/80 font-body font-light leading-relaxed text-lg">
                      {history.story.map((para, i) => (
                        <p key={i} className="mb-6">
                          <AutoHighlight text={para} />
                        </p>
                      ))}
                    </div>

                    <aside className="lg:w-[35%] flex flex-col gap-10">
                      <div className="sticky top-24 flex flex-col gap-8">
                        {history.sources && history.sources.length > 0 ? (
                          <div className="flex flex-col gap-6 p-8 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                            <h4 className="text-[12px] font-bold uppercase tracking-[0.4em] text-white/40 border-b border-white/10 pb-4">
                              References & Archives
                            </h4>
                            <ul className="flex flex-col gap-4">
                              {history.sources.map((source, i) => (
                                <li key={i}>
                                  {source.url ? (
                                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-start justify-between gap-3 group/link text-sm text-white/70 hover:text-white transition-colors">
                                      <span className="font-body font-light underline decoration-white/20 underline-offset-4">{source.label}</span>
                                      <ExternalLink size={14} className="mt-1 opacity-40 group-hover/link:opacity-100" />
                                    </a>
                                  ) : (
                                    <div className="text-sm text-white/50 font-body font-light leading-snug">{source.label}</div>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : (
                          <div className="h-64 rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center relative overflow-hidden">
                             <div className="absolute inset-0 tapa-dots opacity-20" />
                             <span className="text-[10px] text-white/20 uppercase tracking-[0.5em] text-center px-10 font-body leading-relaxed">
                               Further <br/> Research
                             </span>
                          </div>
                        )}
                      </div>
                    </aside>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-4 flex items-center gap-2 text-white/60 hover:text-white transition-colors font-body text-base font-semibold uppercase tracking-widest group"
            >
              {isExpanded ? (
                <>Collapse Story <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" /></>
              ) : (
                <>Read Full Moʻolelo <ChevronDown size={20} className="group-hover:-translate-y-1 transition-transform" /></>
              )}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
