// ============================================
// Navigation.tsx
// That way ->
// ============================================
// src/components/Navigation.tsx
// Navigation.tsx
import React from "react";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-[#0a0514]/80 backdrop-blur-xl border-b border-white/10">
      {/* App Title - Bold & High Contrast */}
      <div className="flex flex-col group cursor-default">
        <h1 className="text-xl md:text-2xl font-black tracking-[0.4em] text-white transition-all">
          KAULANA <span className="text-[var(--color-accent-soft)]">MAHINA</span>
        </h1>
        <span className="text-[10px] tracking-[0.2em] text-white/60 uppercase font-bold">
          The Living Hawaiian Lunar Calendar
        </span>
      </div>

      {/* Nav Links - Bright White with Hover Glow */}
      {/* <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-widest text-white">
        <a href="#case-study" className="hover:text-[var(--color-accent-soft)] transition-all hover:drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]">Case Study</a>
        <a href="#sources" className="hover:text-[var(--color-accent-soft)] transition-all hover:drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]">Sources</a>
        <a href="#contact" className="hover:text-[var(--color-accent-soft)] transition-all hover:drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]">Contact</a>
      </div> */}
    </nav>
  );
};