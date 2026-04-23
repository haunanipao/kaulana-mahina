// App.tsx 
// This calls the whole thing together for the user.

import { Navigation } from './components/Navigation';
import { Background } from './components/Background';
import { Hero } from './sections/Hero';
import { MoonDial } from './sections/MoonDial'; 
import { Footer } from './sections/Footer';

export default function App() {

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <Background />
      <Navigation />
      <main>
        {/* <Hero /> */}
        <div className="border-t border-white/5">
        <MoonDial />
        </div>
      </main>
      <Footer />
    </div>
  );
}