import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../components/ui/tooltip";
import { hawaiianDictionary, DICTIONARY_SOURCE, DICTIONARY_CREDIT } from "../data/hawaiianDictionary";
import { HorizontalRule } from "../components/HorizontalRule";

const HawaiianTerm = ({ 
  term, 
  children,
  isFirst = true 
}: { 
  term?: string; 
  children: React.ReactNode;
  isFirst?: boolean;
}) => {
  const lookupKey = (term || (typeof children === "string" ? children : "")).toLowerCase();
  const definition = hawaiianDictionary[lookupKey];

  // If it's not the first time or there's no definition, just show it as plain text (no span/highlight)
  if (!definition || !isFirst) {
    return <>{children}</>;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="hawaiian-highlight cursor-help underline decoration-dotted decoration-white/20 underline-offset-4">
          {children}
        </span>
      </TooltipTrigger>
      <TooltipContent 
        sideOffset={8}
        className="!bg-black border border-white/30 text-white p-6 max-w-sm rounded-[2rem] shadow-[0_25px_60px_rgba(0,0,0,1)] z-[9999]"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <p className="font-body font-bold text-xl text-[var(--color-accent-soft)] uppercase tracking-widest">
              {lookupKey}
            </p>
          </div>
          <p className="font-body font-light text-base leading-relaxed text-white/90">
            {definition}
          </p>
          <div className="pt-2 flex flex-col gap-1">
            <div className="h-px w-full bg-gradient-to-r from-[var(--color-accent-soft)]/50 to-transparent" />
            <div className="flex justify-between items-center text-[9px] text-white/40 uppercase tracking-[0.08em] font-medium italic">
              <span>{DICTIONARY_CREDIT}</span>
              <span className="opacity-70">{DICTIONARY_SOURCE}</span>
            </div>
          </div>
        </div>
      </TooltipContent>
    </Tooltip>
  );
};

