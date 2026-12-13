import { type Kit, Fx, type V, tone } from "../kit";
import { TAU, dist, clamp } from "../map";
import { Stage, Ink, weather, pose, blend, fade } from "./stage";
import { mailbox } from "./mailbox";
import { Ensemble } from "./ensemble";
import { pearl, placard, ink, butter, ivory, iris } from "./relics";
import { heard } from "./memory";

const { cos, sin, PI, abs, max, atan2, sqrt, pow } = Math;
const blue = 0x1b2a55,
  slate = 0x546d7e,
  cyan = 0x5dfffe,
  lime = 0xa1f8b2,
  bone = 0xffe8bc,
  black = 0x0a101b,
  brass = 0xaf6d37,
  red = 0xfe431e,
  rose = 0xfa525a,
  scale = 0xff9c21,
  indigo = 0x362652;
const z1 = -25.613;
const sand = (x: number, z: number) =>
  0.184 * sin(0.153 * x + 0.117 * z) + 0.141 * cos(x * 0.264 - z * 0.171) + 0.204 * sin(x * 0.282 + 0.067 * z);

export function comet(k: Kit, color: number, pale: number, large: boolean, dye = 2) {
  const body = (u: number, v: number): V => {
    const theta = TAU * v;
    const edge = max(0, sin(PI * u)) ** 0.611;
    const r = 0.079 * (1 - u) + edge * (0.249 + 0.157 * u);
    const w = 0.076 * (1 - u) + edge * (0.131 + 0.224 * u);
    return [u * 1.991 - 0.929, r * sin(theta) + 0.083 * sin(2 * u * PI), w * cos(theta)];
  };
  k.sheet(
    large ? 51 : 14,
    large ? 30 : 10,
    body,
    (u, v) => {
      const q = cos(22 * u + 3.7 * sin(TAU * v) * 1.011 + dye) + cos(v * 31.724 + u * 7.91 + dye * 2);
      const f = sin(v * TAU);
      const hue = (q < -0.68 && u > 0.176 && u < 0.84) || f < -0.691 ? pale : color;
      return tone(hue, (0.952 + 0.171 * f) * (u < 0.347 ? 0.86 + 0.36 * u : 1));
    },
    Ink.scale,
    1,
  );
  const radial = large ? 23 : 4;
  for (const d of [-1, 1]) {
    const nose: [number, number, number] = [0.814, -0.049, 0.191 * d];
    k.oval(...nose, 0.238, 0.227, 0.136, black, Ink.shine, large ? 23 : 8, large ? 11 : 5);
    if (large) {
      k.local(0.817, -0.049, 0.249 * d, d < 0 ? PI : 0, () => iris(k, 0, 0, 0, 0.092, butter));
      const tuft = (v: number): V => [
        1.018 - 0.386 * v * v,
        -0.131 - 0.171 * v + 0.069 * sin(v * 7),
        d * (0.034 + v * 0.38),
      ];
      for (let j = 0; j < 9; j++)
        k.rod(
          tuft(j / 9),
          tuft((j + 1) / 9),
          0.011 * (1 - 0.061 * j),
          pale,
          Ink.thread,
          5,
          0.009 * (1 - 0.076 * j),
          false,
        );
      const gill = (v: number): V =>
        body(0.713 + 0.052 * cos(v * PI * 1.291), (d < 0 ? 0.5 : 0) + d * (v - 0.461) * 0.277);
      for (let j = 0; j < 13; j++) k.rod(gill(j / 13), gill((j + 1) / 13), 0.011, bone, Ink.scale, 6, 0.011, false);
    }
    k.sheet(
      radial,
      large ? 21 : 5,
      (u, v): V => {
        const width = 0.241 + 0.353 * v + 0.18 * cos(v * TAU * 0.881);
        const y = v * (0.517 + 0.131 * u) * u;
        return [
          -0.782 - u * (0.529 + width),
          d * (0.026 + y + 0.059 * sin(u * PI * 3.19) * v),
          0.122 * sin(u * PI * 1.2 + v * 3.17) * u + 0.117 * u * v,
        ];
      },
      (u, v) => (v > 0.916 || u > 0.829 ? bone : tone(v < 0.478 ? pale : color, 1 - 0.12 * sin(v * 81))),
      Ink.thread,
    );
    k.sheet(
      large ? 16 : 3,
      large ? 14 : 4,
      (u, v): V => {
        const t = u * (0.313 + v * 0.417);
        return [
          0.459 + 0.114 * v - t,
          -0.154 - (0.096 + 0.412 * v) * u + 0.141 * sin(u * PI),
          (0.168 + (0.387 - 0.063 * v) * u + 0.103 * v) * d,
        ];
      },
      (u, v) => (u > 0.884 || v < 0.101 ? pale : color),
      Ink.thread,
    );
  }
  k.sheet(
    radial,
    large ? 13 : 3,
    (u, v): V => {
      const ridge = sin(u * PI) ** 0.633;
      return [0.49 - u * 1.18 - v * 0.37, 0.214 + 0.21 * ridge + 0.197 * v * ridge - 0.061 * u, 0.044 * sin(u * 9) * v];
    },
    (u, v) => (v > 0.824 || u < 0.117 ? pale : color),
    Ink.thread,
  );
  k.oval(1.028, -0.058, 0, 0.084, 0.058, 0.122, color, Fx.paint, 9, 5);
  if (large) {
    for (let j = 0; j < 12; j++) {
      const a = j * 0.157;
      const p = body(0.78 - a * 0.282, 0.015);
      for (const d of [-1, 1]) k.oval(p[0], p[1], p[2] * d, 0.027, 0.021, 0.036, ivory, Ink.neon, 6, 4);
    }
  }
}

