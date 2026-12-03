"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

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
    const timer = window.setTimeout(() => setOn(false), 520);
    return () => window.clearTimeout(timer);
  }, [pathname, reduce]);

  if (!on) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px origin-left bg-red motion-safe:animate-[witness_480ms_cubic-bezier(0.22,1,0.36,1)_both]"
    />
  );
}
