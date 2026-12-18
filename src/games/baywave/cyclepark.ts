import { cyclePosition, cycleRoutes, cycleRise as rise, crossing as bridge } from "./cycleway";
import * as T from "three";
import { Fx, Kit, pick, type V } from "./kit";
import { dice, clamp, type GroundPoint as Point } from "./map";
import { bicycle, cycleWheel, develop } from "./streetlife";
import { bench, cream, foliage, iron, palm, railColor, type Scenery } from "./scenery";
import { wildflowers } from "./landscape";
import { person } from "./life";
import { pennant } from "./beach";
import { pierCrossing } from "./ocean-walk";

const { x: mid, radius, start, end } = cycleRoutes[0];
const span = end - start,
  arc = Math.PI * radius;
const half = span + arc;
const ink = 0x293046,
  mint = 0x45ddb7,
  brick = 0xc56652,
  lemon = 0xf8bd42;
const intersections = [119, pierCrossing, 245, 443, 556];
const loop = (u: number) => cyclePosition(cycleRoutes[0], u);

function cyclist(s: Scenery, id: number) {
  const root = new T.Group();
  s.view.scene.add(root);
  const k = new Kit();
  const rng = dice(1722 + id * 17398);
  const kit = pick(rng, [0x2582d7, 0xde3136, 0x9759d7, mint, lemon, 0xdd4a88]);
  const skin = pick(rng, [0x985240, 0xecac6e, 0xffbe84, 0xb57857]);
  bicycle(k, kit, false, true);
  k.oval(0, 1.022, -0.198, 0.396, 0.188, 0.322, ink, Fx.rubber, 10, 5);
  k.oval(0, 1.282, -0.052, 0.426, 0.651, 0.344, kit, Fx.paint, 10, 7, 0.512, 0, 0, 0.574);
  k.oval(0, 1.32, -0.034, 0.442, 0.097, 0.349, cream, Fx.paint, 10, 5, 0.512, 0, 0, 0.341);
  k.oval(0, 1.539, 0.076, 0.162, 0.184, 0.176, skin);
  k.oval(0, 1.704, 0.155, 0.317, 0.393, 0.345, skin, Fx.paint, 10, 7, 0.111);
  k.oval(0, 1.713, 0.053, 0.32, 0.348, 0.242, ink);
  k.oval(0, 1.846, 0.112, 0.418, 0.271, 0.472, cream, Fx.paint, 11, 5, 0.236, 0, 0, 0.716);
  k.oval(0, 1.746, 0.283, 0.341, 0.092, 0.131, ink, Fx.chrome, 9, 5, 0.194);
  for (const d of [-1, 1]) {
    k.oval(d * 0.087, 1.933, 0.144, 0.057, 0.087, 0.291, kit, Fx.paint, 8, 5, 0.263);
    k.rod([d * 0.183, 1.438, 0.051], [d * 0.277, 1.186, 0.176], 0.077, kit, Fx.paint, 8, 0.065);
    k.rod([d * 0.277, 1.191, 0.175], [d * 0.267, 1.111, 0.306], 0.062, skin, Fx.paint, 8, 0.043);
    k.oval(d * 0.267, 1.099, 0.326, 0.142, 0.123, 0.159, ink);
    k.rod([d * 0.172, 1.781, 0.123], [d * 0.113, 1.569, 0.214], 0.012, ink, Fx.paint, 4);
  }
  k.oval(0, 0.77, -0.343, 0.093, 0.081, 0.084, 0xff311e, Fx.lamp, 6, 3);
  k.oval(0, 0.992, 0.418, 0.126, 0.087, 0.093, 0xffefa2, Fx.lamp, 6, 3);
  s.view.mesh(k, root);
  const wheels = [-1, 1].map((d) => {
    k.local(0, -0.336, 0, 0, () => cycleWheel(k, 0));
    const wheel = s.view.mesh(k, root);
    wheel.position.set(0, 0.336, d * 0.579);
    return wheel;
  });
  const legs = [-1, 1].map((side) => {
    k.post(0, 0, 0, 0.093, 0.409, ink, Fx.paint, 8, 0.08);
    const thigh = s.view.mesh(k, root);
    thigh.position.set(0.131 * side, 1.044, -0.202);
    k.post(0, 0, 0, 0.077, 0.413, skin, Fx.paint, 7, 0.049);
    k.post(0, 0.295, 0, 0.064, 0.123, cream);
    k.oval(0, 0, 0, 0.159, 0.166, 0.161, skin, Fx.paint, 7, 5);
    const shin = s.view.mesh(k, root);
    k.oval(0, 0, 0.039, 0.167, 0.131, 0.291, kit, Fx.paint, 8, 5, 0, 0, 0, 0.533);
    k.box(0, -0.062, 0, 0.156, 0.028, 0.284, cream);
    k.box(0, -0.091, 0, 0.151, 0.034, 0.086, iron);
    const shoe = s.view.mesh(k, root);
    k.post(0, 0, 0, 0.026, 0.165, railColor, Fx.chrome, 6);
    const crank = s.view.mesh(k, root);
    crank.position.set(side * 0.074, 0.338, -0.107);
    return (phase: number) => {
      const a = phase + (side === 1 ? 0 : Math.PI);
      crank.rotation.x = a;
      shoe.position.set(side * 0.131, 0.429 + 0.165 * Math.cos(a), -0.107 + 0.165 * Math.sin(a));
      const y = shoe.position.y - thigh.position.y,
        z = shoe.position.z - thigh.position.z;
      const m = Math.hypot(y, z);
      const bend = Math.sqrt(Math.max(0, 0.411 ** 2 - 0.25 * m * m)) / m;
      const q = 0.5 * y + bend * z,
        u = 0.5 * z - bend * y;
      shin.position.set(side * 0.131, thigh.position.y + q, thigh.position.z + u);
      thigh.rotation.x = Math.atan2(u, q);
      shin.rotation.x = Math.atan2(z - u, y - q);
    };
  });
  root.visible = false;
  return {
    root,
    tick(time: number, p: Point, position: ReturnType<typeof loop>, distance: number) {
      const { x, z, angle, lean } = position;
      const elevated = x < 1100;
      root.visible = true;
      const sin = Math.sin(angle),
        cos = Math.cos(angle);
      const side = (x - p.x) * cos - (z - p.z) * sin;
      const d =
        clamp(2.278 - Math.hypot(x - p.x, z - p.z, elevated ? rise(z) - (p.overpass ? rise(p.z) : 0) : 0), 0, 1.29) *
        (side > 0 ? 1 : -1);
      const wobble = 0.131 * Math.sin(0.39 * time + id) + d;
      root.position.set(x + wobble * cos, 0.058 + (elevated ? rise(z) : 0), z - wobble * sin);
      root.rotation.set(
        elevated ? -Math.atan((rise(z + 0.5) - rise(z - 0.5)) * cos) : 0,
        angle,
        0.381 * lean + 0.027 * Math.sin(distance * 1.43),
        "YXZ",
      );
      for (const wheel of wheels) wheel.rotation.x = distance / 0.336;
      for (const leg of legs) leg(distance * 1.43);
      s.view.contacts.stamp(root.position.x, root.position.z, angle, 1.32, 2.503, 0.392, elevated ? rise(z) : 0);
    },
  };
}

