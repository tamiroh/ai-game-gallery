import type { Point, Region } from "./map";

export type Workshop =
  "cycle" | "sound" | "paper" | "frame" | "flora" | "coffee" | "motor" | "kite" | "band" | "arcade" | "boat";

function workshop(bx: number, bz: number, corner: number, kind: Workshop, name: string) {
  const x = bx + (corner % 2 ? 14 : -14),
    z = bz + (corner < 2 ? -15.25 : 15.25) - (bz === -77 && corner > 1 ? 2 : 0);
  return { x, z, bx, bz, corner, w: 24, d: 21.5, kind, name };
}
export const workshops = [
  workshop(-189, -299, 3, "cycle", "Sprint Cycles"),
  workshop(-189, -225, 1, "sound", "333 Audio"),
  workshop(-115, -299, 0, "paper", "Paper Mill"),
  workshop(-115, -225, 3, "frame", "Frame Studio"),
  workshop(-41, -299, 2, "flora", "Flora Nursery"),
  workshop(-41, -225, 1, "coffee", "Parlor Roastery"),
  workshop(337, -299, 0, "motor", "Tiger Motor Works"),
  workshop(337, -225, 3, "kite", "Kite Sail Loft"),
  workshop(337, -151, 2, "band", "Reverb Hall"),
  workshop(337, -77, 0, "arcade", "Plasma Arcade"),
  workshop(337, -3, 3, "boat", "Ocean Boathouse"),
];

export function workshopAt(p: Point) {
  if (p.z > 27 || p.z < -326 || p.x < -216 || p.x > 364 || (p.x > -15 && p.x < 311)) return;
  return workshops.find((q) => Math.abs(p.x - q.x) < q.w / 2 && Math.abs(p.z - q.z) < q.d / 2);
}
export const doorHalf = 3.54;
export function loadingBay(x: number, z: number, w = 0, d = 0) {
  if (z > 36 || z < -336 || x < -227 || x > 374 || (x > -4 && x < 300)) return false;
  return workshops.some((q) => {
    const dx = Math.abs(x - q.x) - w * 0.5,
      dz = Math.abs(z - q.z) - d * 0.5;
    return (dx < doorHalf && Math.abs(dz - q.d * 0.5) < 7.52) || (dz < doorHalf && Math.abs(dx - q.w * 0.5) < 7.52);
  });
}
export function workshopWalls(b: Region, put: (x: number, z: number, w: number, d: number) => void) {
  const a = b.w * 0.5,
    c = b.d * 0.5,
    wing = a - doorHalf,
    end = c - doorHalf;
  for (const d of [-1, 1])
    for (const q of [-1, 1]) {
      put(b.x + d * (doorHalf + wing * 0.5), b.z + q * (c - 0.185), wing, 0.37);
      put(b.x + d * (a - 0.185), b.z + q * (doorHalf + end * 0.5), 0.37, end);
    }
}
