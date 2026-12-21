import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Replace the artwork while invisible. Never interpolate between orientations.
export function MoonTransition({
  identity,
  children,
  className,
}: {
  identity: string;
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={identity}
        className={className}
        initial={{ opacity: 0, scale: 0.95, filter: "blur(15px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
        transition={{ duration: reduced ? 0 : 0.3, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
