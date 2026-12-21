// ============================================
// Navigation.tsx
// ============================================

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Moon, Calendar } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button";

const navLabel = ["about", "contact"];

export const Navigation = ({menuSlot}: {menuSlot?: (el: HTMLDivElement | null) => void}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);

    // Intersection Observer for the active state
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Trigger when section is in the middle
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });

      if (window.scrollY < 100) setActiveSection("");
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sectionsToObserve = [...navLabel, "moondial"]; // Keep moondial in observer for logo state

    sectionsToObserve.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 
        ${scrolled ? "py-3 nav-glass" : "py-5 nav-base"}`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        <Logo 
          onClick={scrollToTop} 
          className={`transition-colors ${activeSection === "moondial" || activeSection === "" ? "text-primary" : "text-white"}`}
        />
        
        <ul className="hidden md:flex gap-12 list-none m-0 p-0 items-center">
          {navLabel.map((item) => (
            <li key={item} className="relative flex flex-col items-center">
              <button
                onClick={() => scrollTo(item)}
                className={`text-[10px] font-bold tracking-[0.3em] uppercase transition-all duration-200 py-2
                  ${activeSection === item ? "nav-link-active" : "text-white/50 hover:text-white cursor-pointer"}`}
              >
                {item}
              </button>
              
              {/* The Moon Marker - Absolute positioned to prevent layout shift */}
              <AnimatePresence>
                {activeSection === item && (
                  <motion.div 
                    layoutId="activeMarker"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="absolute -bottom-2 text-primary"
                  >
                    <Moon size={10} className="nav-icon-pulse fill-current" />
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        <div className="md:hidden">
          <button
            type="button"
            aria-label="Navigation menu"
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-navigation" : undefined}
            className="text-white"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 right-0 py-4 px-6 space-y-3 nav-glass border-t border-white/5 shadow-2xl"
          >
            {menuSlot && <div ref={menuSlot} className="mobile-orientation" />}
            {navLabel.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item)}
                className={`block w-full text-left py-4 text-xs font-bold tracking-widest uppercase border-b border-white/5 
                  ${activeSection === item ? "nav-link-active" : "text-white/50 hover:text-white"}`}
              >
                {item === "moondial" ? "Lunar Dial" : item}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
