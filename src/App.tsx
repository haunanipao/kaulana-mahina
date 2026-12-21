// App.tsx 
// This calls the whole thing together for the user.

import { useState, lazy, Suspense, type CSSProperties } from 'react';
import { Navigation } from './components/Navigation';
import { MoonDial } from './sections/MoonDial'; 
import { About } from './sections/About';
// import { Sources } from './sections/Sources';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { TooltipProvider } from './components/ui/tooltip';


const SkyColourLab = import.meta.env.DEV ? lazy(() => import('./dev/SkyColourLab')) : null;

export default function App() {
  if (SkyColourLab && new URLSearchParams(window.location.search).has('sky-lab')) {
    return (
      <Suspense fallback={null}>
        <SkyColourLab renderPage={(skyStyle) => <CalendarPage skyStyle={skyStyle} />} />
      </Suspense>
    );
  }

  return <CalendarPage />;
}

function CalendarPage({ skyStyle }: { skyStyle?: CSSProperties }) {

  const [menuSlot, setMenuSlot] = useState<HTMLDivElement | null>(null);
  const floating = !import.meta.env.DEV || new URLSearchParams(location.search).get("mobile") !== "current";
  return (
    <TooltipProvider delayDuration={200}>
      <div className="calendar-page min-h-screen overflow-x-hidden" style={skyStyle}>
        <Navigation menuSlot={floating ? setMenuSlot : undefined} />
        <main>

          <MoonDial floating={floating} menuSlot={menuSlot} />
          <div className="calendar-page-body">
            <About />
            {/* <Sources /> */}
            <Contact />
          </div>

        </main>
        <Footer />

      </div>
    </TooltipProvider>
  );
}
