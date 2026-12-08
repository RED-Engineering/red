"use client";

import { useEffect, useRef, useState } from "react";
import { measureRoad, unit } from "./work-road-motion";
import { journeyStops, portfolio } from "@/content/work-portfolio";
import type { Locale } from "@/i18n/messages";
import styles from "@/app/work/portfolio.module.css";

const destinations = [
  ...journeyStops,
  { id: "cad-archive", nav: portfolio.archiveTitle },
];

export function WorkContents({ locale }: { locale: Locale }) {
  const [active, setActive] = useState("");
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = destinations.flatMap(({ id }) => {
      const node = document.getElementById(id);
      return node ? [node] : [];
    });
    const root = nav.current?.parentElement;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const intro = root.querySelector<SVGSVGElement>("[data-road-intro]");
    const introLine = intro?.querySelector<SVGPathElement>("[data-intro-line]");
    const introTip = intro?.querySelector<SVGGElement>("[data-traveller]");
    const introLength = introLine?.getTotalLength() ?? 0;
    const sheets = Array.from(root.querySelectorAll<HTMLElement>("[data-cad-motion],[data-rack-motion]"));
    let chapters: { top: number; id: string; draw: ReturnType<typeof measureRoad> }[] = [];
    let media: { el: HTMLElement; top: number; height: number; last: number; rack: boolean }[] = [];
    let heroEnd = 1;
    let frame = 0;
    let dirty = true;
    const measure = () => {
      frame = 0;
      const scroll = window.scrollY, vh = window.innerHeight;
      const reading = scroll + vh * .49;
      if (dirty) {
        dirty = false;
        chapters = sections.map((section,index) => {
          const { top } = section.getBoundingClientRect();
          return { top: top+scroll, id: section.id, draw: measureRoad(section,index) };
        });
        media = sheets.map(el => {
          const rack = el.hasAttribute("data-rack-motion");
          const { top,left,height } = (rack ? el.firstElementChild ?? el : el).getBoundingClientRect();
          const stagger = el.closest("[data-road-end]") ? (left / window.innerWidth) * Math.min(vh*.15,115) : 0;
          return { el,top: top+scroll+stagger,height,rack,last: -1 };
        });
        heroEnd = chapters[0]?.top ?? 1;
      }
      let current = "";
      for (const chapter of chapters) {
        if (reading >= chapter.top) current = chapter.id;
        chapter.draw?.(reading-chapter.top,reduce.matches);
      }
      if (introLine && introTip && intro) {
        const p = unit(scroll/Math.max(1,heroEnd-vh*.49));
        introLine.style.strokeDashoffset = String(1-p);
        introTip.style.visibility = !reduce.matches && p<1 ? "visible" : "hidden";
        if (p<1 && !reduce.matches) {
          const tip = introLine.getPointAtLength(p*introLength);
          introTip.setAttribute("transform",`translate(${tip.x} ${tip.y})`);
        }
      }
      for (const item of media) {
        const span = Math.min(vh*.42,Math.max(item.height*.70,100));
        const start = item.top - Math.min(42,vh*.05);
        const p = reduce.matches ? 1 : unit((reading-start)/span);
        if (p === item.last) continue;
        item.last = p;
        if (item.rack) {
          const cell = Math.round(p*35);
          item.el.style.setProperty("--rack-col",`${-(cell%6)*100}%`);
          item.el.style.setProperty("--rack-row",`${-Math.floor(cell/6)*100}%`);
          item.el.toggleAttribute("data-assembling",p<1);
        } else {
          // A paired set of views finishes at the original, full-colour drawing.
          item.el.style.setProperty("--scan",`${(-12+unit(p*1.35)*124).toFixed(2)}%`);
          item.el.style.setProperty("--lift",`${(-8*(1-p)).toFixed(2)}%`);
          item.el.toggleAttribute("data-drawing",p<1);
        }
      }
      setActive(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const invalidate = () => { dirty = true; schedule(); };
    const observer = new ResizeObserver(invalidate);
    [root,...sections,...sheets,...root.querySelectorAll<HTMLElement>("[data-road-dock]")].forEach(el => observer.observe(el));
    const restore = () => {
      const id = window.location.hash.slice(1);
      const target = document.getElementById(id);
      if (id === "design-examples" && target instanceof HTMLDetailsElement) target.open = true;
      if (target && (id === "design-examples" || sections.includes(target))) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
      }
      invalidate();
    };
    const initial = requestAnimationFrame(restore);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidate);
    reduce.addEventListener("change", invalidate);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(initial);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidate);
      reduce.removeEventListener("change", invalidate);
    };
  }, []);

  return (
    <nav ref={nav} className={styles.contents} aria-label={portfolio.contents[locale]}>
      <div>
        {destinations.map(({ id, nav: label }, index) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
            <span className={styles.navMarker} aria-hidden="true" />
            <span>{label[locale]}</span>
            {index === destinations.length - 1 && <span className={styles.branchArrow} aria-hidden="true">↗</span>}
          </a>
        ))}
      </div>
    </nav>
  );
}
