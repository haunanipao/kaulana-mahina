import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, BookOpen, Archive, Palette, Newspaper, Globe } from 'lucide-react';
import { SOURCES_DATA, Source } from '../data/sourcesData';

const categoryIcons: Record<string, React.ReactNode> = {
  "Indigenous Histories & Literature": <BookOpen size={20} />,
  "Digital Archives & Records": <Archive size={20} />,
  "Native Hawaiian Art & Media": <Palette size={20} />,
  "Contemporary Analysis & News": <Newspaper size={20} />,
  "Community & Cultural Organizations": <Globe size={20} />
};

export const Sources = () => {
  return (
    <section id="sources" className="relative py-[100px] px-[20px] md:px-[80px] bg-black/40 backdrop-blur-md border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <header className="mb-[80px]">
          <span className="text-white/40 font-body font-bold uppercase tracking-[0.4em] text-xs block mb-[15px]">
            References & Research
          </span>
          <h2 className="text-4xl md:text-6xl font-brand text-white font-bold uppercase tracking-wider mb-[30px]">
            Moʻolelo Sources
          </h2>
          <p className="text-white/60 text-lg md:text-xl font-body font-light max-w-2xl leading-relaxed">
            A curated collection of resources, archives, and oral traditions that inform the historical narratives of this lunar cycle.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[50px]">
          {Object.entries(SOURCES_DATA).map(([category, sources], catIdx) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: catIdx * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col gap-[30px] p-[40px] rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group"
            >
              <div className="flex items-center gap-[15px] pb-[20px] border-b border-white/10">
                <div className="p-[10px] rounded-lg bg-white/5 text-white/60 group-hover:text-white transition-colors">
                  {categoryIcons[category]}
                </div>
                <h3 className="text-xl md:text-2xl font-brand text-white/90 uppercase tracking-widest font-bold">
                  {category}
                </h3>
              </div>

              <ul className="flex flex-col gap-[25px]">
                {sources.map((source, sIdx) => (
                  <li key={sIdx} className="group/item">
                    <div className="flex flex-col gap-[8px]">
                      {source.url ? (
                        <a 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="flex items-start justify-between gap-[15px] group/link"
                        >
                          <span className="text-white/80 group-hover/link:text-white font-body font-medium leading-relaxed underline underline-offset-4 decoration-white/10 group-hover/link:decoration-white/40 transition-all">
                            {source.label}
                          </span>
                          <ExternalLink size={16} className="mt-1 text-white/20 group-hover/link:text-white/60 transition-colors shrink-0" />
                        </a>
                      ) : (
                        <span className="text-white/60 font-body leading-relaxed italic">
                          {source.label}
                        </span>
                      )}
                      
                      <div className="flex flex-wrap gap-[10px]">
                        {source.storyTitles.map((title, tIdx) => (
                          <span 
                            key={tIdx} 
                            className="px-[10px] py-[3px] rounded-full bg-white/[0.03] border border-white/5 text-[10px] uppercase tracking-widest text-white/30 font-bold"
                          >
                            {title}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-[100px] p-[50px] rounded-3xl border border-dashed border-white/10 flex flex-col items-center text-center gap-[25px]">
           <div className="w-[60px] h-[60px] rounded-full bg-white/5 flex items-center justify-center text-white/20">
              <Globe size={30} />
           </div>
           <div className="max-w-xl">
             <h4 className="text-white/80 font-brand text-xl uppercase tracking-widest mb-[10px]">Continuous Research</h4>
             <p className="text-white/40 font-body font-light text-base leading-relaxed">
               History is a living record. This moʻolelo is constantly being updated as we uncover more accounts, 
               digitize more archives, and connect with lineage holders of these stories.
             </p>
           </div>
        </div>
      </div>
    </section>
  );
};
