// ============================================
// Background.tsx
// My Universe ✨
// ============================================
import React from "react";

export const Background = () => {
  return (
    <div className="fixed inset-0 z-0 bg-[#06040d] overflow-hidden pointer-events-none">
      
      {/* 1. THE MAIN CORE - A massive, tangible structural beam of light */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200vw] h-[400px] opacity-20"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, var(--color-accent-soft) 50%, transparent 100%)',
          transform: 'translate(-50%, -50%) rotate(-35deg) skewX(-20deg)',
          filter: 'blur(40px)' // Still sharp enough to see the 'beam'
        }}
      />

      {/* 2. GEOMETRIC ARCS - Tangible 'orbital' lines that frame the center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px]">
        {/* These are thick, visible rings that create a 'blueprint' look */}
        <div className="absolute inset-0 rounded-full border-[2px] border-white/20 scale-[0.8]" />
        <div className="absolute inset-0 rounded-full border-[1px] border-white/10 scale-[1.1]" />
        
        {/* A Magenta 'Pulse' ring */}
        <div className="absolute inset-0 rounded-full border-[4px] border-[var(--color-accent-soft)] opacity-20 blur-sm scale-[1.4]" />
      </div>

      {/* 3. LIGHT LEAKS - Sharp, vibrant geometric bursts in the corners */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[var(--color-accent-soft)]/20 rounded-full blur-[120px]" />

      {/* 4. TANGIBLE DEPTH - A bottom 'floor' that isn't just black */}
      <div className="absolute bottom-0 w-full h-[30%] bg-gradient-to-t from-[var(--color-accent-soft)]/10 to-transparent" />

      {/* 5. THE FINISHER - High-contrast noise to make it feel like a physical screen */}
      <div className="absolute inset-0 opacity-[0.05] contrast-150 mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};