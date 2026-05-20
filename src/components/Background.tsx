// ============================================
// Background.tsx
// My Universe ✨
// ============================================
import React from "react";

export const Background = () => {
  return (
    <div className="fixed inset-0 z-0 bg-[#06040d] overflow-hidden pointer-events-none">
      <div 
  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.15] blur-[100px]"
  style={{    
    background: 'radial-gradient(circle, var(--color-accent-soft) 0%, transparent 70%)',  }}/>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px]">
        <div className="absolute inset-0 rounded-full border-[4px] border-[var(--color-accent-soft)] opacity-20 blur-sm scale-[1.4]" />
      </div>
      
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[var(--color-accent-soft)]/20 rounded-full blur-[130px]" />
      
      <div className="absolute bottom-0 w-full h-[30%] bg-gradient-to-t from-[var(--color-accent-soft)]/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[80px]"
  style={{   
    background: "radial-gradient(circle, var(--color-accent-soft) 0%, transparent 60%)",
    opacity: 0.30 
  }}
/>
      <div className="absolute inset-0 opacity-[0.05] contrast-150 mix-blend-screen bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]" />
    </div>
  );
};