function fry(k: Kit, c: number) {
  k.oval(0, 0, 0, 0.977, 0.217, 0.191, c, Ink.scale, 8, 5);
  k.tri([-0.279, 0, 0], [-0.617, 0.176, 0], [-0.614, -0.174, 0], c, Ink.thread);
  k.tri([-0.279, 0, 0], [-0.614, -0.174, 0], [-0.617, 0.176, 0], c, Ink.thread);
  k.oval(0.311, 0.029, 0, 0.045, 0.048, 0.167, ink, Ink.black, 5, 4);
  k.tri([0.122, 0.045, 0.094], [-0.13, 0.034, 0.181], [-0.064, -0.038, 0.101], ivory, Ink.scale);
}
function schools(s: Stage) {
  const dir = s.rng() < 0.5 ? 1 : -1;
  const tone = s.hum(0, 0, 57, 31, "swell", 1.138);
  const pod = s.draw(0, 0, 0, (k) => comet(k, red, 0xffe093, true, 5));
  pod.scale.setScalar(8.213);
  const glow = s.light(0, 13, 0, 29, 0xfda341, 13);
  const pod2 = s.draw(0, 0, 0, (k) => comet(k, 0xff7149, bone, true, 3));
  pod2.scale.setScalar(6.713);
  const lay = s.light(0, 0, 0, 24, 0x78e8ff, 16);
  const shoals = [cyan, lime, ivory, scale, rose].map((c) => new Ensemble(s, 100, (k) => fry(k, c)));
  const schools = [red, scale, bone].map((c) => new Ensemble(s, 21, (k) => comet(k, c, ivory, false, 7)));
  const silver = new Ensemble(s, 330, (k) => {
    k.oval(0, 0, 0, 1, 1, 1, 0x6bdfeb, Ink.shine, 8, 5);
    k.oval(0.201, 0.184, 0.361, 0.194, 0.16, 0.106, ivory, Ink.neon, 6, 4);
  });
  let lure = 0,
    ring = 0,
    out = 0,
    t = 0;
  const mark = { x: 0, z: z1 };
  s.note(11.388, 14.42, 4.038, "Ring bell", (a) => {
    ring = a.age + 19;
    a.sound("bell", 11.388, 14.42, 0.624, 0.899);
    a.sound("sing", 11.388, 14.42, 0.571, 0.713);
  });
  s.each((a) => {
    const p = a.p,
      d = dist(p, mark);
    const call = ring > a.age;
    const wanted = call || a.focus > 0.694;
    const near = fade(27, 9, d);
    lure = blend(lure, wanted ? 1 : 0, 0.629, a.dt);
    if (a.age > out && wanted) {
      a.sound("sing", pod.position.x, pod.position.z, 0.521 + 0.09 * sin(a.t * 0.225), 1.062);
      out = a.age + 4.638;
    }
    t += a.dt * (1 - 0.638 * a.focus);
    const q = dir * (t * 0.145 + 0.067);
    const bx = 30.128 * sin(q),
      bz = 16.417 * cos(q) - 1.612;
    const phi = a.t * 0.32;
    const aimX = clamp(p.x + sin(p.yaw) * 12 + 7.13 * sin(phi) * cos(p.yaw), -12, 12);
    const aimZ = clamp(p.z - cos(p.yaw) * 12 + 7.13 * sin(phi) * sin(p.yaw), -28, 36);
    pod.position.set(bx + (aimX - bx) * lure, 10.339 + 1.781 * sin(q * 3.513) - 3.62 * lure, bz + (aimZ - bz) * lure);
    const to = atan2(pod.position.z - p.z, p.x - pod.position.x);
    const forward = atan2(16.417 * sin(q) * dir, 30.128 * cos(q) * dir);
    const head = atan2(sin(to - forward), cos(to - forward));
    pod.rotation.set(0.13 * cos(q * 3), forward + head * lure, 0.109 * sin(q * 4), "YXZ");
    tone.x = glow.x = pod.position.x;
    tone.z = glow.z = pod.position.z;
    glow.y = pod.position.y + 0.882;
    tone.key = 32 + lure * 2.117 + 0.718 * cos(q * 1.744);
    const beta = t * 0.189 + 3.975;
    pod2.position.set(-7 - 23.12 * sin(beta), 7.83 + 1.733 * cos(beta * 3.113), -26 + 22.437 * cos(beta));
    pod2.rotation.set(0.102 * sin(beta), PI - beta, 0.147 * cos(beta * 2.31), "YXZ");
    lay.x = pod2.position.x;
    lay.z = pod2.position.z;
    lay.y = pod2.position.y + 1.02;
    for (let i = 0; i < 45; i++) {
      const id = i % 3,
        ang = i * 2.391 + t * (0.5 + 0.061 * sin(i)),
        l = 4.115 + 3.739 * cos(i * 4.72) + 4.542 * near;
      const x = (14 + 4 * sin(i)) * sin(ang),
        z = z1 + (10 + 2 * cos(i)) * cos(ang);
      const r = l * 0.781 + (1 - lure) * 0.52;
      const go = clamp(a.focus * 0.741 + lure * 0.265);
      const w = x + (p.x + r * sin(ang) - x) * go;
      const y = 4.473 + sin(ang * 2 + i) * 1.387 + cos(2 * i) * 1.466 + near * 0.641;
      const end = z + (p.z + r * cos(ang) - z) * go;
      schools[id].put(
        w,
        y,
        end,
        0.517 + 0.524 * abs(cos(i * 4.919)),
        undefined,
        undefined,
        ang,
        0.071,
        0.16 * sin(ang + i),
      );
    }
    schools.forEach((g) => g.flush());
    for (let j = 0; j < 365; j++) {
      const f = j % 5,
        i = j - f;
      const a1 = f * 2.292 + t * (0.346 + 0.053 * f) + 0.419 * sin(i);
      const r = 8.718 + 0.117 * i * (0.648 + 0.573 * cos(i * 0.387));
      const z0 = f === 3 ? 16 : -11 + f * 3.269;
      const sy = 0.39 + abs(sin(j)) * 1.41;
      const x = 2.81 * cos(i * 2.21) + r * sin(a1);
      const z = z0 + 3.148 * sin(i * 2.79) + r * cos(a1);
      const y = 2.311 + f * 2.728 + 1.431 * cos(2.31 * a1 + i * 2.1);
      shoals[f].put(x, y, z, sy, sy, sy, a1, 0, 0.171 * cos(i + 0.68 * a1));
    }
    shoals.forEach((g) => g.flush());
    for (let j = 0; j < 330; j++) {
      const m = (t * (0.093 + 0.039 * sin(j)) + j * 0.384437) % 1;
      const size = 0.043 + 0.131 * cos(j * 5.86) ** 2;
      silver.put(
        21.584 * cos(j * 1.94) + 0.231 * sin(j + t),
        m * 23,
        46.184 * sin(j * 2.412) + 0.391 * cos(t + j),
        size,
      );
    }
    silver.flush();
  });
}