function track(s: Scenery) {
  const k = s.kit;
  const white = 0xfff4d3;
  for (const [near, far] of [
    [51, 311.83],
    [330.17, 579],
  ]) {
    k.flat(mid - 7.367, 0.007, (near + far) * 0.5, 29.119, far - near, 0x7baf52, Fx.grass);
    k.flat(1021.062, 0.008, (near + far) * 0.5, 8.571, far - near, 0xcab788, Fx.deck);
  }
  for (const z of intersections) {
    const narrow = z === pierCrossing;
    if (!narrow) k.flat(986.819, 0.022, z, 62.31, 6.213, 0xe0c19b, Fx.tile);
    for (const sign of [-1, 1]) {
      const x = mid + sign * radius;
      for (let i = -3; i <= 3; i++) k.flat(x + i * 0.38, 0.052, z, 0.204, narrow ? 2.166 : 4.137, white);
      const stop = z - sign * (narrow ? 1.588 : 2.716);
      k.flat(x, 0.052, stop, 2.743, 0.157, white);
      for (let j = -2; j <= 2; j++) {
        const u = x + j * 0.509;
        k.tri(
          [u - sign * 0.181, 0.052, stop - sign * 0.247],
          [u + sign * 0.181, 0.052, stop - sign * 0.247],
          [u, 0.052, stop - sign * 0.624],
          white,
        );
      }
    }
  }
  const corner = (u: number, v: number, h: number): V => {
    const { x, z, angle } = loop(u);
    return [x + v * Math.cos(angle), h + rise(z), z - v * Math.sin(angle)];
  };
  for (let dir = 0; dir < 2; dir++) {
    const spacing = span / 56;
    for (const [v, width, h, c, fx] of [
      [0, 3.316, 0.031, brick, Fx.road],
      [-1.417, 0.131, 0.042, white, Fx.paint],
      [1.417, 0.131, 0.042, white, Fx.paint],
    ]) {
      const strip = (a: number, b: number) => {
        const l = v - width * 0.5,
          r = v + width * 0.5;
        k.quad(corner(a, l, h), corner(b, l, h), corner(b, r, h), corner(a, r, h), c, fx);
      };
      for (let i = 0; i < 137; i++) strip(dir * half + (span * i) / 137, dir * half + (span * (i + 1)) / 137);
      for (let j = 0; j < 22; j++) strip(dir * half + span + (arc * j) / 22, dir * half + span + (arc * (j + 1)) / 22);
    }
    for (let n = 0; n < 56; n++) {
      const u = dir * half + (n + 0.613) * spacing;
      const { x, z, angle } = loop(u);
      if (intersections.some((q) => Math.abs(z - q) < 4.75)) continue;
      const h = rise(z);
      const dz = Math.cos(angle);
      k.local(x, 0.062 + h, z, angle, () => {
        if (n % 4 === 0) {
          const p = (u: number, v: number): V => [u, rise(z + dz * v) - h, v];
          k.quad(p(-0.086, 0.49), p(0.086, 0.49), p(0.086, -0.783), p(-0.086, -0.783), white);
          k.tri(p(-0.492, 0.451), p(0, 1.113), p(0.492, 0.451), white);
        } else {
          for (const side of [-1, 1]) k.flat(side * 1.257, 0, 0, 0.181, 0.073, white);
        }
      });
    }
  }
  for (let i = 0; i < 33; i++) {
    const z = 80 + i * 15.484;
    if (Math.abs(z - 321) < 12.39 || intersections.some((q) => Math.abs(z - q) < 5.84)) continue;
    const x = i === 0 || i === 32 ? 1001.13 : mid;
    const high = 6.831 + 1.211 * Math.sin(i * 4.197) + rise(z);
    palm(k, x, z, high, 38411 + i * 189);
    s.city.solid(x, z, 0.569, 0.582, high);
    k.post(x, 0.019, z, 0.587, 0.386, 0xe1ab89, Fx.stone, 9);
    if (Math.abs(z - 181) < 8) continue;
    const px = 1016.818;
    const y = 0.014;
    k.post(px, y, z, 0.107, 4.389, iron, Fx.paint, 7, 0.074);
    k.rod([px, y + 4.149, z], [px + 1.116, y + 4.512, z], 0.061, iron);
    k.box(px + 1.232, y + 4.552, z, 0.856, 0.13, 0.499, iron);
    k.box(px + 1.232, y + 4.485, z, 0.761, 0.081, 0.436, white, Fx.lamp);
    s.view.lamps.lamp(px, z, 16.132, 0xffba5f, 1.047);
    s.city.solid(px, z, 0.231, 0.231, 4.53);
    bench(k, 1017.373, y, z + 2.232, Math.PI / 2);
    s.city.solid(1017.373, z + 2.232, 0.746, 2.344, 1.151);
    if (i % 4 === 3)
      s.detail(px, z, 99, (k) => {
        k.local(1024.449, 0.02, z - 0.432, -1.49, () => person(k, 16698 + i * 7, "stand"));
        k.local(1024.211, 0.02, z + 0.532, -1.861, () => person(k, 35490 + i * 19, "stand"));
      });
    if (i % 6 === 5) s.flush(481);
  }
  s.flush(496);
}

