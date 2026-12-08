import styles from "@/app/work/portfolio.module.css";
import { StudioIcon, type StudioIconName } from "./StudioIcon";

const approach = "M 1040 42 H 858 C 796 42 792 94 730 94 H 503 C 451 94 437 63 385 63 H 141 C 79 63 30 86 30 150";

export function IntroRoad() {
  return <svg className={styles.introRoad} data-road-intro="" viewBox="0 0 1200 150" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path d={approach} className={styles.introKeyline}/>
    <path d={approach} className={styles.introBase}/>
    <path d={approach} data-intro-line="" className={styles.introTrace} pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
    <path d="M1040 24v10m0 16v10m8-18h12" className={styles.introTicks}/>
    <circle cx="1040" cy="42" r="4.3" className={styles.introOrigin}/>
  </svg>;
}

export function ChapterRoad({ icon }: { icon: StudioIconName }) {
  return <svg data-road="" className={styles.journeyRoad} aria-hidden="true" fill="none">
    <path data-spine="" className={styles.roadGuide}/>
    <path data-spine="" data-progress="" pathLength="1" strokeDasharray="1" strokeDashoffset="1" className={styles.roadInk}/>
    <path data-branch="" className={styles.branchGuide}/>
    <path data-branch="" data-progress="" pathLength="1" strokeDasharray="1" strokeDashoffset="1" className={styles.branchInk}/>
    <g data-station="" className={styles.station}>
      <circle r="5.1"/><circle r="1.7" className={styles.stationCore}/>
    </g>
    <g data-dock-pin="" className={styles.dockPin}>
      <rect x="-13" y="-13" width="26" height="26" rx="5"/>
      <g transform="translate(-8,-8)"><StudioIcon name={icon} size={16}/></g>
    </g>
  </svg>;
}
