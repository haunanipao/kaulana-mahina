// ============================================
// Background.tsx
// My Universe ✨
// ============================================
import React from "react";

export const Background = () => {
  return (
    <div className="fixed inset-0 z-0 bg-[#0a0514] overflow-hidden pointer-events-none">
      
      {/* 1. ATMOSPHERIC NEBULA - Soft color depth */}
      <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] rounded-full bg-[var(--color-accent-soft)] opacity-[0.04] blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-900 opacity-[0.03] blur-[150px]" />

      {/* 2. TAPA PATTERN - Geometric texture */}
      <div 
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.05) 75%, rgba(255, 255, 255, 0.05)),
            linear-gradient(-45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.05) 75%, rgba(255, 255, 255, 0.05))
          `,
          backgroundSize: '80px 80px',
          backgroundPosition: '0 0, 40px 40px',
          // Masking makes the pattern fade out toward the edges
          WebkitMaskImage: 'radial-gradient(circle at center, black 20%, transparent 80%)',
          maskImage: 'radial-gradient(circle at center, black 20%, transparent 80%)'
        }}
      />

      {/* 3. TAPA DOTS - Finer detail layer */}
      <div 
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent)',
          maskImage: 'radial-gradient(circle at 50% 50%, black, transparent)'
        }}
      />

      {/* 4. VIGNETTE - Focuses the eye on the MoonDial */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,5,20,0.8)_100%)]" />
    </div>
  );
};
