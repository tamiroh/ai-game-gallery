import { Kit, Fx, type V } from "../kit";
import { TAU, dice, clamp, dist } from "../map";
import { Ink, Stage, pose, weather, fade, blend } from "./stage";
import { ink, ivory, red, butter, placard, label } from "./relics";

const { PI, sin, cos, abs, atan2, hypot, min } = Math;
const tile = 0xade1d8,
  glass = 0x5ac2ce,
  cyan = 0x41f2fa,
  trim = 0x2c7788,
  lime = 0xc2ffcf,
  white = 0xe8fffd;
const metal = 0x809ca1,
  sign = 0xbb3038,
  indigo = 0x203d57;

function floorAt(x: number, z: number) {
  return 0.119 - 1.166 * fade(0, 3.618, min(15.921 - abs(x), 32.34 - abs(z)));
}
function tiles(k: Kit, x: number, y: number, z: number, w: number, h: number, color: number, n = 0.317) {
  k.front(x, y, z, w, h, color, Ink.mosaic, w / n, h / n);
}
export function spout(s: Stage, x: number, y: number, z: number, height: number) {
  const g = s.group(x, y, z);
  const k = s.k;
  const n = 9;
  k.local(x, y, z, 0, () => {
    for (let j = 0; j < 6; j++) {
      const a = (TAU * j) / 6;
      const u = cos(a) * 0.293,
        v = sin(a) * 0.293;
      k.post(u, -0.012, v, 0.078, 0.079, metal, Ink.shine, 6);
    }
  });
  const ripple = s.draw(0, 0.023, 0, (k) => k.ring(0, 0, 0, 0.483, 0.009, cyan, Ink.luminous, 26), 0, g);
  ripple.rotation.x = PI / 2;
  const drip = s.draw(
    0,
    0,
    0,
    (k) => {
      for (let j = 0; j < n; j++) {
        k.oval(0.029 * sin(4 * j), j * 0.19, cos(j) * 0.043, 0.046, 0.271, 0.064, j % 3 ? cyan : ivory, Fx.glass, 6, 4);
      }
    },
    0,
    g,
  );
  let struck = false;
  s.each((a) => {
    const p = (a.t * 0.327 + abs(z) * 0.529 + x + 56) % 1;
    const delta = fade(0.331, 0.659, p);
    drip.position.y = height * (1 - delta);
    drip.scale.y = min(1, 1 - delta);
    ripple.visible = p > 0.626;
    ripple.scale.setScalar(fade(0.616, 0.917, p) * 1.727);
    if (p > 0.627 && !struck) {
      struck = true;
      a.sound("drip", x, z, 0.747 + 0.176 * cos(x + z), 0.687);
    }
    if (p < 0.26) struck = false;
  });
}
function atrium(s: Stage) {
  const k = s.k;
  const radius = 31;
  const end = 48;
  k.flat(0, -1.11, 0, 36.241, 68.881, 0x1fc3ed, Ink.mosaic, 126, 217);
  k.flat(0, 0.012, 0, 32.457, 65.415, 0x1493ad, Ink.water);
  for (const d of [-1, 1]) {
    k.flat(d * 23.69, 0.116, 0, 15.364, 96, tile, Ink.mosaic, 52, 302);
    k.flat(0, 0.116, d * 40.218, 32.223, 15.622, tile, Ink.mosaic, 103, 51);
    k.flat(d * 16.143, 0.128, 0, 0.466, 65.66, trim, Ink.mosaic, 2, 192);
    k.flat(0, 0.127, d * 32.615, 32.57, 0.466, trim, Ink.mosaic, 98, 2);
    for (let i = -9; i <= 9; i++) {
      const z = i * 3.418;
      k.flat(d * 15.837, 0.123, z, 0.487, 1.427, ivory, Ink.slate);
      k.flat(d * 16.294, 0.127, z, 0.623, 0.641, i % 2 ? sign : ink, Fx.paint);
    }
    for (let j = 0; j < 14; j++) {
      const u = j / 14,
        edge = 16.104 - u * 3.791;
      const y = 0.109 - 1.236 * fade(-0.047, 0.922, u);
      const w = 32.31 - u * 7.353;
      k.box(edge * d, y - 0.158, 0, 0.367, 0.317, 64.781 - u * 7.438, j === 1 ? cyan : trim, Ink.slate);
      k.box(0, y - 0.158, d * (32.382 - u * 3.774), w, 0.317, 0.341, j === 1 ? cyan : trim, Ink.slate);
    }
    for (let i = -7; i <= 7; i++) {
      const z = i * 6.427;
      const x = 21.16 * d;
      k.post(x, -0.064, z, 0.933, 13.975, tile, Fx.paint, 20);
      k.post(x, 0.119, z, 1.156, 0.69, trim, Ink.grille, 16);
      k.post(x, 4.461, z, 1.041, 0.387, indigo, Fx.paint, 16);
      k.post(x, 4.784, z, 1.132, 0.164, cyan, Ink.neon, 16);
      k.post(x, 9.743, z, 1.503, 1.161, trim, Fx.paint, 16, 1.046);
      s.post(x, z, 1.042);
      k.box(x, 10.31, z, 3, 1.719, 3.088, glass, Fx.concrete);
      for (const y of [5.4, 10.183]) {
        k.box(d * 26.132, y, z, 10.773, 0.429, 6.433, tile, Fx.paint);
        k.box(d * 20.684, y, z, 0.491, 0.516, 6.433, metal, Fx.paint);
        k.box(d * 20.38, y - 0.277, z, 0.136, 0.137, 6.421, cyan, Ink.strip);
        k.box(d * 22.22, y - 0.291, z, 0.317, 0.212, 5.513, i % 2 ? white : butter, Ink.neon);
        k.box(d * 20.69, y + 1.209, z, 0.077, 0.078, 6.438, indigo);
        for (let j = -4; j <= 4; j++) k.post(d * 20.69, y + 0.127, z + j * 0.687, 0.033, 1.074, trim, Fx.chrome, 6);
      }
      if (i % 2 === 0) s.light(x, 3.829, z, 16, i % 4 === 0 ? cyan : lime, 5.738);
    }
    for (let i = -2; i <= 2; i++) {
      const x = i * 7.23;
      k.local(x, 0, d * end, d === 1 ? PI : 0, () => {
        tiles(k, 0, 9.378, 0, 7.384, 19.132, tile);
        tiles(k, 0, 7.73, 0.113, 7.382, 1.786, trim, 0.168);
        k.box(0, 11.247, 0.038, 7.32, 0.978, 0.961, trim);
      });
    }
    k.local(d * radius, 0, 0, (-d * PI) / 2, () => {
      tiles(k, 0, 8.176, 0, 96.618, 21.851, 0x76b3bf);
      for (let j = -6; j <= 6; j++) {
        const x = j * 6.74;
        k.box(x, 2.661, 0.251, 4.932, 5.186, 0.481, trim);
        tiles(k, x, 2.443, 0.551, 4.331, 4.768, tile);
        k.box(x, 4.819, 0.633, 4.837, 0.131, 0.183, white, Ink.strip);
      }
    });
    for (const z of [-47.9, 47.9]) k.box(24 * d, 8, z, 15.594, 23, 0.73, tile, Fx.panel);
  }
  s.fence(-30.22, -47.523, 30.22, 47.523);
  for (let i = -7; i <= 7; i++) {
    const z = i * 6.428;
    const curve = (t: number): V => [22.31 * cos(PI * t), 11.733 + 12.67 * sin(PI * t), z];
    for (let j = 0; j < 24; j++) k.rod(curve(j / 24), curve((j + 1) / 24), 0.42, trim, Fx.paint, 7, 0.421, false);
    if (i === 7) continue;
    k.sheet(
      21,
      2,
      (u, v) => {
        const p = curve(u);
        return [p[0], p[1] + 0.269, p[2] + v * 6.431];
      },
      (u) => (u > 0.411 && u < 0.599 ? cyan : tile),
      Ink.mosaic,
      2,
      97,
      13,
    );
    k.box(0, 11.312, z, 44.647, 0.643, 0.727, indigo);
    k.box(0, 11.042, z, 39.13, 0.223, 0.345, i % 3 ? lime : cyan, Ink.neon);
    for (let j = -2; j <= 2; j++) {
      const x = 7.22 * j;
      const l = 2.737 + 1.764 * sin(j * 3.846 + i * 7.811);
      k.post(x, 11.721 - l, z, 0.046, l, ink);
      k.oval(x, 11.432 - l, z, 0.716, 0.739, 0.696, ivory, Ink.luminous);
    }
  }
  for (const d of [-1, 1]) {
    k.box(d * 26.663, 13.63, 0, 11.131, 0.783, 97, trim);
    k.box(0, 15.613, d * 46.711, 44.719, 10.614, 3.617, trim);
  }
  s.flush();
}

