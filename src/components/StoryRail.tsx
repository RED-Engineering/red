"use client";

import { useMotionPreference } from "./useMotionPreference";
import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/I18nProvider";

const ids = ["intro", "work", "bring", "process", "engage", "shop", "questions", "close"] as const;
const tones = ["ink", "ink", "red", "ink", "ink", "ivory", "ink", "red"];

export function StoryRail() {
  const { t } = useI18n();
  const reduce = useMotionPreference();
  const labels = [
    t.story.intro,
    t.nav.work,
    t.home.bringTitle,
    t.home.runTitle,
    t.home.hireTitle,
    t.home.shopTitle,
    t.home.questionsTitle,
    t.home.closeTitle,
  ];
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = ids.indexOf(visible.target.id as (typeof ids)[number]);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: 0 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const go = useCallback(
    (index: number) => {
      const next = Math.min(ids.length - 1, Math.max(0, index));
      document.getElementById(ids[next])?.scrollIntoView({
        block: "start",
        behavior: reduce ? "instant" : "smooth",
      });
    },
    [reduce],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
      const target = event.target;
      if (target instanceof Element && target.closest("[contenteditable], input, textarea, select, button, a, canvas, dialog")) return;
      if (event.key === "ArrowRight") go(activeRef.current + 1);
      if (event.key === "ArrowLeft") go(activeRef.current - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;
    const down = (event: PointerEvent) => {
      tracking = false;
      if (!event.isPrimary || event.pointerType === "mouse") return;
      const target = event.target;
      if (target instanceof Element && target.closest("a, button, input, textarea, select, label, canvas, dialog")) return;
      startX = event.clientX;
      startY = event.clientY;
      tracking = true;
    };
    const up = (event: PointerEvent) => {
      if (!tracking) return;
      tracking = false;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) < 78 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
      go(activeRef.current + (dx < 0 ? 1 : -1));
    };
    const cancel = () => { tracking = false; };
    window.addEventListener("pointercancel", cancel);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [go]);

  const tone = tones[active] ?? "ink";

  return (
    <nav className="story-rail" data-tone={tone} aria-label={t.story.rail}>
      <div className="story-rail-bars">
        {ids.map((id, index) => (
          <button
            key={id}
            type="button"
            aria-current={active === index ? "true" : undefined}
            aria-label={labels[index]}
            onClick={() => go(index)}
            className={active === index ? "is-on" : active > index ? "is-done" : undefined}
          />
        ))}
      </div>
      <div className="story-rail-move" data-tone={tone}>
        <button type="button" onClick={() => go(active - 1)} disabled={active === 0}>
          {t.story.back}
        </button>
        <button type="button" onClick={() => go(active + 1)} disabled={active === ids.length - 1}>
          {t.story.next}
        </button>
      </div>
    </nav>
  );
}
