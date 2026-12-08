type Point = { x: number; y: number };
type Bend = [Point, Point, Point];
export const unit = (value: number) => Math.min(1, Math.max(0, value));

function pointOnBend(start: Point, [a,b,end]: Bend, t: number): Point {
  const u = 1 - t;
  return {
    x: u*u*u*start.x + 3*u*u*t*a.x + 3*u*t*t*b.x + t*t*t*end.x,
    y: u*u*u*start.y + 3*u*u*t*a.y + 3*u*t*t*b.y + t*t*t*end.y,
  };
}

// The shallow bends cross the sheet quickly in space. Give each bend its own
// scroll interval so the reader has time to follow the tip around the corner.
export function measureRoad(section: HTMLElement, index: number) {
  const svg = section.querySelector<SVGSVGElement>("[data-road]");
  const dock = section.querySelector<HTMLElement>("[data-road-dock]");
  if (!svg || !dock) return;
  const rect = section.getBoundingClientRect();
  const { width: w, height: h } = rect;
  const shelf = dock.getBoundingClientRect().top - rect.top;
  const margin = Math.min(42,w * .0275);
  const amplitude = Math.min(1,Math.max(.70,w / 950));
  const mirrored = index % 2 === 1;
  const terminus = section.hasAttribute("data-road-end");
  function geometry(s: number) {
    const point = (x: number,y: number): Point => ({ x: mirrored ? w-x : x, y });
    const edge = margin + 2.1*s;
    const dest = w - edge;
    const start = point(edge,0);
    const bends: Bend[] = [
      [point(edge,shelf*.34), point(edge+5*amplitude,shelf-115*amplitude), point(edge,shelf-83*amplitude)],
      [point(edge-5*amplitude,shelf-5*amplitude), point(w*.17,shelf-(78+15*s)*amplitude), point(w*.31,shelf-(44+17*s)*amplitude)],
      [point(w*.47,shelf-(6+13*s)*amplitude), point(w*.51,shelf-(88-15*s)*amplitude), point(w*.65,shelf-(53-18*s)*amplitude)],
      [point(w*.75,shelf-(36-20*s)*amplitude), point(w*.78,shelf-(9-6*s)*amplitude), point(w*.84,shelf-7*amplitude+s*2)],
      [point(w*.91,shelf-5*amplitude+s*3), point(dest,shelf-58*amplitude), point(dest,shelf+36*amplitude)],
      [point(dest,shelf+(h-shelf)*.38), point(dest,h-50*amplitude), point(dest,h)],
    ];
    return { start, bends: terminus ? bends.slice(0,4) : bends };
  }
  svg.setAttribute("viewBox",`0 0 ${w} ${h}`);
  const tracks = svg.querySelectorAll<SVGPathElement>("[data-strand]");
  for (const track of tracks) {
    const { start,bends } = geometry((Number(track.dataset.strand)-6)/6);
    const xy = (p: Point) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
    track.setAttribute("d","M"+xy(start)+bends.map(curve => " C"+curve.map(xy).join(" ")).join(""));
  }
  const { start,bends } = geometry(0);
  const stops = [0, shelf-106*amplitude, shelf-57*amplitude, shelf-18*amplitude, shelf+26*amplitude, shelf+82*amplitude, h];
  const samples = [{ scroll: 0, distance: 0, point: start }];
  let distance = 0;
  let previous = start;
  bends.forEach((bend,i) => {
    const origin = i ? bends[i-1][2] : start;
    for (let j=1; j<=48; j++) {
      const t = j/48;
      const p = pointOnBend(origin,bend,t);
      distance += Math.hypot(p.x-previous.x,p.y-previous.y);
      samples.push({ scroll: stops[i]+(stops[i+1]-stops[i])*t, distance, point: p });
      previous = p;
    }
  });
  const marker = svg.querySelector<SVGGElement>("[data-traveller]");
  const trace = svg.querySelector<SVGGElement>("g[stroke-dasharray]");
  let last = NaN;
  return (position: number, reduced: boolean) => {
    const y = reduced ? h+1 : Math.max(-1, Math.min(h+1,position));
    if (y === last) return;
    last = y;
    const visible = y>=0 && (terminus || y<h) && !reduced;
    if (marker) marker.style.visibility = visible ? "visible" : "hidden";
    let lo = 0, hi = samples.length-1;
    while (hi-lo>1) {
      const mid = (lo+hi)>>1;
      if (samples[mid].scroll<=y) lo=mid;
      else hi=mid;
    }
    const a=samples[lo], b=samples[hi];
    const t=unit((y-a.scroll)/(b.scroll-a.scroll || 1));
    const lerp=(a: number,b: number) => a+(b-a)*t;
    trace?.setAttribute("stroke-dashoffset",String(1-lerp(a.distance,b.distance)/distance));
    if (visible) marker?.setAttribute("transform",`translate(${lerp(a.point.x,b.point.x)} ${lerp(a.point.y,b.point.y)})`);
  };
}
