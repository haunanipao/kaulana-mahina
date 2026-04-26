// App.tsx 
// This calls the whole thing together for the user.

import { Navigation } from './components/Navigation';
import { Background } from './components/Background';
import { Hero } from './sections/Hero';
import { MoonDial } from './sections/MoonDial'; 
import { Footer } from './sections/Footer';

export default function App() {

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Background />
      <Navigation />
      <main>
        {/* <Hero /> */}
        <MoonDial />
      </main>
      <Footer />
    </div>
  );
}