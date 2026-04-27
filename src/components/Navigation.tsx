// ============================================
// Navigation.tsx
// src/components/Navigation.tsx
// ============================================

import React from "react";
import { motion } from "framer-motion";
import { Logo } from "./Logo";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between justify-center bg-[#0a0514]/80 backdrop-blur-xl border-b border-white/10 border-[var(--color-accent-soft)]/40 shadow-[0_0_15px_rgba(212,80,150,0.4)]">
      
      <Logo />


      {/* Nav Links - Bright White with Hover Glow */}
      {/* <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-widest text-white">
        <a href="#case-study" className="hover:text-[var(--color-accent-soft)] transition-all hover:drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]">About</a>
        <a href="#sources" className="hover:text-[var(--color-accent-soft)] transition-all hover:drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]">Sources</a>
        <a href="#contact" className="hover:text-[var(--color-accent-soft)] transition-all hover:drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]">Contact</a>
      </div> */}
    </nav>
  );
};