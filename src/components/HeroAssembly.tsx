"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { useI18n } from "@/components/I18nProvider";

function rackGeometry(source: THREE.Object3D) {
  source.updateMatrixWorld(true);
  const instances = source.children[0]?.children ?? [];
  const rack = new THREE.Group();
  for (const instance of instances) {
    const faces: THREE.BufferGeometry[] = [];
    instance.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      const shape = node.geometry.index ? node.geometry.toNonIndexed() : node.geometry.clone();
      for (const name of Object.keys(shape.attributes)) {
        if (name !== "position" && name !== "normal") shape.deleteAttribute(name);
      }
      shape.applyMatrix4(node.matrixWorld);
      faces.push(shape);
    });
    if (!faces.length) continue;
    const geometry = mergeGeometries(faces);
    faces.forEach((face) => face.dispose());
    if (!geometry) continue;
    const name = instance.name.toLowerCase();
    const isTray = name.includes("prisme") || name.includes("cutit");
    const material = new THREE.MeshStandardMaterial({
      color: isTray ? "#ea4849" : name.includes("part_3") ? "#8f969c" : "#dfd9d0",
      metalness: .24, roughness: .45,
    });
    rack.add(new THREE.Mesh(geometry, material));
  }
  const center = new THREE.Box3().setFromObject(rack).getCenter(new THREE.Vector3());
  for (const part of rack.children) part.position.sub(center);
  rack.rotation.x = -Math.PI / 2;
  return rack;
}

function disposeMeshes(root: THREE.Object3D) {
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    node.geometry.dispose();
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    materials.forEach((material) => material.dispose());
  });
}

function RecordedRack() {
  const { t } = useI18n();
  const video = useRef<HTMLVideoElement>(null);
  const pointer = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [available, setAvailable] = useState(true);
  const playing = !paused && !reduce;

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const update = () => {
      if (!visible || !playing || document.hidden) { element.pause(); return; }
      void element.play().catch(() => {});
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, [visible, playing]);

  function turn(fraction: number) {
    const element = video.current;
    if (!element || !Number.isFinite(element.duration) || !element.duration) return;
    const next = element.currentTime + fraction * element.duration;
    element.currentTime = ((next % element.duration) + element.duration) % element.duration;
  }

  return <div className="rack-recorded">
    <video ref={video} muted playsInline loop preload="auto" aria-label={t.hero.assembly}
      poster="/work/tool-rack/assembled.webp" src="/work/tool-rack/turntable.webm"
      onError={() => setAvailable(false)}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        pointer.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
        setPaused(true);
      }}
      onPointerMove={(event) => {
        if (pointer.current === null || !event.isPrimary) return;
        turn((event.clientX - pointer.current) / Math.max(220, event.currentTarget.clientWidth));
        pointer.current = event.clientX;
      }}
      onLostPointerCapture={() => { pointer.current = null; }}
    />
    {available ? <div className="rack-tools">
      <button type="button" aria-label={t.hero.previous} onClick={() => turn(-1/16)}>←</button>
      {!reduce && <button type="button" onClick={()=>setPaused(!paused)}>{playing ? t.hero.pause : t.hero.resume}</button>}
      <button type="button" aria-label={t.hero.next} onClick={() => turn(1/16)}>→</button>
    </div> : <small className="rack-still-note" role="status">{t.hero.modelUnavailable}</small>}
  </div>;
}

