import type { Matrix4 } from "three";
import type { V } from "../kit";
import { TAU } from "../map";
import { Ink, Stage, pose, fade } from "./stage";
import { ink, butter, ivory } from "./relics";

const { sin, cos, PI, floor } = Math;

function fogged(s: Stage) {
  return s.signs.tile(
    "fogged",
    (c, w, h) => {
      c.fillStyle = "#302543";
      c.fillRect(0, 0, w, h);
      const light = c.createRadialGradient(101, 99, 9, 128, 121, 170);
      light.addColorStop(0, "#fb7451");
      light.addColorStop(0.619, "#841f45");
      light.addColorStop(1, "#161732");
      c.fillStyle = light;
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#28162b";
      c.beginPath();
      c.moveTo(60, 257);
      c.lineTo(73, 189);
      c.lineTo(118, 158);
      c.lineTo(117, 128);
      c.lineTo(139, 130);
      c.lineTo(141, 159);
      c.lineTo(179, 189);
      c.lineTo(196, 257);
      c.fill();
      c.beginPath();
      c.ellipse(128, 105, 39, 61, 0, 0, TAU);
      c.fill();
      for (let i = 0; i < 2; i++) {
        c.fillStyle = "#ffe3b1";
        c.beginPath();
        c.ellipse(i ? 111 : 145, 118, 7, 4, 0, 0, TAU);
        c.fill();
      }
      c.strokeStyle = "#d84243";
      c.strokeRect(6, 6, 244, 244);
    },
    "billboard",
  );
}

function strip(s: Stage, d: number, pictures: number[], blank: number) {
  const n = 36;
  const curve = (u: number, v: number): V => {
    const t = u / n,
      a = 0.194 + 3.19 * t;
    const sway = sin(t * 6.312 + d) * 0.826;
    const bank = 0.583 * cos(t * 11.613 + d) + 0.517 * sin(t * 21.782);
    const r = 41 + 10.378 * t + 9.162 * sin(t * 11.479) * t + 4.083 * v * sin(bank);
    const base = 11.117 + 13.858 * fade(0, 0.34, t) + 11.321 * sin(13.187 * t + 0.18 * d) + t * 4.921;
    return [-d * r * sin(a), base + v * 4.083 * cos(bank) + sway, -r * cos(a)];
  };
  const tape = s.draw(0, 0, 0, (k) => {
    function section(u: number, b: number, v: number, h: number, col: number, fx: number) {
      const a = curve(u, v),
        q = curve(b, v),
        w = curve(u, h),
        r = curve(b, h);
      k.quad(a, q, r, w, col, fx);
      k.quad(q, a, w, r, col, fx);
    }
    for (let i = 0; i < n; i++) {
      const photo = pictures.length && i % 5 !== 1 ? pictures[(i * 7 + (d === 1 ? 0 : 1)) % pictures.length] : blank;
      section(i, i + 0.061, -0.402, 0.402, ink, Ink.lacquer);
      section(i + 0.061, i + 1, -0.402, 0.402, ivory, i % 3 ? photo : photo + Ink.negative - Ink.billboard);
      for (const dir of [-1, 1]) {
        section(i, i + 1, dir * 0.402, dir * 0.516, ink, Ink.lacquer);
        section(i, i + 1, dir * 0.51, dir * 0.523, d > 0 ? 0xff824b : 0x66e6e1, Ink.luminous);
        for (let j = 0; j < 5; j++) {
          const u = i + j * 0.2;
          section(u + 0.044, u + 0.167, dir * 0.433, dir * 0.485, j % 2 ? butter : ivory, Ink.neon);
        }
      }
    }
  });
  s.each((a) => {
    const h = 1.371 * a.motion * sin(a.t * 0.146 + d * 1.017);
    tape.position.y = h + 2.577 * a.focus;
    tape.rotation.z = 0.014 * h - 0.032 * d * a.focus;
  });
}

export function ribbons(s: Stage, pictures: number[]) {
  const blank = fogged(s);
  for (const d of [-1, 1]) strip(s, d, pictures, blank);
  const negative = blank + Ink.negative - Ink.billboard;
  const black: Matrix4[] = [],
    light: Matrix4[] = [];
  for (let i = 0; i < 62; i++) {
    const theta = (TAU * i) / 62;
    const r = 68 + s.rng() * 32;
    const h = 7.136 + s.rng() ** 2 * 16.731;
    const k = s.k;
    const x = -r * sin(theta),
      z = -r * cos(theta);
    k.local(x, 0, z, theta, () => {
      const w = 4.816 + s.rng() * 3.41;
      const col = i % 2 ? 0x291633 : 0x462032;
      k.box(0, h * 0.5, 0, w, h, 6, col);
      k.front(0, h * 0.5, 3.11, w, h, 0x796672, Ink.skyline, 4, floor(h / 1.593));
      k.post(0, h, 0, 0.117, 3.966, ink);
      k.oval(0, h + 3.982, 0, 0.396, 0.377, 0.416, i % 5 ? 0xee3234 : 0x88ffd8, Ink.neon, 6, 5);
    });
    const y = 13.556 + s.rng() * 29.671;
    (i % 3 ? black : light).push(pose(-55 * sin(theta), y, -55 * cos(theta), theta + 0.657, 0.434 + s.rng() * 0.879));
  }
  const swarm = [black, light].map((group, i) =>
    s.copies((k) => {
      k.front(0, 0, 0.03, 3.291, 2.613, ivory, i ? negative : blank);
      k.front(0, -1.641, 0.03, 3.291, 0.644, ivory, Ink.luminous);
      k.local(0, 0, 0, PI, () => k.front(0, 0, 0, 3.291, 2.621, ivory, i ? blank : negative));
    }, group),
  );
  s.each((a) => {
    swarm.forEach((o, i) => {
      o.rotation.y = (0.014 + 0.008 * i) * a.t * a.motion;
      o.position.y = 1.711 * sin(0.317 * a.t + 2.33 * i) * a.motion + 3 * a.focus;
    });
  });
}
