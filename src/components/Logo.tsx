// ============================================
// Logo.tsx Kaulana Mahina
// src/components/Logo.tsx
// ============================================

import React from "react";
import { motion } from "motion/react";

interface LogoProps {
  onClick?: () => void;
  className?: string;
}

export const Logo = ({ onClick, className }: LogoProps) => {
  return (
    <div 
      className={`flex flex-col leading-none gap-0.5 cursor-pointer ${className}`}
      onClick={onClick}
    >
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative"
      > 
        {/* Optimized mobile text scaling from text-2xl down to text-lg/text-xl for tight mobile devices */}
        <h1 className="relative text-lg xs:text-xl sm:text-xl md:text-3xl font-semibold text-white tracking-[0.2em] font-brand whitespace-nowrap"> 
          Kaulana Mahina 
        </h1>
        
        {/* Completely hidden on base mobile devices, mounting smoothly at tablet breakpoint 'sm' */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }} 
          transition={{ delay: 0.5 }}
          className="hidden sm:block relative text-xs md:text-sm font-bold uppercase text-white tracking-[0.1em] mt-1 pl-0 font-brand"
        >
          The Position of the Moon
        </motion.p>
      </motion.div>
    </div>
  );
};