"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useI18n } from "@/components/I18nProvider";
import { useStoryMotion, type StoryTone } from "@/components/StoryMotion";

const ids = ["intro", "work", "bring", "process", "engage", "shop", "questions", "close"] as const;
const tones: StoryTone[] = ["ink", "ink", "red", "ink", "ink", "ivory", "ink", "red"];

const coverEase = [0.76, 0, 0.24, 1] as const;

function jumpTo(node: HTMLElement) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  node.scrollIntoView({ block: "start" });
  root.style.scrollBehavior = previous;
}

export function StoryRail() {
  const { t } = useI18n();
  const { setTone, pulse } = useStoryMotion();
  const reduce = useReducedMotion() === true;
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
  const [cover, setCover] = useState<{ key: number; dir: 1 | -1; tone: StoryTone } | null>(null);
  const activeRef = useRef(0);
  const lock = useRef(false);
  const timers = useRef<number[]>([]);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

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

  const seen = useRef(false);
  useEffect(() => {
    setTone(tones[active] ?? "ink");
    if (!seen.current) {
      seen.current = true;
      return;
    }
    pulse();
  }, [active, pulse, setTone]);

  const go = useCallback(
    (index: number) => {
      const current = activeRef.current;
      const next = Math.min(ids.length - 1, Math.max(0, index));
      if (next === current || lock.current) return;
      const node = document.getElementById(ids[next]);
      if (!node) return;
      if (reduce) {
        jumpTo(node);
        return;
      }
      const dir: 1 | -1 = next > current ? 1 : -1;
      lock.current = true;
      timers.current.length = 0;
      setCover({ key: Date.now(), dir, tone: tones[next] ?? "ink" });
      timers.current.push(
        window.setTimeout(() => {
          jumpTo(node);
        }, 400),
      );
      timers.current.push(window.setTimeout(() => setCover(null), 500));
      timers.current.push(
        window.setTimeout(() => {
          lock.current = false;
        }, 980),
      );
    },
    [reduce],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, button, a, canvas, dialog")) return;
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
      if (event.pointerType === "mouse") return;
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
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [go]);

  const tone = tones[active] ?? "ink";

  return (
    <>
      <div className="story-rail" data-tone={tone} aria-label={t.story.rail}>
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
      </div>
      <AnimatePresence>
        {cover ? (
          <motion.div
            key={cover.key}
            aria-hidden
            className={`story-cover tone-${cover.tone}`}
            initial={{ x: cover.dir === 1 ? "108%" : "-108%", scale: 0.96 }}
            animate={{ x: "0%", scale: 1 }}
            exit={{ x: cover.dir === 1 ? "-108%" : "108%", scale: 0.98 }}
            transition={{ duration: 0.42, ease: coverEase }}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
