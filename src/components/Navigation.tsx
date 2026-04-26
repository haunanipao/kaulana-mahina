// ============================================
// Navigation.tsx
// That way ->
// ============================================
// src/components/Navigation.tsx
// Navigation.tsx
import React from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Moon as MoonIcon } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button"

export const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-[#0a0514]/80 backdrop-blur-xl border-b border-white/10">
      
      {/* BRANDING SECTION */}
      <div className="flex flex-col group cursor-default">
        {/* The Shader-Powered Logo replaces the h1 */}
        <Logo />
          <span className="text-base tracking-[0.5em] text-white/70 uppercase font-bold -mt-1">
          The Position of the Moon
        </span>
        {/* <span className="text-[10px] tracking-[0.2em] text-white/60 uppercase font-bold -mt-1">
          The Living Hawaiian Lunar Calendar
        </span> */}
      </div>
      
      {/* Nav Links - Bright White with Hover Glow */}
      <div className="hidden md:flex gap-8 text-[11px] font-bold uppercase tracking-widest text-white">
        <a href="#case-study" className="hover:text-[var(--color-accent-soft)] transition-all hover:drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]">About</a>
        <a href="#sources" className="hover:text-[var(--color-accent-soft)] transition-all hover:drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]">Sources</a>
        <a href="#contact" className="hover:text-[var(--color-accent-soft)] transition-all hover:drop-shadow-[0_0_8px_rgba(212,80,150,0.8)]">Contact</a>
      </div>
    </nav>
  );
};