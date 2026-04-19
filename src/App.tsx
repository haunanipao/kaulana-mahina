// App.tsx 
// This calls the whole thing together for the user.

import { useLunarEngine } from './hooks/useLunarEngine';
import  nightData from './data/nights.json';
import { Navigation } from './components/Navigation';
import { MoonVisual } from './components/MoonVisual';
import { Hero } from './sections/Hero';
import { Footer } from './sections/Footer';


export default function App() {
  const { index, moonsetTime } = useLunarEngine();

  if (index === null) return <div className="min-h-screen bg-black" />;

  const currentNight = nightData.find(n => n.id === index) || nightData[0];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <Navigation />
      <main className="flex flex-col items-center">
        <Hero label={currentNight.label} />
        <MoonVisual 
          illumination={Number(currentNight.illumination)} 
          index={index} 
        />
      </main>
      <Footer />
    </div>
  );
}