function boards(s: Stage) {
  const k = s.k;
  for (const d of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      k.local(16.683 * d, 0, -12.884 + i * 7.062, (-d * PI) / 2, () => {
        k.box(0, 0.421, 0, 0.666, 0.587, 0.636, trim);
        k.box(0, 0.767, 0.131, 1.064, 0.203, 1.3, ivory);
        k.box(0, 0.884, 0.131, 0.944, 0.062, 1.223, indigo);
        const face = label(s, String(4 - i), "", ivory, indigo, 0.98, true);
        k.front(0, 0.432, 0.337, 0.497, 0.503, 0xffffff, face);
      });
      s.wall(16.668 * d, -12.884 + i * 7.062, 1.274, 1.066);
    }
    for (let i = 0; i < 3; i++) {
      const u = 9.367 * d;
      const z = -24.38 + 16.133 * i;
      k.rod([u, 0.081, z], [u, 0.081, z + 9.46], 0.025, indigo);
      for (let j = 0; j < 25; j++)
        k.rod([u, 0.081, z + 0.378 * j], [u, 0.079, z + 0.378 * j + 0.224], 0.12, j % 2 ? ivory : red, Fx.paint, 7);
    }
    for (const j of [-1, 1])
      for (const q of [-1, 1]) {
        const x = 15.597 * d,
          z = 23.783 * j + 0.434 * q;
        k.post(x, -1.073, z, 0.047, 2.019, steel, Fx.chrome);
        k.rod([x, 0.96, z], [x + d * 0.846, 0.962, z], 0.047, steel, Fx.chrome);
        k.post(x + 0.846 * d, 0.119, z, 0.047, 0.842, steel, Fx.chrome);
        s.post(x, z, 0.062);
      }
  }
  for (const i of [-23.783, 23.783])
    for (const d of [-1, 1])
      for (let j = 0; j < 4; j++) k.box(15.596 * d, 0.244 - 0.231 * j, i, 0.119, 0.063, 0.924, steel, Fx.chrome);
  const z = -35.531;
  k.box(0, 5.631, z, 3.177, 11.211, 1.623, indigo, Fx.concrete);
  for (let i = 0; i < 3; i++) {
    const y = 3.844 + 4.102 * i;
    k.box(0, y, z + 2.653, 4.697 - i * 0.71, 0.47, 8.411, tile);
    k.box(0, y + 0.331, z + 4.247, 1.397, 0.238, 9.371, glass, Ink.slate);
    k.box(0, y + 0.306, z + 8.918, 1.39, 0.214, 0.074, cyan, Ink.neon);
    for (const d of [-1, 1]) {
      for (let j = 0; j < 5; j++) k.post(d * 1.239, y, z + j * 0.873, 0.066, 1.419, metal, Fx.chrome);
      k.box(d * 1.239, y + 1.387, z + 1.737, 0.059, 0.083, 3.477, steel, Fx.chrome);
    }
  }
  s.wall(0, z, 3.14, 1.831);
  s.light(0, 6.53, z + 1.6, 16, 0x6edaff, 8.12);
  s.flush();
}
const steel = 0xbadadd;
function duckBody(k: Kit, tone: number) {
  k.oval(0, 0.2, -0.066, 1.283, 0.886, 1.628, tone, Fx.paint, 28, 17, -0.014, 0, 0, 0.861);
  k.oval(0, 0.412, -0.69, 0.486, 0.522, 0.628, tone, Fx.paint, 13, 10, 0.657);
  k.oval(0, 0.623, -0.876, 0.251, 0.567, 0.25, tone, Fx.paint, 12, 8, -0.233);
  for (const d of [-1, 1]) {
    k.oval(0.54 * d, 0.276, -0.164, 0.337, 0.476, 1.161, tone, Fx.paint, 18, 10, 0.331, 0.107 * d, 0, 0.892);
    for (let j = 0; j < 3; j++)
      k.oval(0.656 * d, 0.131 + j * 0.094, -0.199 - 0.057 * j, 0.118, 0.211, 0.616, tone, Fx.paint, 13, 7, 0.47);
  }
  k.ring(0, 0.134, 0.704, 0.047, 0.011, ink, Fx.chrome, 11);
}
function duckHead(k: Kit, tone: number, shut = false) {
  k.oval(0, 0, 0, 0.989, 1.016, 0.998, tone, Fx.paint, 26, 15, 0, 0, 0, 0.938);
  k.oval(0, -0.16, 0.507, 0.631, 0.132, 0.463, 0xbc3126, Fx.paint, 20, 11, 0.078);
  k.oval(0, -0.098, 0.547, 0.65, 0.068, 0.417, ink, Ink.black, 18, 8, 0.054);
  k.oval(0, -0.045, 0.516, 0.692, 0.162, 0.499, 0xff732b, Fx.paint, 19, 8, 0.104);
  for (const d of [-1, 1]) {
    k.oval(0.131 * d, 0.027, 0.529, 0.043, 0.019, 0.06, ink, 0, 7, 5);
    k.oval(0.348 * d, 0.11, 0.339, 0.149, shut ? 0.032 : 0.183, 0.113, ink, Ink.black, 11, 8, 0, 0.64 * d, 0, 0.956);
    if (!shut) k.oval(0.36 * d, 0.147, 0.388, 0.048, 0.041, 0.021, ivory, Ink.luminous, 7, 4, 0, 0.57 * d);
  }
}
function bathers(s: Stage) {
  const large = s.group(0, 0, -2);
  large.scale.setScalar(5.416);
  s.draw(0, 0, 0, (k) => duckBody(k, 0xffcf34), 0, large);
  const face = s.draw(0, 0.832, 0.317, (k) => duckHead(k, 0xffcf34), 0, large);
  const dark = s.draw(0, 0.832, 0.317, (k) => duckHead(k, 0x30192b, true), 0, large);
  const tail = s.light(1, 3, -1, 16, 0xffb336, 6.711);
  const squeak = s.hum(0, 0, 43, 57, "tube", 0.657);
  const post = s.post(0, 0, 3.184);
  const feet = [];
  for (const d of [-1, 1]) {
    const ankle = s.draw(
      0.349 * d,
      0,
      0,
      (k) => {
        k.post(0, -1.537, 0, 0.097, 1.642, 0xe86e2d, Fx.paint, 11, 0.131);
        k.oval(0, -1.591, 0.236, 0.472, 0.214, 0.883, 0xe86e2d, Fx.paint, 13, 8);
        for (const q of [-1, 1])
          k.oval(0.211 * q, -1.583, 0.557, 0.171, 0.169, 0.539, 0xe86e2d, Fx.paint, 9, 6, 0, q * 0.267);
      },
      0,
      large,
    );
    feet.push(ankle);
  }
  const masts = feet.slice();
  const fillets = [];
  for (let j = 0; j < 9; j++) {
    const scale = 0.661 + 0.229 * sin(j * 3.774);
    const q = s.draw(0, 0, 0, (k) => {
      duckBody(k, j === 7 ? sign : butter);
      k.local(0, 0.848, 0.316, 0, () => duckHead(k, j === 7 ? sign : butter));
    });
    q.scale.setScalar(scale);
    fillets.push(q);
  }
  const brood = fillets.slice();
  let up = 0,
    look = 0,
    away = 0;
  s.each((a) => {
    const time = a.t * 0.249;
    const x = 5.27 * sin(time),
      z = 2.3 + 6.71 * cos(time);
    const h = a.p.y;
    const gaze = atan2(a.p.x - x, a.p.z - z);
    const lifted = a.focus * 1.161;
    up = blend(up, clamp(lifted), 1.133, a.dt);
    const angle = gaze + sin(time * 2.715) * 0.514;
    look += atan2(sin(angle - look), cos(angle - look)) * clamp(a.dt * 1.18);
    const y = 0.03 + 0.139 * sin(5.417 * time) + 7.514 * up;
    large.position.set(x, y, z);
    large.rotation.set(0.041 * sin(a.t * 1.7), look, 0.066 * sin(time * 4.17), "YXZ");
    face.rotation.y = 0.662 * sin(a.t * 0.983);
    face.rotation.x = clamp(atan2(y + 4.96 - h, hypot(a.p.x - x, a.p.z - z)), 0.066, 0.841);
    dark.rotation.copy(face.rotation);
    face.visible = up < 0.763;
    dark.visible = !face.visible;
    for (let i = 0; i < 2; i++) {
      const bone = masts[i];
      bone.scale.y = up * 0.921 + 0.127;
      bone.rotation.x = 0.238 * sin(a.t * 3.871 + i * PI) * up;
    }
    post.x = tail.x = squeak.x = x;
    post.z = tail.z = squeak.z = z;
    post.radius = 3.1 - up * 1.184;
    tail.y = 2.71 + y;
    squeak.key = 57 + 13.711 * up;
    if (abs(look - gaze) < 0.41 && a.age > away && hypot(x - a.p.x, z - a.p.z) < 14) {
      away = a.age + 5.7;
      a.sound("plop", x, z, 0.898, 0.541);
    }
    for (let j = 0; j < brood.length; j++) {
      const mode = a.t * 0.293 + (j * TAU) / 9;
      const f = brood[j];
      f.position.set(x + 5.277 * sin(mode), 0.084 + 0.047 * cos(a.t * 3 + j), z + 5.133 * cos(mode));
      f.rotation.set(0.079 * cos(time * 6 + j), mode + PI / 2 + (up * PI) / 2, 0.163 * cos(a.t * 2.1 + j), "YXZ");
    }
  });
}
function drains(s: Stage) {
  const k = s.k,
    r = dice(148);
  const z = -44.831;
  const wheel = s.draw(0, 3.913, z, (k) => {
    k.rod([0, 0, -0.46], [0, 0, 0.07], 4.548, metal, Ink.shine, 37);
    k.rod([0, 0, 0.08], [0, 0, 0.094], 4.228, ink, Ink.black, 38);
    for (let j = 0; j < 6; j++) k.ring(0, 0, 0.117, 0.862 + j * 0.617, 0.083, trim, Ink.glass, 29);
    for (let i = 0; i < 19; i++) {
      const a = (i * TAU) / 19;
      k.rod(
        [0.754 * sin(a), 0.754 * cos(a), 0.182],
        [4.281 * sin(a + 0.43), 4.281 * cos(a + 0.43), 0.172],
        0.127,
        metal,
        Fx.chrome,
        7,
      );
    }
    k.ring(0, 0, 0.258, 4.411, 0.083, cyan, Ink.neon, 41);
    k.ring(0, 0, 0.231, 0.846, 0.114, lime, Ink.strip, 21);
    k.rod([0, 0, 0.21], [0, 0, 0.226], 0.728, indigo, Ink.noise, 24);
  });
  s.light(0, 3.487, -42.331, 12, cyan, 6.179);
  s.hum(0, -41.3, 39, 46, "motor", 1.472);
  s.each((a) => (wheel.rotation.z = -a.t * 0.484));
  s.door(0, z + 1.06, 3.867, "shoal");
  s.arrival("shoal", -2.448, -38.742, PI);
  const buoys = [];
  for (let i = 0; i < 31; i++) {
    const x = -12.487 + r() * 24.9,
      y = 0.742 + 5.421 * r(),
      v = -41.116 - 1.73 * r();
    buoys.push(pose(x, y, v, 0, r() * 0.324 + 0.178));
  }
  s.copies((k) => k.oval(0, 0, 0, 1, 1, 1, cyan, Fx.glass, 10, 6), buoys);
  for (const z of [12.732, -13.2, 23.78]) spout(s, 18.632, 0.129, z, 5.121);
  spout(s, -17.419, 0.127, -6.1, 10.141);
  const opening = (x: number, z: number, yaw: number, n: string, color: number) => {
    k.local(x, 0, z, yaw, () => {
      k.box(0, 2.374, 0, 4.174, 4.961, 0.311, trim);
      tiles(k, 0, 2.367, 0.169, 3.938, 4.681, white);
      k.front(0, 2.053, 0.213, 2.914, 4.344, color, Ink.portal);
      k.box(0, 4.147, 0.228, 3.014, 0.051, 0.083, color, Ink.neon);
      for (const d of [-1, 1]) k.box(1.491 * d, 2.02, 0.244, 0.06, 4.226, 0.129, color, Ink.neon);
    });
    placard(s, x + 0.347 * sin(yaw), 4.53, z + 0.347 * cos(yaw), 3.656, 0.71, yaw, n, "", color, indigo);
    s.light(x + sin(yaw) * 1.146, 2.54, z + cos(yaw) * 1.146, 9, color, 4.816);
  };
  opening(0, 46.76, PI, "S E A   L E V E L", 0xff634d);
  opening(-29.761, 3.2, PI / 2, "S U N   D E C K", butter);
  opening(29.78, -3.315, -PI / 2, "S P I N", lime);
  s.door(0, 46.76, 2.147, "shore", "pool");
  s.door(-29.761, 3.2, 2.239, "orchard", "pool");
  s.door(29.78, -3.315, 2.279, "laundry", "pool");
  s.arrival("orchard", -25.027, 3.2, PI / 2);
  s.arrival("laundry", 25.019, -3.315, -PI / 2);
  s.hum(-29.761, 3.2, 26, 65, "reed", 1.134);
  s.hum(29.78, -3.315, 26, 44, "motor", 0.794);
  s.hum(0, 46, 28, 57, "swell", 1.06);
}

export function pool(s: Stage) {
  s.air = weather({
    source: [0.178, 0.938, -0.22],
    zenith: indigo,
    horizon: trim,
    ground: 0x0d2130,
    skylight: 0x5ea1b2,
    beam: 0x62dedf,
    fog: 0x438d9d,
    reach: 93,
    sunSize: 0,
    warmth: 0,
    field: 0.56,
    current: 0.492,
    reflection: 0.01,
    grain: 0.638,
    shimmer: 0.918,
    shine: 0.381,
  });
  s.floor = floorAt;
  s.spawn = { x: -3.82, z: 40.997, yaw: 0.029, pitch: 0.061 };
  s.steps = "clack";
  atrium(s);
  boards(s);
  bathers(s);
  drains(s);
  let wading = false;
  s.each((a) => {
    const d = dist(a.p, s.spawn);
    const water = floorAt(a.p.x, a.p.z) < -0.167;
    if (water !== wading) {
      wading = water;
      a.sound("splash", undefined, undefined, 0.553, 0.773);
    }
    s.steps = wading ? "splash" : "clack";
    s.stride = wading ? 0.756 : 1;
    s.air.current = 0.477 + 0.291 * sin(a.t * 0.72) + 0.1 * fade(21, 47, d);
  });
}
