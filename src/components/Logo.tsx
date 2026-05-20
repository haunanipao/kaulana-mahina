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
      className={`flex flex-col leading-none gap-1 cursor-pointer ${className}`}
      onClick={onClick}
    >
      
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative"
      > 
        <h1 className="relative text-2xl sm:text-xl md:text-3xl font-semibold text-white tracking-[0.35em] font-brand"> Kaulana Mahina </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }} 
          transition={{ delay: 0.5 }}
          className="relative text-base sm:text-xs md:text-xl font-bold uppercase text-white tracking-[0.48em] mt-1 pl-0 font-brand">
          The Position of the Moon
        </motion.p>
      </motion.div>
    </div>
  );
};