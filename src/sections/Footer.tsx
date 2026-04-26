// ============================================
// Footer.tsx
// I made this.
// ============================================

import React from "react";
import { Moon } from "lucide-react";
import { Button } from "../components/Button";

export const Footer = () => {
  return (
    
    <footer className="w-full text-white border-t border-white/10 py-16 px-8 relative z-10 backdrop-blur-xl bg-[#0a0514]/50">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-6">
        
        <Button             
            icon="moon"
            isCircle 
            variant="ghost" 
            size="md" 
            className="shadow-[0_0_15px_rgba(212,80,150,0.3)] hover:shadow-[0_0_25px_rgba(212,80,150,0.6)] transition-shadow"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
          />
          
       
        <p className="text-white/70 text-center text-sm md:text-base font-light max-w-2xl leading-relaxed px-4">
          Kaulana Mahina is rooted in my love for the Moon and
          her role in shaping time, <br className="hidden md:block" /> the natural world,
          and the rhythm of Hawaiian life. <br className="hidden md:block" />
          This Hawaiian Lunar Calendar is something I express through my designer-coder lens.
        </p>

        <div className="text-xs text-white/40 text-center tracking-[0.2em] uppercase mt-4">
          <span>
            © {new Date().getFullYear()} Kaulana Mahina is a "work in progress" by
            <a
              href="https://haunanipao-github-io.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent-soft)] hover:text-white/80 ml-2"
            >
              Haunani Pao
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
