"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function WitnessWipe() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const first = useRef(true);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduce) return;
    setOn(true);
    const timer = window.setTimeout(() => setOn(false), 780);
    return () => window.clearTimeout(timer);
  }, [pathname, reduce]);

  if (!on) return null;

  return (
    <motion.div
      aria-hidden
      className="story-cover tone-red"
      initial={{ x: "108%", scale: 0.96 }}
      animate={{ x: ["108%", "0%", "-108%"], scale: [0.96, 1, 0.98] }}
      transition={{ duration: 0.74, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
    />
  );
}
