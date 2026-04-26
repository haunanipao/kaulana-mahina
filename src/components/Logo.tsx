import React from "react";
import { motion } from "framer-motion";

export const Logo = () => {
  return (
    <div className="flex flex-col ">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        {/* We use standard text with a CSS gradient for reliability */}
        <h1 
          className="text-2xl md:text-3xl font-black tracking-[0.3em] uppercase"
          style={{
            background: "linear-gradient(to right, #d27ef3, #996de0, #f278b9)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 15px rgba(223, 166, 245, 0.4))"
          }}
        >
          KAULANA MAHINA
        </h1>
      </motion.div>
    </div>
  );
};