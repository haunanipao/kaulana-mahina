// App.tsx 
// This calls the whole thing together for the user.

import { Navigation } from './components/Navigation';
import { Background } from './components/Background';
import { MoonDial } from './sections/MoonDial'; 
import { About } from './sections/About';
// import { Sources } from './sections/Sources';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { TooltipProvider } from './components/ui/tooltip';


export default function App() {

  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-screen overflow-x-hidden bg-[#06040d]">
        <Background />
        <Navigation />
        <main>

          <MoonDial />
          <About />
          {/* <Sources /> */}
          <Contact />

        </main>
        <Footer />

      </div>
    </TooltipProvider>
  );
}
