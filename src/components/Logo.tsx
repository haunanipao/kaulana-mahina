import { motion } from "motion/react";

export function Logo({onClick}: {onClick: () => void}) {
  return (
    <motion.button type="button" className="wordmark font-brand" onClick={onClick}
      initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} transition={{delay:.3}}>
      Kaulana Mahina
      <svg aria-hidden="true" viewBox="0 0 260 17" width="100%">
        <text y="13" textLength="258" lengthAdjust="spacing" fill="currentColor">THE POSITION OF THE MOON</text>
      </svg>
    </motion.button>
  );
}
