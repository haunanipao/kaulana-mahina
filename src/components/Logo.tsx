// ============================================
// Logo.tsx
// src/components/Logo.tsx
// ============================================

import React from "react";
import { motion } from "motion/react";


export const Logo = () => {
  return (
    <div className="flex flex-col leading-none gap-1">
      
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      > 
        <h1 className="relative text-2xl md:text-3xl tracking-[0.35em] font-brand font-semibold text-white "> Kaulana Mahina </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }} 
          transition={{ delay: 0.5 }}
          className="text-base tracking-[0.55em] text-white uppercase font-bold mt-1 pl-1"
        >
          The Position of the Moon
        </motion.p>
      </motion.div>
    </div>
  );
};