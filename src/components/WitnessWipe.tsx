"use client";

import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function WitnessWipe() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const reduce = useReducedMotion();
  const controls = useAnimationControls();

  useEffect(() => {
    const changed = pathname !== previous.current;
    previous.current = pathname;
    if (!changed || reduce) return;
    void controls.start({
      x: ["105%", "0%", "-105%"],
      transition: { duration: .68, times: [0, .45, 1], ease: [.76, 0, .24, 1] },
    });
    return () => controls.stop();
  }, [pathname, controls, reduce]);

  if (reduce) return null;
  return <motion.div aria-hidden className="story-cover tone-red" initial={{ x: "-105%" }} animate={controls} />;
}
