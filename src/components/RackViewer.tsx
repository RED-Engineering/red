"use client";

import Image from "next/image";
import { lazy, Suspense, useState } from "react";
import styles from "@/app/work/portfolio.module.css";
import { useI18n } from "@/components/I18nProvider";

const Assembly = lazy(() => import("@/components/HeroAssembly").then(({ HeroAssembly }) => ({ default: HeroAssembly })));

export function LiveRack() {
  const { t } = useI18n();
  return <div className="live-rack-holder" aria-label={t.hero.assembly}>
    <Suspense fallback={null}><Assembly/></Suspense>
  </div>;
}

export function RackViewer() {
  const { t } = useI18n();
  const [view,setView] = useState<"solid" | "exploded" | "spin">("solid");
  const [manual,setManual] = useState(false);
  const [ready,setReady] = useState(false);
  return <figure className="rack-viewer" data-rack-motion="">
    <div className="rack-viewport" data-scrub={!manual && ready ? "" : undefined}>
      {view === "spin" ? <LiveRack/> :
        <Image key={view} src={`/work/tool-rack/${view==="solid" ? "assembled" : "exploded"}.webp`}
          width={1170} height={900} sizes="(max-width: 720px) 96vw, 55vw"
          className="rack-plate" alt={t.hero.assembly + " " + t.hero[view]}/>}
      {!manual && <div className={styles.assemblyFilm} aria-hidden="true">
        <div><Image unoptimized src="/work/motion/rack-assembly.webp" width={2964} height={2280}
          alt="" onLoad={() => setReady(true)} /></div>
      </div>}
    </div>
    <figcaption className="rack-tabs">
      {(["solid","exploded","spin"] as const).map(v=><button type="button" key={v} aria-pressed={v===view} onClick={()=>{ setManual(true); setView(v); }}>{t.hero[v]}</button>)}
    </figcaption>
  </figure>;
}
