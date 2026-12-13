import * as T from "three";
import { Kit, type V } from "../kit";
import { TAU, dist, clamp } from "../map";
import { Ink, Stage, fade, blend, type Listener } from "./stage";
import { heard } from "./memory";

const { sin, cos, PI, max, min, abs } = Math;
export const ink = 0x11121f,
  coal = 0x161229,
  ivory = 0xfff6dc,
  butter = 0xffd777,
  red = 0xd12c32,
  acid = 0xc1ff54,
  teal = 0x33c3b5;
const hex = (n: number) => "#" + n.toString(16).padStart(6, "0");

export function label(
  s: Stage,
  top: string,
  bottom: string,
  color: number,
  ground: number,
  ratio = 3,
  illuminated = false,
) {
  const key = [top, bottom, color, ground, ratio, illuminated].join(":");
  return s.signs.tile(
    key,
    (c, w, h) => {
      c.fillStyle = hex(ground);
      c.fillRect(0, 0, w, h);
      c.lineWidth = 2;
      c.strokeStyle = hex(color);
      c.strokeRect(4, 8, w - 8, h - 16);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.scale(1, ratio);
      c.fillStyle = hex(color);
      const line = (text: string, weight: string, y: number, size: number) => {
        c.font = weight + " " + size / ratio + "px Arial, sans-serif";
        c.fillText(text, w * 0.5, (h * y) / ratio, w * 0.901);
      };
      if (bottom) {
        line(top, "900", 0.356, 134);
        line(bottom, "bold", 0.732, 57);
      } else line(top, "900", 0.521, 167);
    },
    illuminated ? "billboard" : "photo",
  );
}
export function placard(
  s: Stage,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  yaw: number,
  name: string,
  sub: string,
  col = ivory,
  bg = ink,
  lit = true,
) {
  const tile = label(s, name, sub, col, bg, w / h, lit),
    k = s.k;
  k.local(x, y, z, yaw, () => {
    k.box(0, 0, 0, w + 0.092, h + 0.096, 0.137, bg);
    k.front(0, 0, 0.078, w, h, 0xffffff, tile);
  });
}

export function iris(k: Kit, x: number, y: number, z: number, r: number, col = 0xf7ad2d) {
  k.rod([x, y, z - 0.026 * r], [x, y, z], r, ink, 0, 31, r);
  k.rod([x, y, z], [x, y, z + 0.053 * r], r * 0.916, col, Ink.iris, 30, r * 0.91);
  k.oval(x - 0.283 * r, y + 0.329 * r, z + 0.06 * r, 0.213 * r, 0.206 * r, 0.061 * r, ivory, Ink.luminous, 7, 4);
}

export function watch(
  s: Stage,
  x: number,
  y: number,
  z: number,
  size: number,
  yaw = 0,
  color = 0xff9441,
  parent: T.Object3D = s.scene,
  quiet = false,
) {
  const globe = s.group(x, y, z, yaw, parent);
  globe.scale.setScalar(size);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 0, 0, 1.842, 1.024, 0.779, ink, Ink.black, 28, 16);
      k.oval(0, 0, 0.095, 1.763, 0.914, 0.778, ivory, Ink.luminous, 28, 16);
      for (const d of [-1, 1]) {
        for (let i = 0; i < 14; i++) {
          const q = (PI * (i + 0.5)) / 14;
          const r = 0.532;
          const pt = (a: number, b: number): V => [
            cos(a) * 0.94 * (1 + b * 0.156),
            d * r * sin(a) * (1 + b * 0.252),
            0.094,
          ];
          k.rod(pt(q, 0), pt(q, 0.397 + sin(i) * 0.489), 0.023, ink, 0, 4, 0.011);
        }
      }
    },
    0,
    globe,
  );
  const pupil = s.draw(0, 0, 0, (k) => iris(k, 0, 0, 0.533, 0.434, color), 0, globe);
  const p = new T.Vector3();
  let aimX = 0,
    aimY = 0;
  s.each((a) => {
    const l = a.t + 0.614 * x + 0.14 * z;
    const tick = ((l % 6.53) + 6.53) % 6.53;
    const open = 1 - 0.98 * (1 - fade(0, 0.157, abs(tick - 5.12)));
    globe.scale.y = size * (quiet ? 1 : open);
    p.set(a.p.x, a.p.y, a.p.z);
    globe.worldToLocal(p);
    const y = clamp(p.y / max(0.53, p.z), -0.669, 0.669),
      x1 = clamp(p.x / max(0.53, p.z), -1.54, 1.54);
    aimX = blend(aimX, clamp(x1 * 0.379, -0.392, 0.392), 8.716, a.dt);
    aimY = blend(aimY, y * 0.225, 5.617, a.dt);
    pupil.position.set(aimX, aimY, -0.114 * aimX ** 2);
    pupil.rotation.set(-aimY * 0.951, aimX * 0.246, 0);
    pupil.scale.setScalar(0.818 + 0.087 * sin(l * 3.7) + 0.201 * a.focus);
  });
  return globe;
}

