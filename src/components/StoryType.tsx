"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

function useReveal<T extends HTMLElement>(immediate = false) {
  const ref = useRef<T>(null);
  const [entered, setEntered] = useState(immediate);
  useEffect(() => {
    const node = ref.current;
    if (immediate || !node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);
  return { ref, entered };
}

export function LineReveal({ as: Tag = "h2", text, className, immediate = false }: {
  as?: "h1" | "h2";
  text: string;
  className?: string;
  immediate?: boolean;
}) {
  const { ref, entered } = useReveal<HTMLHeadingElement>(immediate);
  let count = 0;
  return (
    <Tag ref={ref} className={className} data-entered={entered || undefined} aria-label={text.replaceAll("\n", " ")}>
      {text.split("\n").map((line) => (
        <span key={line} className="block">
          {line.split(" ").filter(Boolean).map((word, index) => {
            const delay = Math.min(count++, 6) * 32;
            return (
              <Fragment key={index}>
                {index > 0 && " "}
                <span className="line-clip"><span className="word-reveal" style={{ "--delay": delay + "ms" } as CSSProperties}>{word}</span></span>
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}

export function RiseIn({ children, className = "", index = 0, immediate = false }: {
  children: ReactNode;
  className?: string;
  index?: number;
  immediate?: boolean;
}) {
  const { ref, entered } = useReveal<HTMLDivElement>(immediate);
  return <div ref={ref} className={`rise-in ${className}`} data-entered={entered || undefined}
    style={{ "--delay": Math.min(index, 4) * 35 + "ms" } as CSSProperties}>{children}</div>;
}