export function HeroAssembly() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [state, setState] = useState<"loading" | "ready" | "still">("loading");
  const canvas = useRef<HTMLCanvasElement>(null);
  const spin = useRef(false);
  const rotate = useRef<(angle: number) => void>(() => {});
  const repaint = useRef<() => void>(() => {});
  const playing = !paused && !reduce;

  useEffect(() => {
    spin.current = playing;
    repaint.current();
  }, [playing]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({canvas: element, antialias: true, alpha: true});
    } catch {
      const frame = requestAnimationFrame(() => setState("still"));
      return () => cancelAnimationFrame(frame);
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1,1,1,-1,.1,18);
    camera.position.set(3.1,1.8,2.1);
    camera.lookAt(0,0,0);
    scene.add(new THREE.HemisphereLight(0xfff4e3,0x645260,1.65));
    const key = new THREE.DirectionalLight(0xfff5e6,2.55);
    key.position.set(2,4,3);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffaaa7,1.35);
    rim.position.set(-2,2,-3);
    scene.add(rim);

    const turntable = new THREE.Group();
    scene.add(turntable);
    let disposed = false, onScreen = false, ready = false, dragging = false;
    let frame = 0, last = 0, angle = 0, pointerX = 0;
    function draw(now: number) {
      frame = 0;
      if (disposed || !ready || !onScreen || document.hidden) { last = 0; return; }
      if (spin.current && !dragging && last) angle += Math.min(now-last,50)*.00026;
      last = now;
      turntable.rotation.y = angle;
      renderer.render(scene,camera);
      if (spin.current && !dragging) frame = requestAnimationFrame(draw);
    }
    function schedule() {
      if (!frame && !disposed) frame = requestAnimationFrame(draw);
    }
    repaint.current = schedule;
    rotate.current = (delta) => { angle += delta; schedule(); };
    function resize() {
      const width = element!.clientWidth, height = element!.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width,height,false);
      const aspect = width/height;
      const half = Math.max(.85,.76/aspect);
      camera.left = -half*aspect;
      camera.right = half*aspect;
      camera.top = half;
      camera.bottom = -half;
      camera.updateProjectionMatrix();
      schedule();
    }
    const size = new ResizeObserver(resize);
    size.observe(element);
    const visibility = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; last = 0; schedule(); });
    visibility.observe(element);
    const down = (e:PointerEvent) => { if (!e.isPrimary || e.button !== 0) return; dragging = true; pointerX = e.clientX; element.setPointerCapture(e.pointerId); };
    const move = (e:PointerEvent) => {
      if (!dragging || !e.isPrimary) return;
      angle += (e.clientX-pointerX)*.013;
      pointerX = e.clientX;
      schedule();
    };
    const up = () => { dragging = false; last = 0; schedule(); };
    const lostContext = () => { if (!disposed) { ready = false; setState("still"); } };
    element.addEventListener("pointerdown",down);
    element.addEventListener("pointermove",move);
    element.addEventListener("lostpointercapture",up);
    element.addEventListener("webglcontextlost",lostContext);
    document.addEventListener("visibilitychange",schedule);

    new GLTFLoader().load("/api/hero-model",(file) => {
      if (!disposed) {
        const rack = rackGeometry(file.scene);
        turntable.add(rack);
        ready = rack.children.length > 0;
        resize();
        if (ready) renderer.render(scene,camera);
        setState(ready ? "ready" : "still");
        schedule();
      }
      disposeMeshes(file.scene);
    },undefined,() => { if (!disposed) setState("still"); });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      size.disconnect();
      visibility.disconnect();
      document.removeEventListener("visibilitychange",schedule);
      element.removeEventListener("pointerdown",down);
      element.removeEventListener("pointermove",move);
      element.removeEventListener("lostpointercapture",up);
      element.removeEventListener("webglcontextlost",lostContext);
      repaint.current = () => {};
      rotate.current = () => {};
      disposeMeshes(scene);
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  if (state === "still") return <RecordedRack />;
  return <div className="rack-live" data-state={state}>
    <canvas ref={canvas} aria-label={t.hero.assembly} role="img"/>
    {state === "ready" && <div className="rack-tools">
      <button type="button" aria-label={t.hero.previous} onClick={() => rotate.current(-Math.PI/8)}>←</button>
      {!reduce && <button type="button" onClick={()=>setPaused(!paused)}>{playing ? t.hero.pause : t.hero.resume}</button>}
      <button type="button" aria-label={t.hero.next} onClick={() => rotate.current(Math.PI/8)}>→</button>
    </div>}
  </div>;
}
