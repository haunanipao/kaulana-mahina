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
    </header>
  );
};