function embankment(s: Scenery, x: number, side: number) {
  const { half, ramp, z } = bridge;
  const k = s.kit;
  const steps = 17;
  s.city.solid(x, z + side * (half + ramp) * 0.5, 3.91, half - ramp, 1.42, 0);
  for (let j = 0; j < steps; j++) {
    const a = z + side * (half - ((half - ramp) * j) / steps);
    const b = z + side * (half - ((half - ramp) * (j + 1)) / steps);
    const y = rise(a) - 0.248,
      v = rise(b) - 0.248;
    for (const d of [-1, 1]) {
      const u = x + d * 1.779;
      const p: V = [u, -0.317, a],
        q: V = [u, y, a],
        r: V = [u, v, b],
        t: V = [u, -0.317, b];
      if (d === side) k.quad(p, q, r, t, 0x93a5a7, Fx.concrete);
      else k.quad(t, r, q, p, 0x93a5a7, Fx.concrete);
      if (j % 2 === 1 && y > 0.143) k.box(u, 0.5 * y, a, 0.238, y, 0.178, cream, Fx.concrete);
    }
  }
  const entry = z + side * ramp,
    h = rise(entry) - 0.289;
  k.box(x, h * 0.5, entry, 3.622, h, 0.23, railColor, Fx.concrete);
  k.box(x, h - 0.49, entry, 3.707, 0.211, 0.259, mint, Fx.lamp);
  for (const d of [-1, 1]) k.box(x + 1.661 * d, h * 0.5, entry, 0.316, h, 0.491, iron, Fx.panel);
}
function crossing(s: Scenery) {
  const k = s.kit;
  for (const d of [-1, 1]) {
    const x = mid + d * radius;
    for (let i = 0; i < 64; i++) {
      const step = bridge.half / 32;
      const a = bridge.z + (i - 32) * step,
        b = a + step;
      const y = rise(a) - 0.009,
        v = rise(b) - 0.009;
      k.quad([x - 1.89, y, a], [x - 1.89, v, b], [x + 1.89, v, b], [x + 1.89, y, a], brick);
      k.quad(
        [x - 1.89, y - 0.441, a],
        [x + 1.89, y - 0.441, a],
        [x + 1.89, v - 0.441, b],
        [x - 1.89, v - 0.441, b],
        0x726e7b,
        Fx.concrete,
      );
      for (const side of [-1, 1]) {
        const px = x + side * bridge.rail;
        k.rod([px, y - 0.166, a], [px, v - 0.166, b], 0.339, cream, Fx.paint, 4, 0.339, false);
        k.rod([px, y - 0.273, a], [px, v - 0.273, b], 0.376, mint, Fx.paint, 4, 0.376, false);
        k.post(px, y, a, 0.06, 1.251, iron, Fx.paint, 5);
        for (const h of [1.177, 0.752, 0.392])
          k.rod(
            [px, y + h, a],
            [px, v + h, b],
            h > 1 ? 0.058 : 0.033,
            h > 1 ? lemon : cream,
            h > 1 ? Fx.lamp : Fx.paint,
            5,
            h > 1 ? 0.058 : 0.033,
            false,
          );
        if (i === 63) k.post(px, v, b, 0.06, 1.251, iron, Fx.paint, 5);
      }
    }
    for (const side of [-1, 1]) {
      embankment(s, x, side);
      for (const dz of [13.1, 26, 39]) {
        const z = 321 + side * dz;
        const h = rise(z);
        k.post(x, -0.093, z, 0.666, h - 0.134, 0xa8a4a6, Fx.concrete, 10, 0.599);
        k.box(x, h - 0.506, z, 3.774, 0.394, 1.32, iron);
        k.post(x, -0.047, z, 0.793, 0.427, railColor);
        if (h > 2.25) k.post(x, 1.23, z, 0.686, 0.376, lemon);
        s.city.solid(x, z, 1.372, 1.327, h + 0.1);
      }
      const dz = 321 + side * 11.1;
      k.box(x, 6.328, dz, 2.919, 0.095, 0.26, 0xffce8f, Fx.lamp);
      s.view.lamps.lamp(x, dz, 12, 0xffd7a2, 0.63);
    }
  }
  s.flush(653);
}
function gardens(s: Scenery) {
  const k = s.kit,
    r = dice(678);
  for (const [a, b] of [
    [73, 108],
    [130, 232],
    [257, 309],
    [332, 432],
    [456, 547],
  ]) {
    for (const z of [a, b]) {
      develop(s, { x: 993.861, z, w: 6.227, d: 3.366, y: 0.024, angle: Math.PI / 2, kind: "bicycles", seed: z * 71 });
      k.flat(994, 0.015, z, 12.212, 8.611, 0xc2b296, Fx.tile);
    }
    for (let z = a + 10; z < b - 6; z += 12.911) {
      if (z > a + 27 && z < a + 43) {
        develop(s, {
          x: 994.078,
          z,
          w: 10.34,
          d: 8.37,
          y: 0.031,
          angle: Math.PI / 2,
          kind: "lunch",
          seed: Math.round(z * 53),
        });
      } else {
        const x = 993.76 + r() * 2;
        foliage(k, x, 0.031, z, 5.79 + r() * 4.79, Math.floor(r() * 3286), r() < 0.289);
        s.city.solid(x, z, 0.52, 0.52, 6.45);
        const clearPier = Math.abs(z - 181) < 4;
        wildflowers(s, x - 1.928, z + (clearPier ? -2.931 : 2.931), 2.577, Math.round(z * 13), 0.433);
      }
    }
    if (b - a > 73)
      for (const dir of [-1, 1]) pennant(k, 999.86, 0.011, a + 35.8 + dir * 9.49, dir === 1 ? mint : lemon);
    s.flush(341);
  }
}

