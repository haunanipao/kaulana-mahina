import React, { useState, useEffect, useCallback } from "react";
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HeroMedia } from "../hooks/useMoonStory";

interface MoonMediaCarouselProps {
  mediaItems: HeroMedia[];
}

export const MoonMediaCarousel = ({ mediaItems }: MoonMediaCarouselProps) => {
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
    <div className="flex flex-col">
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
        
        {mediaItems.length > 1 && (
          <>
            <div className="absolute top-1/2 -translate-y-1/2 left-[20px] z-50">
               <button onClick={scrollPrev} className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all backdrop-blur-sm">
                <ChevronLeft size={24} />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-[20px] z-50">
              <button onClick={scrollNext} className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all backdrop-blur-sm">
                <ChevronRight size={24} />
              </button>
            </div>
            
            <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 flex gap-[10px] z-50">
              {mediaItems.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === selectedIndex ? 'w-[30px] bg-white' : 'w-1.5 bg-white/50'}`} 
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0514] via-transparent to-transparent opacity-60 pointer-events-none z-30" />
      </div>

      {mediaItems[selectedIndex] && mediaItems[selectedIndex].caption && (
         <div className="bg-white/5 p-[25px] text-white/70 font-sans font-light italic text-sm md:text-base border-b border-white/10">
            {mediaItems[selectedIndex].caption}
         </div>
      )}
    </div>
  );
};
