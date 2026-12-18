import { musicShop } from "./tide-swing";
import type { Point } from "./map";

export const squares = {
  coral: { x: 2632, z: 1055, side: -1 },
  books: { x: 1816, z: 918, side: 1 },
  sundae: { x: 2744, z: 1055, side: 1 },
  floats: { x: 2298, z: 1193, side: -1 },
  orchid: { x: 2298, z: -480.5, side: -1 },
  bao: { x: 1928, z: 650.5, side: -1 },
  hoops: { x: 2632, z: 918, side: -1 },
  jazz: { x: 1704, z: 918, side: -1 },
} as const;

const anchors = Object.values(squares);
export function reservedEnd(q: Point) {
  return anchors.find((p) => q.x === p.x && q.z === p.z)?.side;
}
export const teaService = { cycle: 18, pour: 1.476, stop: 4.552, take: 6.411, set: 10.711, drink: 7.736 };
export const teaCourt = { x: squares.bao.x + 10.727, z: squares.bao.z - 21.773 };
export const baoSeat = { x: teaCourt.x + 1.624, z: teaCourt.z, y: 1.468, yaw: -Math.PI / 2 };
export const atBao = (p: Point) => Math.abs(p.x - teaCourt.x) < 4.514 && Math.abs(p.z - teaCourt.z) < 4.285;
export const usedBooks = { x: squares.books.x - 13.787, z: squares.books.z + 23.817 };
export const moonPost = { x: squares.books.x + 12.731, z: squares.books.z + 23.817 };
export function mailFlight(t: number) {
  const a = (t * Math.PI) / 8;
  return { a, beat: Math.sin(18 * a), x: 2.856 * Math.sin(a), z: 1.791 + 0.233 * Math.sin(2 * a) };
}
export const pit = { x: squares.coral.x + 10.684, z: squares.coral.z - 23.857 };
export const hoistTimes = [1.487, 3.625, 10.264, 12.581];
export const tidePlaza = { x: squares.floats.x, z: squares.floats.z - 24.078 };
export const netRig = { x: 12.213, z: 0.857, beam: 5.863, span: 6.294 };
function underCanvas(p: Point) {
  const u = Math.abs(p.x - tidePlaza.x - netRig.x) / netRig.beam;
  const v = Math.abs(p.z - tidePlaza.z - netRig.z) / netRig.span;
  return u < 1 && v < 1 && v > 0.812 - 0.75 * u;
}
export const mobileRadius = 3.216;
export const mobilePhase = (t: number) => (t * Math.PI) / 8;
export const market = { x: squares.orchid.x, z: squares.orchid.z - 20.791 };
export const sportsShop = { x: squares.hoops.x - 14.933, z: squares.hoops.z - 28.559 };
export function shelteredSquare(p: Point) {
  const x = p.x - squares.bao.x,
    z = p.z - squares.bao.z;
  return (
    underCanvas(p) ||
    (Math.abs(p.x - musicShop.x - 0.329) < 6.24 && Math.abs(p.z - musicShop.z) < 7.907) ||
    (Math.abs(p.x - usedBooks.x) < 6.022 && Math.abs(p.z - usedBooks.z) < 8.044) ||
    (Math.abs(p.x - pit.x) < 3.208 && Math.abs(p.z - pit.z) < 4.468) ||
    (Math.abs(p.x - market.x) < 13.568 && Math.abs(p.z - market.z) < 9.951) ||
    (Math.abs(x - 10.727) < 5.593 && Math.abs(z + 21.773) < 6.574) ||
    (Math.abs(p.x - sportsShop.x - 0.311) < 4.718 && Math.abs(p.z - sportsShop.z) < 7.24)
  );
}