export function pearl(s: Stage, x: number, y: number, z: number, id: number, active?: (a: Listener) => boolean) {
  const shade = [0xff5361, 0xffc43a, 0x84ffb0, 0x46e6ff, 0xbe7dff, 0xff8fbc][id];
  const root = s.group(x, y, z);
  const core = s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 0, 0, 0.847, 0.965, 0.866, 0xffecc4, Ink.luminous, 19, 12);
      k.ring(0, 0, 0, 0.661, 0.019, shade, Ink.neon, 31);
      k.ring(0, 0, 0, 0.775, 0.009, ivory, Ink.shine, 31);
      for (const d of [-1, 1]) {
        k.oval(0.428 * d, 0.031, 0, 0.229, 0.436, 0.47, shade, Ink.neon, 11, 8);
        k.rod([0.43 * d, 0.093, 0], [0.671 * d, 0.327, 0], 0.084, butter, Ink.shine, 7, 0.039);
        k.rod([0.67 * d, 0.327, 0], [0.591 * d, 0.534, 0], 0.033, ink, Ink.shine);
      }
      iris(k, 0, 0, 0.464, 0.291, shade);
      for (let j = 0; j <= id; j++) k.post(0.054 * (2 * j - id), -0.184, 0.401, 0.019, 0.113, ink);
    },
    0,
    root,
  );
  const spool = s.draw(
    0,
    0,
    0,
    (k) => {
      for (let i = 0; i < 30; i++) {
        const a = (i * TAU) / 30;
        const u = (r: number): V => [cos(a) * r, sin(a) * r, 0];
        k.rod(u(0.862), u(0.936 + 0.031 * sin(i * 4.9)), 0.013, shade, Ink.reveal, 5, 0.019);
      }
    },
    0,
    root,
  );
  const aura = s.light(x, y + 0.073, z, 8.33, shade, 3.72);
  const hum = s.hum(x, z, 32, 58 + [0, 7, 3, 12, -2, 5][id], "bell", 1.2);
  const mark = { x, z };
  s.marks.push(mark);
  let tapped = false,
    filled = heard(s.memory, id) ? 1 : 0,
    claim = filled;
  let spark = 0;
  s.note(
    x,
    z,
    3.67,
    "Listen",
    () => {
      tapped = true;
    },
    (a) => !heard(s.memory, id) && (!active || active(a)),
  );
  s.each((a) => {
    const p = a.p,
      d = dist(p, mark);
    const collected = heard(s.memory, id);
    const above = !active || active(a);
    if (d > 5 || !above) tapped = false;
    const near = d < 5.4 && !collected && above;
    if (near && (tapped || a.focus > 0.57 || d < 3.97)) filled = min(1, filled + a.dt * 1.836);
    else if (!collected) filled = max(0, filled - a.dt * 0.56);
    if (filled >= 1 && !collected) {
      a.hear(id);
      spark = 1;
    }
    if (collected) claim = blend(claim, 1, 2.118, a.dt);
    spark = max(0, spark - a.dt * 0.647);
    const wobble = sin(a.t * 1.366 + id);
    root.position.y = y + 0.181 * wobble + claim * 0.114;
    root.rotation.y = Math.atan2(p.x - x, p.z - z);
    core.rotation.z = wobble * 0.119 + spark ** 2 * TAU;
    core.scale.setScalar((1 - 0.763 * claim) * (0.911 + 0.22 * filled + spark * 0.784));
    spool.rotation.z = a.t * 0.718;
    spool.scale.setScalar(core.scale.x * (0.934 + 0.13 * sin(a.t * 3.23)));
    aura.gain = (1 - claim * 0.906) * (3.511 + wobble * 0.418 + filled * 2.9 + spark * 4);
    hum.gain = 1.21 - claim * 1.13;
  });
}
