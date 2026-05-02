// ============================================
// Navigation.tsx
// src/components/Navigation.tsx
// ============================================

import React from "react";
import { Logo } from "./Logo";
export const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-center bg-[#0a0514]/80 backdrop-blur-xl border-b border-white/10 border-[var(--color-accent-soft)]/40 shadow-[0_0_15px_rgba(212,80,150,0.4)]">
      
      <Logo />

    </nav>
  );
};