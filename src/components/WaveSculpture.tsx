"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "./useMotionPreference";
import { createFoldedMark } from "./folded-mark";

export function WaveSculpture() {
  const reduce = useMotionPreference();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduce) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const draw = createFoldedMark(ctx);
    let visible = false;
    let frame = 0;
    let previous = 0;
    let elapsed = 0;

    function animate(now: number) {
      if (previous) elapsed += Math.min(now - previous, 64) / 1000;
      previous = now;
      draw(elapsed);
      frame = requestAnimationFrame(animate);
    }

    function updatePlayback() {
      if (visible && !document.hidden) {
        if (!frame) frame = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
      }
    }

    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const ratio = Math.min(Math.max(1.5, window.devicePixelRatio), 2, 1440 / width);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      draw(elapsed);
      canvas.dataset.painted = "true";
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    size.observe(canvas);
    visibility.observe(canvas);
    document.addEventListener("visibilitychange", updatePlayback);
    return () => {
      size.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  return <canvas ref={ref} className="folded-mark" width={820} height={660} aria-hidden="true" />;
}
