// App.tsx 
// This calls the whole thing together for the user.

import { useLunarEngine } from './hooks/useLunarEngine';
import nightData from './data/nights.json';
import MoonVisual from './components/MoonVisual';

export default function App() {
  const { index, moonsetTime } = useLunarEngine();

  if (index === null) {
    return <div className="min-h-screen bg-black" />;
  }

  const currentNight = nightData.find(n => n.id === index) || nightData[0];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 font-sans">
      <header className="text-center mb-16">
        <h2 className="text-[12px] uppercase tracking-[0.6em] text-zinc-500 mb-4">
          Kaulana Mahina | Hawaiian Lunar Calendar
        </h2>
        <p className="text-7xl font-extralight tracking-tighter">
          {currentNight.label}
        </p>
      </header>

      <MoonVisual 
        illumination={Number(currentNight.illumination)} 
        index={index} 
      />

      <div className="mt-16 w-full max-w-xs">
        {/* Hiding the numeric index for now to keep the focus on the name. 
            The progress bar below still visually shows the moon's journey. 
        */}
        {/* <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] text-zinc-500 mb-3">
          <span>Day {index} / 30</span>
          <span>{Math.round((index/30) * 100)}%</span>
        </div> 
        */}
        
        {/* <div className="h-[5px] w-full bg-zinc-900 overflow-hidden">
          <div 
            className="h-full bg-zinc-400 transition-all duration-1000" 
            style={{ width: `${(index / 30) * 100}%` }}
          />
        </div> */}
      </div>

      {/* <div className="mt-20 flex flex-col items-center gap-6">
        <span className="text-zinc-700 text-[10px] uppercase tracking-[0.4em]">
          Current Moon until moonset at: {moonsetTime || "18:00"} NZST
        </span>
      </div> */}

    </div>
  );
}