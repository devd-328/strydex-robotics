"use client";
import { motion, useScroll, useSpring } from "motion/react";

// Signature: a gait-like wave down the left edge that draws itself as the page scrolls.
export function GaitTrace() {
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <svg className="gait" viewBox="0 0 24 1000" preserveAspectRatio="none" aria-hidden="true">
      <motion.path
        style={{ pathLength }}
        d="M12 0 C 22 40, 22 80, 12 110 S 2 180, 12 220 S 22 290, 12 330 S 2 400, 12 440 S 22 510, 12 550 S 2 620, 12 660 S 22 730, 12 770 S 2 840, 12 880 S 22 950, 12 1000"
      />
    </svg>
  );
}