function ribs(s: Stage) {
  const k = s.k;
  for (let i = 0; i < 17; i++) {
    const z = (i - 8) * 5.771;
    const h = 15.314 + 3.31 * sin(i * 0.517);
    for (const d of [-1, 1]) {
      const x = (16.847 + 0.714 * sin(i * 4)) * d;
      k.post(x, -1.472, z, 2.214, 4.17, slate, Ink.grille, 12, 1.471);
      k.post(x, 1.94, z, 1.164, h - 2.41, blue, Ink.grille, 11, 0.626);
      for (const y of [1.41, 2.81, h - 1.414]) {
        k.post(x, y, z, y < 3 ? 1.603 : 0.967, 0.419, brass, Ink.shine, 12);
        k.post(x, y + 0.214, z, y < 3 ? 1.616 : 0.979, 0.12, lime, Ink.luminous, 12);
      }
      const at = (u: number): V => {
        const a = u * PI;
        return [
          x * (1 - 0.498 * sin(a * 0.554)),
          0.431 + h * u + 0.591 * sin(a) - 0.947 * pow(u, 7),
          z + u * 2.341 - u * u * 3.27,
        ];
      };
      s.post(x, z, 1.934);
      if ((i >= 9 && i <= 13) || (i === 6 && d === 1)) continue;
      for (let j = 0; j < 17; j++) {
        const u = j / 17,
          v = (j + 1) / 17;
        const r = (f: number) => 0.743 * (1 - 0.918 * f) + 0.089 * sin(f * PI);
        k.rod(at(u), at(v), r(u), bone, Ink.ripple, 9, r(v), false);
      }
      const [xx, yy, zz] = at(1);
      k.oval(xx, yy, zz, 0.313, 0.499, 0.344, cyan, Ink.neon, 9, 6);
      if (i % 2 === 0) s.light(xx, yy - 1, zz, 21, cyan, 7.971);
    }
  }
  const back = (u: number): V => [0.443 * sin(u * TAU * 3), 24.46 + 3.139 * sin(TAU * u), -47 + u * 98];
  for (let j = 0; j < 47; j++) {
    const a = back(j / 47),
      b = back((j + 1) / 47);
    k.rod(a, b, 0.767, 0xb7a28f, Fx.paint, 10, 0.791, false);
    k.oval(a[0], a[1], a[2], 2.31, 2.77, 1.764, bone, Fx.paint, 11, 7);
    k.post(a[0], a[1], a[2], 0.492, 3.646, bone, 0, 7, 0.133);
    if (j % 3 === 1 && (a[2] < 7 || a[2] > 25)) {
      for (const d of [-1, 1]) {
        const link = (u: number): V => [
          d * (0.781 + 14.817 * sin(u * PI * 0.66)),
          a[1] - 0.182 - 16.44 * u ** 2,
          a[2] + 2.483 * u,
        ];
        for (let i = 0; i < 11; i++) {
          k.rod(link(i / 11), link((i + 1) / 11), 0.427 - i * 0.026, bone, Ink.ripple, 8, 0.4 - i * 0.026, false);
        }
      }
    }
  }
}
function submerged(s: Stage) {
  const k = s.k,
    r = s.rng;
  k.sheet(
    108,
    136,
    (u, v) => {
      const x = (u - 0.5) * 122,
        z = (0.5 - v) * 156;
      return [x, sand(x, z), z];
    },
    (u, v) => tone(0x96aba6, 0.76 + 0.164 * sin(u * 126 + cos(v * 73))),
    Ink.ripple,
    1,
    49,
    57,
  );
  k.flat(0, -1.291, 0, 688, 688, blue, Ink.ripple);
  for (const d of [-1, 1]) {
    for (let i = 0; i < 23; i++) {
      const x = d * (41 + sin(i * 0.714) * 2),
        z = (i - 11) * 8.363,
        h = 20 + r() * 61;
      k.box(x, h * 0.5 - 2, z, 8.61, h, 8.416, blue, Ink.bricks);
      k.local(x, 0, z, d < 0 ? PI / 2 : -PI / 2, () => {
        k.front(0, h * 0.48, 4.36, 7.82, h * 0.923, 0x5171ad, Ink.windows, 4, Math.round(h * 0.47));
        for (let j = 0; j < 12; j++) k.box(0, 4.412 * j, 4.61, 8.361, 0.163, 1.774, slate);
        k.box(0, 13.373, 5.761, 0.127, 29.136, 0.36, cyan, Ink.luminous);
      });
    }
  }
  for (let i = 0; i < 113; i++) {
    const a = TAU * r(),
      d = 69 + r() * 77,
      x = sin(a) * d,
      z = cos(a) * d,
      h = 11 + r() * 86;
    if (Math.hypot(x, z) < 71) continue;
    k.box(x, h * 0.5 - 2, z, r() * 10 + 6, h, r() * 10 + 6, blue, Ink.grille, 0.063 * sin(i), 0, 0.079 * cos(i * 2.1));
    k.post(x, h - 1, z, 0.096, 4.673, indigo);
    k.oval(x, h + 3.71, z, 0.38, 0.487, 0.381, rose, Ink.strip);
  }
  for (let j = 0; j < 4; j++) {
    const reefs = [];
    for (let n = 0; n < 49; n++) {
      const x = (r() > 0.5 ? 1 : -1) * (9.41 + 24 * r()),
        z = (r() - 0.5) * 111;
      if (abs(z) < 4.716) continue;
      const size = 0.29 + 1.96 * r();
      reefs.push(pose(x, sand(x, z) - 0.31, z, r() * TAU, size));
      if (size > 1.15 && abs(x) < 31) s.post(x, z, size * 0.484);
    }
    const color = [red, indigo, blue, 0x5ad998][j];
    s.copies((k) => {
      k.oval(0, 0.181, 0, 1.49, 0.722, 1.526, 0x304151, Ink.ripple, 7, 4, 0, 1);
      for (let h = 0; h < 7; h++) {
        const x = sin(h) * 0.418,
          z = cos(h) * 0.416;
        const l = 0.261 + 0.743 * r();
        k.rod([x, 0.113, z], [x + 0.228 * sin(h), l, z + 0.117 * cos(h)], 0.09, color, 0, 6, 0.192);
        k.post(x + 0.228 * sin(h), l, z + 0.117 * cos(h), 0.152, 0.014, ink);
      }
    }, reefs);
  }
  s.floor = (x, z) => sand(x, z) + 0.011;
  s.fence(-31.561, -52.349, 31.561, 53.194);
}
function ferries(s: Stage) {
  const k = s.k;
  const drain = (x: number, z: number, yaw: number, col: number, top: string, sub: string) => {
    const h = 3.27 + sand(x, z);
    k.local(x, h, z, yaw, () => {
      k.rod([0, 0, -0.347], [0, 0, 0.135], 4.049, blue, Ink.glass, 37);
      k.ring(0, 0, 0.107, 3.756, 0.27, brass, Ink.shine, 37);
      k.rod([0, 0, 0.14], [0, 0, 0.207], 3.37, col, Ink.tunnel, 43);
      k.ring(0, 0, 0.261, 3.391, 0.087, col, Ink.neon, 41);
      for (let i = 0; i < 12; i++) {
        const a = (TAU * i) / 12;
        k.oval(3.714 * sin(a), 3.714 * cos(a), 0.341, 0.283, 0.286, 0.241, col, Ink.luminous, 9, 5);
      }
      k.post(0, -3.231, 0, 0.333, 2.73, ink);
    });
    placard(s, x, h + 4.611, z, 7.938, 1.861, yaw, top, sub, col, ink);
    s.hum(x, z, 33, 54, "tube", 0.774);
    s.light(x + 1.7 * sin(yaw), h, z + 1.7 * cos(yaw), 13, col, 5.816);
  };
  drain(0, 52.961, PI, cyan, "P O O L", "S U R F A C E");
  s.door(0, 52.963, 3.521, "pool");
  drain(-30.988, 0, PI / 2, butter, "L O S T", "&   F O U N D");
  s.door(-30.988, 0, 3.241, "atrium");
  s.arrival("atrium", -26.396, 0, PI / 2, 0.162);
  drain(0, -51.636, 0, 0xfda4fc, "R E C", "T E S T   C A R D");
  s.door(0, -51.636, 3.42, "signal");
  s.arrival("signal", 0, -46.542, PI, 0.143);
  drain(30.843, 0, -PI / 2, 0xf67c98, "B L O O M", "N I G H T");
  s.door(30.843, 0, 3.554, "garden");
  s.arrival("garden", 26.225, 0, -PI / 2, 0.134);
  const x = 11.388,
    z = 14.42;
  k.local(x, sand(x, z), z, 0, () => {
    for (const d of [-1, 1]) k.post(d * 1.56, -0.318, 0, 0.166, 5.417, brass, Ink.shine);
    k.box(0, 4.96, 0, 4.08, 0.277, 0.491, brass);
    k.post(0, 2, 0, 1.231, 0.418, brass, Ink.shine, 23, 0.963);
    k.post(0, 2.36, 0, 1.017, 1.526, brass, Ink.shine, 23, 0.651);
    k.oval(0, 3.716, 0, 1.512, 1.17, 1.53, brass, Ink.shine, 19, 9);
    k.post(0, 4.247, 0, 0.192, 0.614, black);
    k.oval(0, 1.913, 0, 0.618, 0.618, 0.618, butter, Ink.luminous, 11, 7);
    k.post(0, 0.92, 0, 0.037, 0.974, ink);
  });
  s.light(x, 1, z + 0.83, 8, butter, 2.881);
}

