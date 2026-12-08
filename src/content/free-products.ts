import type { RedProduct } from "@/content/types";
import type { Locale } from "@/i18n/messages";

export const rackHandle = "press-brake-tool-rack";

const rackCopy = {
  en: {
    title: "RED Punch & Die Rack",
    short: "A workshop rack that keeps press-brake punches and dies together by the machine.",
    included: ["STEP assembly for CAD software", "GLB model for a 3D viewer"],
    assembled: "Assembled RED press-brake tooling rack",
    exploded: "Exploded view of the rack frame and tool shelves",
  },
  ro: {
    title: "Rastel RED pentru poansoane și matrițe",
    short: "Un rastel pentru atelier în care poți păstra poansoanele și matrițele lângă abkant.",
    included: ["Ansamblu STEP pentru programe CAD", "Model GLB pentru vizualizare 3D"],
    assembled: "Rastelul RED pentru scule de abkant, asamblat",
    exploded: "Vedere explodată a cadrului și a rafturilor pentru scule",
  },
};

export function getFreeProduct(handle: string, locale: Locale = "ro"): RedProduct | null {
  if (handle !== rackHandle) return null;
  const copy = rackCopy[locale];
  const images = [
    { url: "/work/tool-rack/assembled.webp", alt: copy.assembled, width: 1170, height: 900 },
    { url: "/work/tool-rack/exploded.webp", alt: copy.exploded, width: 1170, height: 900 },
  ];
  return {
    handle, title: copy.title, short: copy.short, included: copy.included, images, image: images[0],
    downloadName: "RED-Punch-and-Die-Rack.zip", downloadPath: `${rackHandle}/package.zip`,
  };
}
