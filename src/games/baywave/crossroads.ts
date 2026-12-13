import { Fx, type Kit } from "./kit";
import { dist, height, type Point } from "./map";
import { iron, railColor, type Scenery } from "./scenery";

export interface Approach extends Point {
  width: number;
  major: boolean;
}
export interface Stoplight extends Point {
  shift: number;
  links: Approach[];
  offset: number;
  pedestrian: boolean;
  core: boolean;
}

function lenses(k: Kit, shift: number, east: boolean, r: number) {
  const face = (x: number, y: number, z: number, w: number, h: number, c: number, fx: Fx) => {
    k.quad(
      [x - w / 2, y - h / 2, z],
      [x + w / 2, y - h / 2, z],
      [x + w / 2, y + h / 2, z],
      [x - w / 2, y + h / 2, z],
      c,
      fx,
      1,
      1,
      shift * 2,
    );
  };
  const dark = 0x202437;
  const left = -2.652;
  k.box(left, 5.31, 0, 1.747, 0.705, 0.393, dark);
  for (let j = 0; j < 3; j++) {
    const x = left + j * 0.531 - 0.531;
    const fx = j === 1 ? (east ? Fx.amberEast : Fx.amberNorth) : east === (j === 0) ? Fx.signal : Fx.red;
    k.rod([x, 5.319, 0.194], [x, 5.319, 0.269], 0.212, 0x121427, Fx.rubber, 10);
    face(x, 5.319, 0.273, 0.371, 0.371, [0x3bffae, 0xffbc21, 0xff3533][j], fx);
    k.box(x, 5.551, 0.265, 0.402, 0.039, 0.354, iron);
  }
  k.box(0.327 - r, 3.037, 0, 0.692, 0.928, 0.319, iron);
  face(0.327 - r, 3.037, 0.163, 0.587, 0.837, 0xffffff, Fx.walker);
}

function signals(k: Kit, light: Stoplight) {
  const { x, z, links, shift, offset: r } = light;
  for (const link of links) {
    const dx = Math.sign(link.x - x),
      dz = Math.sign(link.z - z);
    const px = x - r * (dx + dz),
      pz = z + r * (dx - dz);
    const y = height(px, pz);
    k.local(px, y, pz, Math.atan2(dx, dz), () => {
      k.post(0, -0.074, 0, 0.136, 6.037, railColor, Fx.paint, 6, 0.082);
      k.post(0, -0.069, 0, 0.173, 0.601, iron, Fx.paint, 7);
      k.box((r - 1.741) * 0.5, 5.695, 0, r - 1.741, 0.132, 0.143, railColor);
      k.box(r - 2.593, 5.462, 0, 0.124, 0.479, 0.191, railColor);
      k.box(1.944, 5.259, 0, 2.039, 0.743, 0.109, 0x224363);
      k.front(1.944, 5.259, 0.065, 1.968, 0.671, 0xffffff, Fx.poster + 3 + (Math.abs(x + z) % 6));
      k.local(r, 0, 0, 0, () => lenses(k, shift + (light.pedestrian ? 20 : 0), !!dx, r));
    });
  }
}

const squares = [
  [-152, -114],
  [-78, 34],
  [-78, 182],
  [-152, 108],
  [-226, 182],
  [78, -188],
  [78, 34],
  [152, -114],
  [226, -114],
  [300, 34],
  [-583, -461],
  [-152, -482],
  [-152, -686],
  [-78, -584],
  [-226, -584],
  [226, -482],
  [507, -482],
  [746, -188],
  [-490, 443],
  [704, 321],
  [292, 1124],
];
function stoplight(s: Scenery, p: Point, links: Approach[], core = false) {
  const { x, z } = p;
  const offset = Math.max(...links.map((a) => a.width * 0.5)) + 0.981;
  const shift = Math.abs(7 * x + 13 * z + Math.round(x * 0.19)) % 20;
  const pedestrian = squares.some(([a, b]) => x === a && z === b);
  const junction = { x, z, links, offset, shift, pedestrian, core };
  s.city.lights.push(junction);
  for (const q of links) {
    const dx = Math.sign(q.x - x),
      dz = Math.sign(q.z - z);
    const px = x - offset * (dx + dz),
      pz = z + offset * (dx - dz);
    s.city.solid(px, pz, 0.283, 0.283, 6.054);
  }
  s.detail(x, z, 178, (k) => signals(k, junction));
}

export function centerLights(s: Scenery) {
  for (const n of s.city.nodes) {
    if (n.links.length < 3 || n.x < -226 || n.x === -4 || n.z === -40) continue;
    stoplight(
      s,
      n,
      n.links.map((p) => ({ x: p.x, z: p.z, width: 11.8, major: true })),
      true,
    );
  }
}

export function outerLights(s: Scenery, prism: Point) {
  const grid = new Map<number, { point: Point; links: Approach[] }>();
  const connect = (p: Point, q: Point, width: number, major: boolean) => {
    const id = p.x * 1e4 + p.z;
    if (!grid.has(id)) grid.set(id, { point: p, links: [] });
    grid.get(id)!.links.push({ ...q, width, major });
  };
  for (const road of s.city.streets) {
    const { points, width, major } = road;
    if (points.length !== 2) continue;
    const [a, b] = points;
    connect(a, b, width, major);
    connect(b, a, width, major);
  }
  for (const { point, links } of grid.values()) {
    if (links.length < 3 || !links.some((p) => p.major)) continue;
    if (links.some((q) => dist(q, point) < 49)) continue;
    if (dist(point, prism) < 19 || s.city.nodes.some((n) => dist(point, n) < 31)) continue;
    if ((point.x === -152 && point.z > 580) || (point.z === 443 && Math.abs(point.x - 240) < 492)) continue;
    stoplight(s, point, links);
  }
}
