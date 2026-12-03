"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { useStoryMotion } from "@/components/StoryMotion";

function ringPath(rx: number, ry: number, wobble: number, phase: number) {
  const steps = 84;
  let d = "";
  for (let i = 0; i <= steps; i += 1) {
    const angle = (i / steps) * Math.PI * 2;
    const wobbleScale =
      1 +
      wobble * Math.sin(angle * 3 + phase) +
      wobble * 0.45 * Math.sin(angle * 5 - phase * 1.4);
    const x = 400 + Math.cos(angle) * rx * wobbleScale;
    const y = 400 + Math.sin(angle) * ry * wobbleScale;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

const rings = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((ring) =>
  ringPath(78 + ring * 36, 44 + ring * 20, 0.028 + ring * 0.003, ring * 0.65),
);

const waves = Array.from({ length: 16 }, (_, index) => {
  const y = 30 + index * 56;
  const lift = index % 2 === 0 ? 26 : -22;
  return `M-80 ${y} C 180 ${y + lift}, 460 ${y - lift}, 760 ${y} S 1180 ${y + lift}, 1560 ${y}`;
});

export function GlobeSvg() {
  return (
    <svg viewBox="0 0 800 800" className="h-full w-full overflow-visible">
      <g fill="none" stroke="currentColor" strokeWidth="1.3">
        {rings.map((d, index) => (
          <path key={d} d={d} strokeWidth={index % 4 === 0 ? 1.8 : 1.12} />
        ))}
        <g className="spin-reverse">
          <path d="M400 36 C 575 190, 575 610, 400 764" />
          <path d="M400 36 C 225 190, 225 610, 400 764" />
          <path d="M400 36 C 500 210, 470 590, 400 764" />
          <path d="M400 36 C 300 210, 330 590, 400 764" />
          <ellipse cx="400" cy="400" rx="268" ry="268" />
          <path d="M128 400 H672" />
        </g>
      </g>
    </svg>
  );
}

export function CardGlobe({ side = "right" }: { side?: "left" | "right" }) {
  return (
    <div className={`card-globe${side === "left" ? " is-left" : ""}`} aria-hidden>
      <div className="spin">
        <GlobeSvg />
      </div>
    </div>
  );
}

function Shock({ id }: { id: string }) {
  return (
    <svg key={id} className="contour-shock" viewBox="0 0 800 800" aria-hidden>
      <circle cx="400" cy="400" r="70" />
      <circle cx="400" cy="400" r="150" />
      <circle cx="400" cy="400" r="250" />
    </svg>
  );
}

export function ContourField() {
  const { tone, beat } = useStoryMotion();
  const reduce = useReducedMotion() === true;
  const [booted, setBooted] = useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const springX = useSpring(px, { stiffness: 38, damping: 18, mass: 0.6 });
  const springY = useSpring(py, { stiffness: 38, damping: 18, mass: 0.6 });
  const followX = useTransform(springX, (value) => value * -0.65);
  const followY = useTransform(springY, (value) => value * -0.45);
  const scale = useSpring(1, { stiffness: 170, damping: 14, mass: 0.7 });

  useEffect(() => {
    setBooted(true);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const onMove = (event: PointerEvent) => {
      px.set((event.clientX / window.innerWidth - 0.5) * 46);
      py.set((event.clientY / window.innerHeight - 0.5) * 30);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py, reduce]);

  useEffect(() => {
    if (reduce || beat === 0) return;
    scale.set(1.12);
    const timer = window.setTimeout(() => scale.set(1), 90);
    return () => window.clearTimeout(timer);
  }, [beat, reduce, scale]);

  return (
    <div className="contour-field" data-tone={tone} aria-hidden>
      <motion.div className="contour-waves-wrap" style={reduce ? undefined : { x: followX, y: springY }}>
        <svg className="contour-waves" viewBox="0 0 1440 900" preserveAspectRatio="none">
          {waves.map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      </motion.div>

      <motion.div
        className="contour-globe contour-globe-a"
        style={reduce ? undefined : { x: springX, y: springY, scale }}
      >
        <div className="spin">
          <GlobeSvg />
        </div>
      </motion.div>

      <motion.div
        className="contour-globe contour-globe-b"
        style={reduce ? undefined : { x: followX, y: followY, scale }}
      >
        <div className="spin spin-slow">
          <GlobeSvg />
        </div>
      </motion.div>

      {booted && !reduce ? <Shock id="enter" /> : null}
      {beat > 0 && !reduce ? <Shock id={`beat-${beat}`} /> : null}
    </div>
  );
}