export function cycling(s: Scenery) {
  track(s);
  crossing(s);
  gardens(s);
  const riders = Array.from({ length: 15 }, (_, id) => cyclist(s, id));
  const source = { x: 0, z: 0, id: -1 };
  const active = new Map<number, (typeof riders)[number]>();
  const spare = riders.slice();
  const visible = new Map<number, { position: ReturnType<typeof loop>; distance: number }>();
  return {
    source,
    tick(time: number, p: Point, wet: number, hour: number) {
      const shown = wet < 0.73 && hour > 5.1 && hour < 22.1;
      const eye = s.view.camera.position;
      let best = 49;
      source.id = -1;
      visible.clear();
      for (let i = 0; shown && i < cycleRoutes.length; i++) {
        const route = cycleRoutes[i];
        if (eye.z < route.start - 130 || eye.z > route.end + 130 || Math.abs(eye.x - route.x) > 128) continue;
        const delta = (2 * route.leg) / route.riders;
        for (let j = 0; j < route.riders; j++) {
          const id = i * 64 + j;
          const distance = time * 4.343 + j * delta + (id % 2 === 0 ? delta * 0.394 : 0);
          const pose = cyclePosition(route, distance),
            { x, z } = pose;
          if ((eye.x - x) ** 2 + (eye.z - z) ** 2 > 115 ** 2) continue;
          visible.set(id, { position: pose, distance });
          const d = (x - p.x) ** 2 + (z - p.z) ** 2 + (eye.y - 1.2) ** 2;
          if (d < best) {
            best = d;
            source.x = x;
            source.z = z;
            source.id = id;
          }
        }
      }
      for (const [id, rider] of active) {
        if (visible.has(id)) continue;
        rider.root.visible = false;
        active.delete(id);
        spare.push(rider);
      }
      for (const [id, { position, distance }] of visible) {
        const rider = active.get(id) ?? spare.pop();
        if (!rider) continue;
        active.set(id, rider);
        rider.tick(time, p, position, distance);
      }
    },
  };
}
