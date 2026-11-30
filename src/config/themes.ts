export const palette = {
  background: "#0B0C11",
  hallwayWall: "#252C3A",
  secondaryWall: "#11141E",
  door: "#493A31",
  desk: "#705044",
  violet: "#9372FF",
  warm: "#D3B66C",
  desktopBg: "#15172E",
  panel: "#242741",
  text: "#E1DFFF",
  textMuted: "#AEA9CE",
} as const;

export const accentColors = [
  { id: "violet", label: "Violet", value: "#9372FF" },
  { id: "gold", label: "Gold", value: "#D3B66C" },
  { id: "teal", label: "Teal", value: "#4FD1C5" },
  { id: "rose", label: "Rose", value: "#F27BA8" },
  { id: "sky", label: "Sky", value: "#6AA8FF" },
] as const;

export const wallpapers = [
  { id: "aurora", label: "Aurora" },
  { id: "grid", label: "Lattice" },
  { id: "dusk", label: "Dusk" },
] as const;

export type WallpaperId = (typeof wallpapers)[number]["id"];
