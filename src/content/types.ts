export type DrawingId = "control" | "mount" | "fixture" | "hinge";

export type ShopImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type RedProduct = {
  handle: string;
  title: string;
  short: string;
  included: string[];
  image: ShopImage;
  images: ShopImage[];
  downloadName: string;
  downloadPath: string;
};

export type ProjectRevision = {
  rev: string;
  note: string;
};

export type ProjectFigure = {
  src: string;
  caption: string;
};

export type RedProject = {
  slug: string;
  code: string;
  title: string;
  year: string;
  oneLiner: string;
  role: string;
  process: string;
  material: string;
  status: string;
  featuredSize: "large" | "medium" | "small";
  cover: string;
  gallery: ProjectFigure[];
  problem: string;
  idea: string;
  cad: string;
  prototype: string;
  manufacturing: string;
  result: string;
  revisions: ProjectRevision[];
  relatedProductHandle?: string;
};