function helmet(s: Stage) {
  const k = s.k,
    z = z1 - 4.94,
    c = 0x8fcccb;
  const oxygen = s.group(0, sand(0, z), z);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.post(0, 0, 0, 5.636, 1.3, brass, Ink.shine, 39, 4.816);
      k.post(0, 1.186, 0, 4.893, 0.382, c, Ink.shine, 36);
      k.oval(0, 4.836, 0, 9.719, 10.311, 9.72, brass, Ink.shine, 39, 21);
      k.post(0, 9.442, 0, 1.597, 0.918, brass, Ink.glass, 16);
      k.post(0, 10.127, 0, 1.713, 0.429, blue, Ink.grille, 17);
      for (const a of [-1.51, 0, 1.51]) {
        const r = a === 0 ? 2.903 : 1.874;
        k.local(0, 4.917, 0, a, () => {
          k.rod([0, 0, 3.816], [0, 0, 4.914], r, slate, Ink.shine, 29);
          k.rod([0, 0, 4.858], [0, 0, 4.972], r * 0.884, black, Ink.black, 33);
          k.ring(0, 0, 4.913, r * 0.885, 0.112, a ? brass : cyan, Ink.neon, 31);
          for (let i = -2; i <= 2; i++) {
            const x = r * i * 0.293,
              h = 2 * sqrt((r * 0.884) ** 2 - x * x);
            k.box(x, 0, 4.973, 0.114, h, 0.122, brass, Ink.shine);
            k.box(0, x, 4.975, h, 0.114, 0.122, brass, Ink.shine);
          }
          for (let i = 0; i < 12; i++) {
            const angle = (i * TAU) / 12;
            k.oval(r * 0.971 * sin(angle), r * 0.971 * cos(angle), 4.921, 0.213, 0.213, 0.206, brass, Fx.chrome, 8, 6);
          }
        });
      }
    },
    0,
    oxygen,
  );
  const eyes = s.draw(
    0,
    4.914,
    4.98,
    (k) => {
      for (const d of [-1, 1]) {
        k.oval(0.979 * d, 0, 0.216, 1.32, 1.76, 0.71, lime, Ink.luminous, 20, 9);
        k.oval(0.979 * d, 0, 0.582, 0.522, 0.841, 0.137, black, Ink.black);
      }
    },
    0,
    oxygen,
  );
  for (let j = 0; j < 22; j++) {
    const q = (TAU * j) / 22;
    k.post(5.026 * sin(q), 0.066, z + 5.026 * cos(q), 0.141, 1.293, slate, Ink.shine, 7);
  }
  s.each((a) => {
    const d = dist(a.p, { x: 0, z });
    const show = heard(s.memory, 3) || a.focus > 0.61;
    eyes.scale.y = (show ? 0.961 : 0.019) * (0.116 + 0.891 * fade(0, 0.161, abs(sin(a.t * 0.684))));
    eyes.visible = d < 36;
    eyes.position.x = clamp(a.p.x * 0.029, -0.337, 0.337);
  });
  s.post(0, z, 4.841);
  s.light(0, 5, z + 6, 17, lime, 6.686);
  s.hum(0, z, 32, 42, "breath", 1.107);
  pearl(s, 0, sand(0, z1 + 3) + 1.93, z1 + 3, 3);
}
export function shoal(s: Stage) {
  s.air = weather({
    zenith: 0x3178ae,
    horizon: 0x06405d,
    ground: 0x0d2643,
    skylight: 0x5461a2,
    beam: 0x32cad9,
    tint: 0x3791b8,
    fog: 0x0b2c5a,
    sun: 0x71e2ff,
    source: [0.356, 0.687, -0.162],
    reach: 113,
    sunSize: 0.283,
    moon: 0,
    field: 0.392,
    haze: 0.66,
    style: 4,
    shine: 0.364,
    motes: 1.183,
    warmth: 0.616,
    grain: 0.729,
  });
  s.steps = "plop";
  s.stride = 0.891;
  s.spawn = { x: -0.431, z: 43.481, yaw: 0.013, pitch: 0.16 };
  mailbox(s, -6.634, 31.443, 0.47, "sounder", 1, sand(-6.634, 31.443));
  s.arrival("sounder", -4.943, 28.612, 0.17, 0.054);

  submerged(s);
  ribs(s);
  ferries(s);
  helmet(s);
  schools(s);
}
