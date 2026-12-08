// A shared 24-unit drawing grid keeps the navigation and project controls related.
const paths = {
  hall: "M3 20V9l9-6 9 6v11 M3 9l9-3 9 3 M6 20v-9l6-3 6 3v9 M3 20h4m10 0h4",
  rack: "M5 4v16m14-16v16 M5 7h14M5 12h14M5 17h14 M8 5v2m3-2v2m3 3v2m3-2v2",
  tooling: "M7 3h10v5l-5 5-5-5V3Z M3 16h5l4 4 4-4h5v5H3z",
  gauge: "M4 19V5h3v11h13v3H4Z M11 7h10m-3-3 3 3-3 3 M12 13V9",
  archive: "M3 5h7l2 3h9v12H3z M7 12h4m-4 4h8",
  work: "M3 8h18v12H3z M8 8V5h8v3 M3 12c5 2 13 2 18 0 M10 13h4",
  services: "M4 19 18 5l3 3L7 22H4v-3Z M12 5 5 12 2 9l7-7z M7 7l2 2",
  process: "M5 6h9a4 4 0 0 1 0 8h-4a3 3 0 0 0 0 6h8 M4 3l3 3-3 3m12 8 3 3-3 3",
  about: "M12 3 3 8v9l9 5 9-5V8z M3 8l9 5 9-5m-9 5v9",
  shop: "M4 9h16l1 12H3L4 9Z M8 10V7a4 4 0 1 1 8 0v3",
  contact: "M3 5h18v14H3z M4 6l8 7 8-7",
  arrow: "M5 18 18 5 M7 5h11v11",
  down: "M12 3v16m-7-7 7 7 7-7",
  menu: "M3 6h13l3-2M3 12h18M5 20l3-2h13",
  close: "m5 5 14 14m0-14L5 19",
  expand: "M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6",
} as const;

export type StudioIconName = keyof typeof paths;

export function StudioIcon({ name, size = 20 }: { name: StudioIconName; size?: number }) {
  return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>;
}
