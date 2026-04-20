// ============================================
// Hero.tsx
// ============================================
import { MoonVisual } from '../components/MoonVisual';
import { useLunarEngine } from '../hooks/useLunarEngine'; 
import nightData from '../data/nights.json';         

export const Hero = () => {
  
  const { index } = useLunarEngine();
  if (index === null) return <div className="min-h-screen bg-black" />;
  const currentNight = nightData.find(n => n.id === index) || nightData[0];

  return (
    <header className="text-center mb-16">
      <div className="hidden sm:block uppercase tracking-[0.5em] mb-2">
        <p className="text-3xl text-zinc-300 pb-1">Kaulana Mahina</p>
        <p className="text-xl  text-zinc-400 pb-1">The Position of the Moon</p>
        <p className="text-xl  text-zinc-400 pb-10">Hawaiian Lunar Calendar</p>
      </div>

      {/* The Visual Moon Phase */}
      <MoonVisual 
          className="mx-auto pb-10"
          illumination={Number(currentNight.illumination)} 
          index={index} 
        />

      {/* The Name of the Night */}
      <p className="text-7xl font-light tracking-tighter pt-10">
        {currentNight.label}
      </p>
      {/* Modern Cultural Context - The Anahulu */}
      <div className="mt-8 space-y-2">
        
        <p className="max-w-md mx-auto text-zinc-300 font-regular leading-relaxed text-2xl text-left">
          {currentNight.label} is night {currentNight.id} of the {currentNight.anahulu} ʻAnahulu cycle.
        </p>
        <p className="max-w-md mx-auto text-zinc-400 font-regular leading-relaxed text-xl text-left">
         The ʻAnahulu (Na ʻAnahulu) are the grouping of the nights of the moon into three 10 night cycles - Hoʻonui, Poepoe and Hōʻemi, and together they make up a Malama or 30 day month, and subsequently a 360 day year. The ʻAnahulu are used to track time through the changes in phases of the moon and to make space for the cultural significance associated with each night .
        </p>
      </div>
    </header>
  );
};