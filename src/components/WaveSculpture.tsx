"use client";

import { useEffect, useRef } from "react";

const source = "/brand/contours-loop.webm?v=3";

export function WaveSculpture() {
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function update() {
      if (!video) return;
      if (reduce.matches || !visible || document.hidden) { video.pause(); return; }
      if (video.getAttribute("src") !== source) video.src = source;
      void video.play().catch(() => {});
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(video);
    reduce.addEventListener("change", update);
    document.addEventListener("visibilitychange",update);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change",update);
      document.removeEventListener("visibilitychange",update);
      video.pause();
    };
  }, []);
  return <video ref={film} className="contour-film" poster="/brand/contours-still.webp?v=3"
    width="808" height="650" playsInline muted loop preload="none" aria-hidden="true" tabIndex={-1}/>;
}
