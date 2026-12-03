"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const spring = { type: "spring" as const, stiffness: 340, damping: 28, mass: 0.62 };

function inView(node: HTMLElement) {
  const rect = node.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.9 && rect.bottom > 72;
}

export function LineReveal({
  as: Tag = "h2",
  text,
  className,
  immediate = false,
}: {
  as?: "h1" | "h2";
  text: string;
  className?: string;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion() === true;
  const ref = useRef<HTMLHeadingElement>(null);
  const [play, setPlay] = useState(immediate || reduce);
  const lines = text.split("\n");
  let wordIndex = 0;

  useEffect(() => {
    if (immediate || reduce) return;
    const node = ref.current;
    if (!node) return;
    const reveal = () => setPlay(inView(node));
    reveal();
    window.addEventListener("scroll", reveal, { passive: true });
    window.addEventListener("resize", reveal);
    return () => {
      window.removeEventListener("scroll", reveal);
      window.removeEventListener("resize", reveal);
    };
  }, [immediate, reduce]);

  if (reduce) {
    return (
      <Tag className={className}>
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line) => {
        const words = line.split(" ").filter(Boolean);
        return (
          <span key={line} className="block">
            {words.map((word) => {
              const delay = wordIndex * 0.042;
              wordIndex += 1;
              return (
                <span key={`${line}-${word}-${delay}`} className="line-clip">
                  <motion.span
                    className="block"
                    initial={{ y: "120%" }}
                    animate={{ y: play ? "0%" : "120%" }}
                    transition={{ ...spring, delay: play ? delay : 0 }}
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

export function RiseIn({
  children,
  className,
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
}) {
  const reduce = useReducedMotion() === true;
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.35 }}
      transition={{ ...spring, delay: reduce ? 0 : index * 0.06 }}
    >
      {children}
    </motion.div>
  );
}
