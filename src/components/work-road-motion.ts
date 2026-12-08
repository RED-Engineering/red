export const unit = (value: number) => Math.min(1, Math.max(0, value));

// This geometry changes when the layout changes. Scrolling only reveals the two strokes.
export function measureRoad(section: HTMLElement) {
  const svg = section.querySelector<SVGSVGElement>("[data-road]");
  const dock = section.querySelector<HTMLElement>("[data-road-dock]");
  const heading = section.querySelector("h2");
  if (!svg || !dock || !heading) return;

  const box = section.getBoundingClientRect();
  const drawing = dock.getBoundingClientRect();
  const title = heading.getBoundingClientRect();
  const rail = box.width * .025;
  const shelf = drawing.top - box.top;
  const landing = drawing.left - box.left + Math.min(200, drawing.width * .28);
  const approach = Math.min(90, Math.max(64,box.width * .062));
  const takeoff = shelf - approach;
  const knee = Math.min((landing-rail)*.28, 62);
  const station = title.top - box.top + Math.min(33,title.height*.5);
  const spineEnd = section.hasAttribute("data-road-end") ? takeoff : box.height;
  const shoulder = takeoff + approach*.60;
  const endY = shelf-13;
  const turn = Math.min(40,(landing-rail)*.15);
  const branch = `M ${rail} ${takeoff}
    C ${rail} ${takeoff+approach*.35}, ${rail+knee*.34} ${shoulder}, ${rail+knee} ${shoulder}
    H ${landing-turn*2}
    C ${landing-turn} ${shoulder}, ${landing-turn} ${endY}, ${landing} ${endY}`;

  svg.setAttribute("viewBox",`0 0 ${box.width} ${box.height}`);
  svg.querySelectorAll("[data-spine]").forEach(path=>path.setAttribute("d",`M ${rail} 0 V ${spineEnd}`));
  svg.querySelectorAll("[data-branch]").forEach(path=>path.setAttribute("d",branch));
  svg.querySelector("[data-station]")?.setAttribute("transform",`translate(${rail} ${station})`);
  const pin = svg.querySelector<SVGGElement>("[data-dock-pin]");
  pin?.setAttribute("transform",`translate(${landing} ${endY})`);
  const spine = svg.querySelector<SVGPathElement>("[data-spine][data-progress]");
  const leader = svg.querySelector<SVGPathElement>("[data-branch][data-progress]");
  const branchRun = Math.min(window.innerHeight*.51, Math.max(138,(landing-rail)*.48));
  let previousSpine = -1;
  let previousBranch = -1;

  return (position: number, reduced: boolean) => {
    const spineProgress = reduced ? 1 : unit(position/Math.max(1,spineEnd));
    if (spineProgress !== previousSpine) {
      spine?.setAttribute("stroke-dashoffset",String(1-spineProgress));
      previousSpine = spineProgress;
    }
    const t = reduced ? 1 : unit((position-takeoff)/branchRun);
    if (t !== previousBranch) {
      // Ease into and out of the landing, including when the visitor scrolls back.
      leader?.setAttribute("stroke-dashoffset",String(1-t*t*(3-2*t)));
      pin?.toggleAttribute("data-arrived",t>.965);
      previousBranch = t;
    }
  };
}
