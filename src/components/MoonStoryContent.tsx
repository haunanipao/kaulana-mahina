import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { MoonStoryData } from "../hooks/useMoonStory";

interface MoonStoryContentProps {
  history: MoonStoryData;
}

const StoryProse = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*\*[^*\n]+\*\*\*)/g).map((part, index) =>
      index % 2 === 1
        ? <i key={index} lang="haw" className="font-semibold">{part.slice(3, -3)}</i>
        : part,
    )}
  </>
);

export const MoonStoryContent = ({ history }: MoonStoryContentProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="p-[30px] md:p-[80px] flex flex-col gap-[40px]">
      <div className="flex flex-col gap-[25px] max-w-4xl">               
          <div className="flex flex-col gap-[10px]">
            <span className="text-white/40 font-body font-bold uppercase tracking-[0.3em] text-xs">
              {history.eventDate || "Date Pending Research"}
            </span>
            <h3 className="text-3xl md:text-5xl font-brand text-white font-bold uppercase tracking-wider leading-tight">
              {history.title || "Untitled Moʻolelo"}
            </h3>
          </div>

          <p className="text-white/90 text-xl md:text-2xl font-body font-light leading-relaxed italic border-l-2 border-white/20 pl-[25px] my-[20px]">
            <StoryProse text={history.abstract || "A journey through the historic nights of the Hawaiian lunar cycle. ***‘O nā hōkū nō nā kiu o ka lani***. —“The stars are the eyes of heaven.”"} />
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
            <div className="flex flex-col lg:flex-row gap-[50px] md:gap-[80px] pt-[40px] border-t border-white/10">
              <div className="flex-1 lg:w-[65%] text-white/80 font-body font-light leading-relaxed text-lg">
                {history.story.map((block, index) => {
                  if (typeof block !== "string" && block.type === "image") {
                    return (
                      <figure key={index} className="my-8 overflow-hidden rounded-2xl border border-white/10 bg-black/25">
                        <img src={block.src} alt={block.alt} loading="lazy" className="mx-auto max-h-[24rem] max-w-full object-contain" />
                        {block.caption && (
                          <figcaption className="border-t border-white/10 px-4 py-3 text-sm leading-snug text-white/75">
                            <StoryProse text={block.caption} />
                          </figcaption>
                        )}
                      </figure>
                    );
                  }
                  const text = typeof block === "string" ? block : block.text;
                  const prose = <StoryProse text={text} />;

                  if (typeof block !== "string" && block.type === "heading") {
                    return <h4 key={index} className="mb-3 mt-8 text-xl font-semibold text-white">{prose}</h4>;
                  }
                  if (typeof block !== "string" && block.type === "quote") {
                    return (
                      <blockquote key={index} className="relative my-9 border-y border-[var(--color-accent-soft)]/35 bg-white/[0.03] px-6 pb-6 pt-10 sm:px-9">
                        <span aria-hidden="true" className="absolute left-5 top-1 font-serif text-6xl leading-none text-[var(--color-accent-soft)]">“</span>
                        <p className="font-serif text-2xl italic leading-snug text-white sm:text-3xl">{prose}</p>
                      </blockquote>
                    );
                  }
                  return <p key={index} className="mb-[25px]">{prose}</p>;
                })}
              </div>

              <aside className="lg:w-[35%] flex flex-col gap-[40px]">
                
                <div className="sticky top-[100px] flex flex-col gap-[30px]">
                  {history.sources && history.sources.length > 0 ? (
                    <div className="flex flex-col gap-[25px] p-[30px] rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                      <h4 className="text-[12px] font-bold uppercase tracking-[0.4em] text-white/40 border-b border-white/10 pb-[15px]">
                        References & Archives
                      </h4>
                      
                      {/* Group sources by category if available */}
                      {Object.entries(
                        history.sources.reduce((acc: any, source: any) => {
                          const cat = source.category || "General Resources";
                          if (!acc[cat]) acc[cat] = [];
                          acc[cat].push(source);
                          return acc;
                        }, {})
                      ).map(([category, sources]: [string, any]) => (
                        <div key={category} className="flex flex-col gap-[12px]">
                          <h5 className="text-[10px] font-bold uppercase tracking-widest text-white/30">
                            {category}
                          </h5>
                          <ul className="flex flex-col gap-[10px]">
                            {sources.map((source: any, i: number) => (
                              <li key={i}>
                                {source.url ? (
                                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="flex items-start justify-between gap-[10px] group/link text-sm text-white/70 hover:text-white transition-colors">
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
                      ))}
                    </div>
                  ) : (
                    <div className="h-[250px] rounded-2xl border border-white/10 bg-white/[0.02] flex items-center justify-center relative overflow-hidden">
                       <div className="absolute inset-0 opacity-20" />
                       <span className="text-[20px] text-white/20 uppercase tracking-[0.5em] text-center px-[40px] font-body leading-relaxed">
                           Source Citations
                       </span>
                    </div>
                  )}
                </div>
                <div className="h-[250px] rounded-2xl border border-white/5 bg-white/[0.02] flex items-center justify-center relative overflow-hidden mt-15 padding-[30px]">
                       <div className="absolute inset-0 opacity-20"/>
                       <span className="text-[12px] uppercase tracking-[0.5em] text-left px-[40px] font-body text-primary leading-relaxed">
                           Mo'olelo are told with care and respect. Based on facts, history, scholarship, and opinion with the goal of sharing perspectives and insights.💜
                       </span>
                    </div>
              </aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        aria-expanded={isExpanded}
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-[10px] flex items-center gap-[10px] text-white/60 hover:text-white transition-colors font-body text-base font-semibold uppercase tracking-widest group"
      >
        {isExpanded ? (
          <>Collapse Story <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" /></>
        ) : (
          <>Read Full Moʻolelo <ChevronDown size={20} className="group-hover:-translate-y-1 transition-transform" /></>
        )}
      </button>
    </div>
  );
};
