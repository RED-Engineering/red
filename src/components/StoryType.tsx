"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const spring = { type: "spring" as const, stiffness: 340, damping: 28, mass: 0.62 };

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

  useEffect(() => {
    if (immediate || reduce) return;
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setPlay(true); observer.disconnect(); }
    }, { rootMargin: "0px 0px -5%" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, reduce]);

  if (reduce) {
    return (
      <Tag className={className} aria-label={text.replaceAll("\n", " ")}>
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className} aria-label={text.replaceAll("\n", " ")}>
      {lines.map((line, lineIndex) => {
        const words = line.split(" ").filter(Boolean);
        const precedingWords = lines.slice(0, lineIndex).reduce((count, item) => count + item.split(" ").filter(Boolean).length, 0);
        return (
          <span key={line} className="block">
            {words.map((word, index) => {
              const delay = (precedingWords + index) * 0.042;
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
      viewport={{ once: true, amount: 0.35 }}
      transition={{ ...spring, delay: reduce ? 0 : index * 0.06 }}
    >
      {children}
    </motion.div>
  );
}
