"use client";

import { useState, type ReactNode } from "react";
import { useI18n } from "@/components/I18nProvider";
import { LiveRack } from "@/components/RackViewer";

export function HeroStage({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [assembly, setAssembly] = useState(false);
  return (
    <figure className="hero-stage">
      <div className="wave-orbit" aria-hidden />
      <div className="hero-object" key={assembly ? "assembly" : "wave"}>
        {assembly ? <LiveRack /> : children}
      </div>
      <figcaption className="stage-switch">
        <button type="button" aria-pressed={!assembly} onClick={() => setAssembly(false)}>{t.hero.contours}</button>
        <button type="button" aria-pressed={assembly} onClick={() => setAssembly(true)}>{t.hero.model}</button>
      </figcaption>
    </figure>
  );
}
