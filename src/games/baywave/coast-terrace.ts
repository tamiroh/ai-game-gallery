import { coastFountain } from "./coast-fountain";
import { coastLounge } from "./coast-lounge";
import type { Simulation } from "./simulation";
import { coastLift } from "./coast-lift";
import { coastSite, coastTop, liftX, liftZ } from "./coast-route";
import { cornerCenter, cornerRadius } from "./prism-plan";
import { Fx, type Kit, type V } from "./kit";
import type { Scenery } from "./scenery";
const { sin, cos, PI } = Math;
const ink = 0x1d383b,
  green = 0x2a6861,
  brass = 0xb67537,
  gold = 0xffbe64,
  deck = 0xbc7645;
const radius = cornerRadius - 0.164,
  wall = cornerCenter + radius;
function floor(k: Kit) {
  const slab = (x: number, z: number, u: number, v: number) =>
    k.box((x + u) / 2, -0.062, (z + v) / 2, u - x, 0.124, v - z, deck, Fx.deck);
  const west = liftX - 1.884,
    east = liftX + 1.884;
  const lip = liftZ - 1.794;
  slab(-wall, -cornerCenter, west, wall);
  slab(-cornerCenter, -wall, wall, -cornerCenter);
  slab(west, -cornerCenter, east, lip);
  slab(east, -cornerCenter, wall, wall);
  slab(west, liftZ + 1.866, east, wall);
  const p = (a: number, h: number): V => [-cornerCenter - radius * sin(a), h, -cornerCenter - radius * cos(a)];
  for (let j = 0; j < 28; j++) {
    const a = (PI * j) / 56,
      b = (PI * (j + 1)) / 56;
    k.tri([-cornerCenter, 0, -cornerCenter], p(a, 0), p(b, 0), deck, Fx.deck);
    k.quad(p(a, 0), p(b, 0), p(b, -0.104), p(a, -0.104), ink, Fx.chrome);
  }
}
function balustrade(k: Kit) {
  const points: number[][] = [];
  const line = (x: number, z: number, u: number, v: number) => {
    const n = Math.round(Math.hypot(u - x, v - z) / 1.43);
    for (let i = 0; i < n; i++) points.push([x + ((u - x) * i) / n, z + ((v - z) * i) / n]);
  };
  line(-cornerCenter, -wall, wall, -wall);
  line(wall, -wall, wall, wall);
  line(wall, wall, -wall, wall);
  line(-wall, wall, -wall, -cornerCenter);
  for (let i = 0; i < 19; i++) {
    const a = (i * PI) / 38;
    points.push([-cornerCenter - radius * cos(a), -cornerCenter - radius * sin(a)]);
  }
  for (const [j, [x, z]] of points.entries()) {
    const [u, v] = points[(j + 1) % points.length];
    k.post(x, -0.074, z, 0.041, 1.186, ink, Fx.chrome);
    k.post(x, 1.028, z, 0.059, 0.129, brass, Fx.chrome, 8);
    k.rod([x, 0.029, z], [u, 0.029, v], 0.146, green, Fx.panel, 8, 0.146, false);
    k.rod([x, 1.11, z], [u, 1.11, v], 0.051, brass, Fx.chrome, 8, 0.051, false);
    for (const h of [0.376, 0.614, 0.859]) k.rod([x, h, z], [u, h, v], 0.011, ink, Fx.paint, 5, 0.011, false);
    if (j % 3 === 0) {
      k.post(x, 0.132, z, 0.079, 0.162, brass, Fx.chrome, 9);
      k.post(x, 0.268, z, 0.073, 0.161, gold, Fx.lamp, 8);
      k.post(x, 0.418, z, 0.094, 0.039, ink, Fx.panel, 8);
    }
  }
}

export function coastTerrace(s: Scenery) {
  const { x, z } = coastSite;
  s.kit.local(x, coastTop, z, 0, () => {
    floor(s.kit);
    balustrade(s.kit);
  });
  s.flush(412);
  const lift = coastLift(s),
    fountain = coastFountain(s),
    lounge = coastLounge(s);
  return (sim: Simulation, t: number) => {
    lift(sim);
    fountain(t);
    lounge();
  };
}
