// ============================================
// Footer.tsx
// I made this.
// ============================================

import React from "react";
import { Moon } from "lucide-react";

export const Footer = () => {
  return (
    
    <footer className="w-full border-t border-white/10 py-16 px-8 relative z-10 backdrop-blur-xl bg-[#0a0514]/50">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-6">
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-tr from-[var(--color-accent-soft)] to-[var(--color-accent-magenta)] p-[px] shadow-[0_0_15px_rgba(212,80,150,0.3)]">
          <Moon size={24} strokeWidth={2} className="text-white" />
        </div>

       
        <p className="text-white/60 text-center text-sm md:text-base font-light max-w-2xl leading-relaxed px-4">
          Kaulana Mahina is rooted in my love for the Moon and
          her role in shaping time, <br className="hidden md:block" /> the natural world,
          and the rhythm of Hawaiian life. <br className="hidden md:block" />
          Something I express through my designer-coder lens.
        </p>

        <div className="text-xs text-white/30 text-center tracking-[0.2em] uppercase mt-4">
          <span>
            © {new Date().getFullYear()} Kaulana Mahina by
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
