import { dist, type Node, type Point } from "./map";

const turns = [
  [-226, 330],
  [-226, -336],
  [-490, -336],
  [-490, -584],
  [-4, -584],
  [-4, -686],
  [746, -686],
  [746, -336],
  [818, -336],
  [818, -188],
  [746, -188],
  [746, 119],
  [704, 119],
  [704, 443],
  [-226, 443],
  [-226, 626],
  [-490, 626],
  [-490, 330],
];
export const cityLoop: Node[] = turns.map(([x, z]) => ({ x, z, links: [] }));
function halt(section: number, at: number, curb: number, name: string) {
  const start = cityLoop[section],
    end = cityLoop[(section + 1) % cityLoop.length];
  const dx = Math.sign(end.x - start.x),
    dz = Math.sign(end.z - start.z);
  const roadX = dx ? at : start.x,
    roadZ = dz ? at : start.z;
  const width = curb + 3.526;
  return {
    roadX,
    roadZ,
    dx,
    dz,
    name,
    width,
    offset: Math.max(0, curb - 4.396),
    angle: Math.atan2(-dz, dx),
    x: roadX + dz * (curb + 1.391),
    z: roadZ - dx * (curb + 1.391),
    shelter: { x: roadX + dz * width, z: roadZ - dx * width },
  };
}
export const busStops = [
  halt(0, 211, 5.9, "Clover West"),
  halt(0, -11, 5.9, "West Station"),
  halt(1, -337, 5.9, "Shrine Hill"),
  halt(2, -389.5, 4.07, "Brick Lane"),
  halt(3, -198.4, 6.55, "Prism West"),
  halt(4, -635, 4.86, "Falls Gate"),
  halt(5, 291, 6.55, "Midtown"),
  halt(5, 570, 4.86, "Hibiki College"),
  halt(6, -533, 4.86, "North Hangars"),
  halt(7, 782, 4.86, "Skyport West"),
  halt(10, 76.5, 4.86, "South Yards"),
  halt(12, 283, 6.55, "Marina East"),
  halt(14, 502.5, 6.55, "Bridge End"),
  halt(15, -432, 6.55, "Coral Sands"),
  halt(17, -432, 4.07, "High Terrace"),
];
export function schedule(from: Point, to: Point) {
  const dx = Math.sign(to.x - from.x),
    dz = Math.sign(to.z - from.z);
  const id = busStops.findIndex(
    (s) =>
      s.dx === dx &&
      s.dz === dz &&
      Math.abs(s.roadX - from.x) + Math.abs(s.roadX - to.x) === Math.abs(from.x - to.x) &&
      Math.abs(s.roadZ - from.z) + Math.abs(s.roadZ - to.z) === Math.abs(from.z - to.z),
  );
  if (id < 0) return;
  const { roadX, roadZ } = busStops[id];
  return { id, at: Math.abs(roadX - from.x) + Math.abs(roadZ - from.z) };
}
const lengths = cityLoop.map((q, i) => dist(q, cityLoop[(i + 1) % cityLoop.length]));
export const circuit = lengths.reduce((sum, n) => sum + n, 0);
export function tourFleet(add: (index: number, u: number) => void) {
  const count = 15;
  for (let i = 0; i < count; i++) {
    let u = ((i + 0.126) * circuit) / count;
    let segment = 0;
    while (u > lengths[segment]) u -= lengths[segment++];
    add(segment, u);
  }
}
