import type { Point } from "./map";

export const marinas = [
  { name: "Sunset Marina", x: 8, z: 130, heading: Math.PI / 2, berth: { x: 22, z: 130 } },
  { name: "Carnival Wharf", x: 213, z: 131, edge: 5, heading: Math.PI, berth: { x: 213, z: 146 } },
  { name: "East Harbor", x: 369, z: 101, edge: 5, heading: Math.PI, berth: { x: 369, z: 116 } },
  { name: "Beacon Landing", x: 86, z: 324, edge: 4.5, heading: 0, berth: { x: 86, z: 308 } },
  { name: "North Marina", x: 66, z: -209, heading: -Math.PI / 2, berth: { x: 52, z: -209 } },
  { name: "Park Pier", x: 560, z: 183, heading: -Math.PI / 2, berth: { x: 546, z: 183 } },
  { name: "Riverwalk", x: 66, z: -610, heading: -Math.PI / 2, berth: { x: 52, z: -610 } },
  { name: "Fisher Pier", x: -563, z: 774, heading: Math.PI, berth: { x: -563, z: 790 } },
  { name: "Wind Coast", x: 799, z: 654, heading: Math.PI, berth: { x: 799, z: 670 } },
  { name: "Dome Landing", x: -17, z: 998, heading: 0, berth: { x: -17, z: 982 } },
  { name: "Festival Pier", x: 249, z: 1445, heading: Math.PI, berth: { x: 249, z: 1461 } },
  { name: "Ocean Walk Pier", x: 1022, z: 181, heading: Math.PI / 2, berth: { x: 1038, z: 181 } },
  { name: "Castle Pier", x: 1476, z: -1108, heading: -Math.PI / 2, berth: { x: 1460, z: -1108 } },
  { name: "Sailfront Pier", x: 1476, z: 97, heading: -Math.PI / 2, berth: { x: 1460, z: 97 } },
  { name: "Golden Marina", x: 1476, z: 1236, heading: -Math.PI / 2, berth: { x: 1460, z: 1236 } },
  { name: "College Marina", x: 2200, z: -947, heading: -Math.PI / 2, berth: { x: 2184, z: -947 } },
  { name: "Jade Quay", x: 2124, z: 506, heading: Math.PI / 2, berth: { x: 2140, z: 506 } },
  { name: "Opera Landing", x: 2200, z: 643, heading: -Math.PI / 2, berth: { x: 2184, z: 643 } },
  { name: "Mariner Wharf", x: 2421, z: 1372, heading: Math.PI, berth: { x: 2421, z: 1388 } },
  { name: "Circuit Pier", x: 3484, z: 49, heading: Math.PI / 2, berth: { x: 3500, z: 49 } },
  { name: "College Pier", x: 2536, z: -1276, heading: 0, berth: { x: 2536, z: -1292 } },
  { name: "Alba Marina", x: 2944, z: 1372, heading: Math.PI, berth: { x: 2944, z: 1388 } },
];

export interface Landing {
  i: number;
  x: number;
  z: number;
  dx: number;
  dz: number;
  edge: number;
  ramp: number;
  front: number;
}
export const pierFloor = -0.844;
const areas = new Map<number, Landing[]>();
export const landings = marinas.map(({ x, z, heading, berth, edge = 4 }, i) => {
  const length = Math.hypot(x - berth.x, z - berth.z);
  const dx = Math.round(Math.sin(heading)),
    dz = -Math.round(Math.cos(heading));
  const pier = { i, x, z, dx, dz, edge, ramp: length - 5.428, front: length - 1.937 };
  for (let u = Math.floor((x - 19) / 64); u <= Math.floor((x + 19) / 64); u++) {
    for (let v = Math.floor((z - 19) / 64); v <= Math.floor((z + 19) / 64); v++) {
      const key = u + v * 128;
      if (!areas.has(key)) areas.set(key, []);
      areas.get(key)!.push(pier);
    }
  }
  return pier;
});
export function along(pier: Landing, x: number, z: number) {
  return (x - pier.x) * pier.dx + (z - pier.z) * pier.dz;
}
export function pierPoint(pier: Landing, t: number, u = 0) {
  const { x, z, dx, dz } = pier;
  return { x: x + dx * t - dz * u, z: z + dz * t + dx * u };
}
export function pierAt(p: Point, gate = false) {
  const items = areas.get(Math.floor(p.x / 64) + Math.floor(p.z / 64) * 128);
  if (!items) return;
  for (const pier of items) {
    const t = along(pier, p.x, p.z);
    if (t < pier.edge - (gate ? 1.237 : 0.246) || t > pier.front) continue;
    const u = Math.abs((p.z - pier.z) * pier.dx - (p.x - pier.x) * pier.dz);
    if (u < (t < pier.ramp ? 1.577 : 4.007)) return pier;
  }
}
export function pierHeight(p: Landing, x: number, z: number) {
  const q = (along(p, x, z) - p.edge) / (p.ramp - p.edge);
  return pierFloor * Math.max(0, Math.min(1, q));
}
export function pierExit(pier: Landing, p: Point) {
  if (along(pier, p.x, p.z) < pier.ramp) return [];
  return [pierPoint(pier, (pier.ramp + pier.front) * 0.5)];
}
