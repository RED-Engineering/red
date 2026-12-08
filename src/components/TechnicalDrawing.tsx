"use client";

import { useId, type ReactNode } from "react";
import { useI18n } from "@/components/I18nProvider";
import type { DrawingId } from "@/content/types";

type Point = [number, number, number];
type Details = { top?: ReactNode; front?: ReactNode; right?: ReactNode };

function xy([x, y, z]: Point) {
  return [253 + x * 1.03 - y * .74, 194 + x * .34 + y * .48 - z];
}

function plane(origin: Point, u: Point, v: Point) {
  const [x, y] = xy(origin);
  const a = xy(origin.map((n, i) => n + u[i]) as Point);
  const b = xy(origin.map((n, i) => n + v[i]) as Point);
  return `matrix(${a[0]-x} ${a[1]-y} ${b[0]-x} ${b[1]-y} ${x} ${y})`;
}

function Block({ at, size, details = {}, red = false }: { at: Point; size: Point; details?: Details; red?: boolean }) {
  const [x,y,z] = at;
  const [w,d,h] = size;
  const faces = [
    { transform: plane([x+w,y,z+h], [0,1,0], [0,0,-1]), width: d, height: h, fill: "var(--sk-side)", art: details.right },
    { transform: plane([x,y+d,z+h], [1,0,0], [0,0,-1]), width: w, height: h, fill: "var(--sk-front)", art: details.front },
    { transform: plane([x,y,z+h], [1,0,0], [0,1,0]), width: w, height: d, fill: red ? "var(--sk-red)" : "var(--sk-top)", art: details.top },
  ];
  return faces.map(({transform,width,height,fill,art}) => <g key={transform} transform={transform}>
    <rect width={width} height={height} fill={fill} />{art}
  </g>);
}

function Bore({x,y,r=5}: {x:number;y:number;r?:number}) {
  return <g>
    <circle cx={x} cy={y} r={r} fill="var(--sk-hole)" />
    <circle cx={x} cy={y} r={r+2} fill="none" strokeWidth=".7" />
  </g>;
}

function Centerline({a,b}: {a:Point;b:Point}) {
  const [x1,y1]=xy(a), [x2,y2]=xy(b);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--sk-accent)" strokeDasharray="7 4 1 4" strokeWidth="1.15" />;
}

function Enclosure({detail}: {detail:boolean}) {
  const lid = detail ? 84 : 38;
  const top = <>
    {[-1,1].flatMap(i=>[-1,1].map(j=><Bore key={i+":"+j} x={92+i*82} y={54+j*44} r={2.8} />))}
    {Array.from({length:11},(_,i)=><rect key={i} x={51+i*8} y="32" width="3.1" height="46" rx="1.4" fill="var(--sk-hole)" strokeWidth=".65"/>)}
  </>;
  const front=<><rect x="17" y="12" width="60" height="24" rx="2.5" fill="var(--sk-hole)" /><Bore x={140} y={24} r={10}/><Bore x={165} y={24} r={4}/></>;
  return <>
    <Block at={[-92,-54,-20]} size={[184,108,52]} details={{front,top:<rect x="7" y="7" width="170" height="94" fill="var(--sk-hole)" />}}/>
    {detail && [[-84,-46],[84,-46],[-84,46],[84,46]].map(([x,y])=><Centerline key={x+":"+y} a={[x,y,34]} b={[x,y,lid]}/>)}
    <Block at={[-94,-56,lid-6]} size={[188,112,6]} details={{top}} red/>
  </>;
}