export const About = () => {
  // Tracking which terms have been "seen" to only tooltip the first one
  const seenTerms = new Set<string>();

  const renderTerm = (term: string, label?: string) => {
    const key = term.toLowerCase();
    const isFirst = !seenTerms.has(key);
    seenTerms.add(key);
    return <HawaiianTerm term={key} isFirst={isFirst}>{label || term}</HawaiianTerm>;
  };

  return (
    <section id="about" className="relative py-15 px-5 md:py-25 md:px-10">
      <div className="absolute inset-0 pointer-events-none tapa-dots opacity-50" />
      <HorizontalRule variant="arrows" opacity="opacity-40" />

      <div className="max-w-6xl mx-auto">
        {/* About Kaulana Mahina Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-brand font-bold text-white uppercase mb-6 tracking-wider">
            About Kaulana Mahina
          </h2>
        </div>
        
        <div className="bg-[#0a0a0a] border border-white/10 p-6 md:p-12 rounded-[2.5rem] shadow-[0_0_40px_rgba(212,80,150,0.1)] mb-20 relative z-10">
          <div className="space-y-6 text-white/80 font-body font-light leading-relaxed text-lg">
           <p>
  The {renderTerm("kaulana mahina", "Kaulana Mahina")}, or “the position of the moon,” describes the moon phases across each synodic lunar cycle. The moon travels along the ecliptic as it orbits the Earth in a cycle of roughly 29.5 days. It rises and sets about 48 minutes later each night, revealing a different moon phase and, therefore, a different significance.
</p>
<p> 
  This system is based on meticulous observations by {renderTerm("nā kilo hōkū")}, or Hawaiian astronomers, who studied the moon ({renderTerm("ka mahina", "Ka Mahina")}), the sun ({renderTerm("ka lā")}), the planets ({renderTerm("na hōkū hele")}, or “traveling stars”), and the stars ({renderTerm("nā hōkū")}), among many other environmental signs. The 30 moon phases are organised into three 10-night cycles called {renderTerm("nā ʻanahulu")}. Together, these phases track the waxing, rounding to full, and waning stages of the moon, beginning with {renderTerm("hilo", "Hilo")}, the first crescent moon phase visible in the western sky, and ending with {renderTerm("muku", "Muku")}, the 30th phase. Three {renderTerm("nā ʻanahulu")} make up one month ({renderTerm("ka malama")}) and the months are organised by a wet and dry season. The calendar showcased both performative and prohibitive tasks, organising activities by specific days. For example, in the modern era, one might designate every Saturday as "grocery shopping day in their schedule," the Hawaiian lunar calendar ordered "night & days" based on expected and accepted activities for the community.
</p>   
<p> 
  Twelve lunar months total roughly 360 (idealised structure) days, requiring adjustments around the rising of {renderTerm("makaliʻi", "Makaliʻi")} (the Pleiades), which signaled the {renderTerm("makahiki", "Makahiki")} season and the Hawaiian New Year. Timekeeping was deeply connected to seasonal change, weather, agriculture, fishing, ceremony, and navigation. The sophisticated knowledge gathered by these astronomers was passed forward through oral tradition from one generation to the next. 
</p>
<p> 
  Pre-contact Hawaiians measured time primarily by nights rather than days. Nightfall—not midnight or sunrise—likely marked the transition into a new day. In this sense, Hawaiian timekeeping was oriented around the night sky and the movement of celestial bodies. Hawaiians managed "lunar drift"—a misalignment between the lunar cycles and solar year—the Hawaiian calendar needed to be adjusted periodically by alternating month lengths, omitting days, and inserting "leap" months and bonus days. In the post-contact era, Hawaiians also had to reconcile their lunar system with the Western calendar and Gregorian New Year. 
</p>
<p> 
  Different islands maintained variations of the {renderTerm("kaulana mahina", "Kaulana Mahina")}, and farmers and fishermen often adapted the calendar to suit their own practices and responsibilities tied to {renderTerm("mālama ʻāina", "mālama ʻāina")}, or stewardship of the land. The information used in this project primarily follows traditions from the island of {renderTerm("hawaiʻi", "Hawaiʻi")}.              
</p>
          </div>
        </div>

        <HorizontalRule variant="diamond" opacity="opacity-40" />


        {/* Inspiration Section */}
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-5xl font-brand font-bold text-white uppercase mb-6 tracking-wider">
            Inspiration
          </h3>
        </div>

        <div className="bg-[#0a0a0a] border border-white/10 p-6 md:p-12 rounded-[2.5rem] shadow-[0_0_40px_rgba(212,80,150,0.1)] relative z-10">
          <div className="space-y-6 text-white/80 font-body font-light leading-relaxed text-lg">
            <p>
              In April 2026, like many people online, I watched the Artemis II crew fly around the moon. It was inspiring to see humans doing something that felt hopeful and forward-looking. The moon is something nearly all of us share, no matter where we are on Earth, and following that mission made space exploration feel personal again. Around the same time, I had just finished designing and coding my portfolio website and felt energized to begin something new. I started wondering: could I build a Hawaiian lunar calendar?
            </p>
            <p>
              I think I had wanted to create something connected to Hawaiian culture for a long time. Over the years, I’ve collected books, artwork, notes from {renderTerm("hula")} studies, and various cultural references outside my own lived experiences. While digging through old belongings, I found a 30-year-old calendar that listed Hawaiian month names, weekdays, and moon phases. I had originally kept it because I loved one of the artworks inside and because physical calendars feel strangely rare now. In the end, that old calendar became the spark for this project.
            </p>         
            <p>
              From there, I had to unpack what I thought I knew and verify it across multiple sources and examples. I decided to focus less on reconstructing pre-contact practices directly and more on exploring Hawaiian history through the framework of the {renderTerm("kaulana mahina", "Kaulana Mahina")}. That approach allowed me to discuss significant historical moments while still grounding the project in the movement of the moon and Hawaiian ways of understanding time.
            </p>
            <p>
              I am amazed by the depth of knowledge and cultural significance embedded in the Hawaiian lunar calendar and its approach to timekeeping. How did they measure the changing moon phases? And how did they decide to organize the cycle into 30 moons? How did they coincide society's actions with each moon phase? I can only speculate on how the {renderTerm("kilo hōkū")} (Hawaiian astronomers) came to understand the lunar cycle, because I doubt they would have freely passed this knowledge to non-Hawaiians, especially given the challenges and disruptions of the colonial era.
            </p>
            <p>
              This app is my "love language" to the many cultures around the world that still use the moon to mark significant events in the modern era—whether through the Māori maramataka, Lunar New Year traditions across Asia, the Islamic calendar (Ramadan), Jewish holidays (Rosh Hashanah), or Hindu festivals (Diwali). These traditions remain tied to the natural world and transcend global systems. The moon is one of humanity’s oldest shared time systems, keeping time local, observable, and shared beneath the same sky.
            </p>
            <p> 
              This project is also part of my own {renderTerm("alaloa")} or ongoing journey of learning. The deeper I explored the {renderTerm("kaulana mahina", "Kaulana Mahina")}, the more I realized how much knowledge, observation, and cultural memory is carried within it. I do not see this app as a finished authority, but as a living project that will continue to evolve as I keep learning, researching, and reconnecting with these ways of understanding time, culture and history.
            </p>
          </div>
          
        </div>
        
      </div>
      <HorizontalRule variant="starburst" opacity="opacity-40"/>
    </section>
  );
};
            