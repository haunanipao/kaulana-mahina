// App.tsx 
// This calls the whole thing together for the user.

import { Navigation } from './components/Navigation';
import { Background } from './components/Background';
import { MoonDial } from './sections/MoonDial'; 
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';


export default function App() {

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Background />
      <Navigation />
      <main>
        <MoonDial />
        {/* <About />
        <Contact /> */}

      </main>
      <Footer />
    </div>
  );
}