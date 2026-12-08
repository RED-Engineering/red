import { useId, type CSSProperties } from "react";

type Shape = "fold" | "orbit" | "fan";

function contour(shape: Shape, i: number) {
  const y = 44 + i * 5;
  if (shape === "fold") {
    return `M-12 ${y + 90} C70 ${y + 100},91 ${274 - i * 4},169 ${189 - i * 3}
      S270 ${35 + i * 2},340 ${55 + i * 5} S470 ${y + 100},560 ${y - 42}`;
  }
  if (shape === "fan") {
    return `M${36 + i * 4} 250 C${-35 + i * 2} ${180 - i},${148 - i * 4} ${18 + i * 2},${204 + i * 4} ${47 + i * 3}
      S${415 - i} ${110 - i * 4},${502 - i * 2} ${-36 + i * 3}`;
  }
  const rx = 196 - i * 3.8;
  const ry = 86 - i * 1.65;
  return `M${250 - rx} 140 a${rx} ${ry} -23 1 1 ${2 * rx} 0 a${rx} ${ry} -23 1 1 ${-2 * rx} 0`;
}

export function ChapterArt({ shape }: { shape: Shape }) {
  const id = useId();
  return (
    <div className={`chapter-art art-${shape}`} aria-hidden="true">
      <svg viewBox="0 0 500 280" focusable="false">
        <defs>
          <linearGradient id={id} x1="0%" y1="65%" x2="95%" y2="30%">
            <stop stopColor="#761027"/><stop offset=".25" stopColor="#ff3b48"/>
            <stop offset=".48" stopColor="#ffada3"/><stop offset=".63" stopColor="#fe3045"/>
            <stop offset="1" stopColor="#761027"/>
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#${id})`} strokeLinecap="round">
          {Array.from({ length: 34 }, (_, i) => <path key={i} d={contour(shape, i)} strokeWidth={i % 7 === 0 ? 3.5 : 1.7}
            style={{ "--phase": `${i * -.11}s` } as CSSProperties} />)}
        </g>
      </svg>
    </div>
  );
}
