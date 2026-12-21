// ============================================
// Footer.tsx
// I made this.
// ============================================

import React from "react";
import { Moon } from "lucide-react";
import { Button } from "../components/Button";

export const Footer = () => {
  return (
    
    <footer className="font-body font-light relative z-10 w-full px-8 py-16 text-white text-base backdrop-blur-xl border-t border-white/10">
      <div className="mx-auto flex flex-col items-center justify-center max-w-7xl gap-6">
        
        <Button    
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}         
            icon="moon"
            label="Back to top"
            aria-label="Back to top"
            isCircle 
            variant="ghost" 
            size="md" 
            className="shadow-orb shadow-orb-hover"
          />
          
       
        {/* 
        <div className="flex gap-8 text-xs uppercase tracking-[0.2em] text-white/50 mb-4">
          <a href="/sources" className="hover:text-white transition-colors">Sources</a>
          <a href="/case-study" className="hover:text-white transition-colors">Case Study</a>
        </div>
        */}
       
        <p className="text-white/70 text-left w-full max-w-2xl text-sm md:text-base font-light leading-relaxed">
          Kaulana Mahina is rooted in my love for the Moon and
          her role in shaping time, the natural world,
          and the rhythm of Hawaiian life.
          This Hawaiian Lunar Calendar is something I express through my designer-coder lens.
        </p>

        <p className="text-left w-full max-w-2xl text-sm md:text-base leading-relaxed text-white/75">
          The{" "}
          <a
            href="https://aa.usno.navy.mil/data/api"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-accent-soft)] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            U.S. Naval Observatory (USNO)
          </a>{" "}
          provides the times of the new moon, first quarter, full moon, and last quarter
          for the years 1700–2100. Kaulana Mahina uses the local date of each new moon to
          calculate the sequence of 30 Hawaiian moon nights.
        </p>

        <div className="text-xs text-white/60 text-left w-full max-w-2xl uppercase tracking-[0.2em] mt-4">
          <span>
            © {new Date().getFullYear()} Kaulana Mahina is a "work in progress" by
            <a
              href="https://haunanipao.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent-soft)] ml-2 underline underline-offset-2 hover:text-white/80"
            >
              Haunani Pao
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
