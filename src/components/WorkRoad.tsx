import styles from "@/app/work/portfolio.module.css";

// The ribbon narrows into the same outside track used by the first chapter.
function ribbon(t: number) {
  return `M 1250 ${66 + t * 57}
    C 1060 ${-11 + t * 53}, 965 ${215 + t * 30}, 797 ${146 + t * 42}
    C ${640 - t * 27} ${80 + t * 38}, ${722 - t * 15} ${-24 + t * 27}, ${756 + t * 18} ${37 + t * 12}
    C ${820 + t * 18} ${156 + t * 32}, 553 ${239 - t * 39}, 403 ${112 - t * 57}
    S 154 ${31 + t * 29}, 99 ${106 + t * 14}
    C 51 ${156 + t * 15}, ${30 + t * 6} 164, ${30 + t * 6} 220`;
}

const strands = Array.from({ length: 13 }, (_, index) => index);
const colour = (i: number) => i === 6 ? "#fff0d6" : i % 4 === 0 ? "#ffb091" : i > 5 ? "#ff4854" : "#c91c40";

function Traveller() {
  return <g data-traveller="" className={styles.traveller}>
    <circle r="9" fill="#b82743" stroke="#fff0d6" strokeWidth="1.5" />
    <circle r="3.3" fill="#fff0d6" />
  </g>;
}

export function RoadRibbon() {
  return <svg className={styles.roadRibbon} data-road-intro="" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
    {strands.map(i => <path key={i} d={ribbon(i/12)} fill="none" stroke={colour(i)} strokeWidth={i%4 === 0 ? 2.8 : 1.65} />)}
    <path d={ribbon(.5)} data-intro-line="" pathLength="1" className={styles.introLight} />
    <Traveller />
  </svg>;
}

export function ChapterRoad() {
  return <svg data-road="" className={styles.journeyRoad} aria-hidden="true" fill="none">
    <g className={styles.roadUnderlay}>
      {strands.map(i => <path key={i} data-strand={i} />)}
    </g>
    <g className={styles.roadTrace} strokeDasharray="1 1" strokeDashoffset="1">
      {strands.map(i => <path key={i} data-strand={i} pathLength="1" stroke={colour(i)} strokeWidth={i === 6 ? 2 : 2.4} />)}
    </g>
    <Traveller />
  </svg>;
}
