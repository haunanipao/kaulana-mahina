// ============================================
// Footer.tsx
// I made this.
// ============================================

import React from "react";
import { Moon } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-16 px-8 text-center relative z-10 bg-[#0a0514]/90 backdrop-blur-xl">
      <div className="flex flex-col items-center justify-center gap-6">
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-tr from-[var(--color-accent-soft)] to-[var(--color-accent-magenta)] p-[1px] shadow-[0_0_15px_rgba(212,80,150,0.3)]">
          <Moon size={24} strokeWidth={2} />
        </div>

        <p className="text-white/60 text-sm md:text-base font-light max-w-2xl leading-relaxed">
          Kaulana Mahina is rooted in my love for the Moon and
          her role in shaping time, <br /> the natural world,
          and the rhythm of Hawaiian life. <br />
          Something I express through my designer-coder lens.
        </p>

        <div className="text-xs text-white/30 tracking-[0.2em] uppercase mt-4">
          <span>
            © {new Date().getFullYear()} Kaulana Mahina by
            <a
              href="https://haunanipao-github-io.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent-soft)] hover:text-white/80 "
            >
              {" "}
              Haunani Pao{" "}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