function Bracket({detail}: {detail:boolean}) {
  if(detail) return <g transform="translate(121 68) rotate(-9 115 85)">
    <path d="M12 0H224V50H234V138H221V192H12V138H0V50H12Z" fill="var(--sk-top)" />
    <path d="M12 50H224M12 138H221" stroke="var(--sk-accent)" strokeWidth="2" strokeDasharray="7 4"/>
    {[29,205].map(x=><g key={x}><Bore x={x} y={25}/><Bore x={x} y={165}/></g>)}
    {[43,119,185].map(x=><rect key={x} x={x-11} y="86" width="22" height="10" rx="5" fill="var(--sk-hole)"/>)}
  </g>;
  const holes=<><Bore x={21} y={21}/><Bore x={158} y={21}/></>;
  return <>
    <Block at={[-90,-48,-16]} size={[180,5,55]} details={{front:holes}}/>
    <Block at={[-90,-48,-18]} size={[180,97,5]} details={{top:<>{[31,90,149].map(x=><rect key={x} x={x-12} y="42" width="24" height="11" rx="5.5" fill="var(--sk-hole)" />)}</>}}/>
    <Block at={[-90,44,-18]} size={[180,5,43]} details={{front:holes}} red/>
  </>;
}

function Hinge({detail}: {detail:boolean}) {
  const angle=detail ? Math.PI/2.9 : .13;
  const width=83;
  const wing=plane([5,-51,0],[Math.cos(angle),0,Math.sin(angle)],[0,1,0]);
  const knuckles=[-48,-17,14];
  return <>
    <Block at={[-width,-51,-7]} size={[width,102,7]} details={{top:<><Bore x={21} y={25}/><Bore x={21} y={78}/></>}}/>
    <g transform={wing}>
      <rect x="0" y="0" width={width} height="102" fill="var(--sk-red)"/>
      <Bore x={60} y={25}/><Bore x={60} y={78}/>
    </g>
    {knuckles.map((y,i)=>{
      const [x1,y1]=xy([0,y,3]),[x2,y2]=xy([0,y+29,3]);
      return <g key={y}><path d={`M${x1} ${y1-8}L${x2} ${y2-8}Q${x2-10} ${y2} ${x2} ${y2+8}L${x1} ${y1+8}Q${x1+10} ${y1} ${x1} ${y1-8}Z`} fill={i===1?"var(--sk-red)":"var(--sk-top)"} /><ellipse cx={x2} cy={y2} rx="6" ry="8" fill="var(--sk-side)"/></g>;
    })}
    <Centerline a={[0,-83,3]} b={[0,95,3]}/>
  </>;
}

function Fixture() {
  return <>
    <Block at={[-92,-52,-18]} size={[184,104,17]} details={{top:<>{Array.from({length:6},(_,x)=>Array.from({length:4},(_,y)=><Bore key={x+":"+y} x={17+x*30} y={16+y*24} r={3.5}/>))}</>}}/>
    <Block at={[-75,-41,0]} size={[134,12,16]} red/>
    <Block at={[-75,0,0]} size={[15,40,18]} />
  </>;
}

export function TechnicalDrawing({id, className="", explode=false, light=false}: {id:DrawingId;className?:string;explode?:boolean;light?:boolean}) {
  const { t }=useI18n();
  const grid=useId();
  const plate={control:0,mount:1,hinge:2,fixture:3}[id];
  const title=t.work.drawingNames[plate];
  return <svg viewBox="0 0 500 320" className={`technical-plate ${light ? "plate-paper" : ""} ${className}`} role="img" aria-label={title}>
    <defs><pattern id={grid} width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".75" fill="var(--sk-grid)"/></pattern></defs>
    <rect width="500" height="320" fill={`url(#${grid})`}/>
    <g stroke="var(--sk-grid)" fill="none" strokeWidth=".8"><path d="M21 39V22H38M462 22H479V39M21 281V298H38M462 298H479V281" /></g>
    <g fill="none" stroke="var(--sk-line)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" className="sketch-object">
      {id==="control" && <Enclosure detail={explode}/>}
      {id==="mount" && <Bracket detail={explode}/>}
      {id==="hinge" && <Hinge detail={explode}/>}
      {id==="fixture" && <Fixture/>}
    </g>
  </svg>;
}
