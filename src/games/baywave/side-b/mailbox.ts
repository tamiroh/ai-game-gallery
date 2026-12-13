import type { Object3D } from "three";
import type { Kit } from "../kit";
import { airletter, pillar, plume, flap } from "./pillar";
import { dist, wrap } from "../map";
import { Ink, Stage, fade } from "./stage";
import type { Reel } from "./memory";
import { enamel, pearlWhite, insignia, mail, stamp, hex } from "./postage";
import { ink, ivory, label } from "./relics";

const { PI, sin, cos, min } = Math;

export function seal(s: Stage, id: number, lit = true) {
  return s.signs.tile("stamp" + id, (c) => stamp(c, id), lit ? "billboard" : "cutout");
}
export function badge(s: Stage, id = -1, col = pearlWhite, bg = enamel) {
  return s.signs.tile(
    "postal-" + [id, col, bg].join("-"),
    (c, w, h) => {
      c.fillStyle = hex(bg);
      c.beginPath();
      c.arc(128, 128, 125, 0, 2 * PI);
      c.fill();
      c.lineWidth = 5;
      c.strokeStyle = hex(col);
      c.beginPath();
      c.arc(128, 128, 116, 0, 2 * PI);
      c.stroke();
      insignia(c, id, w / 2, id < 0 ? 146 : h / 2, id < 0 ? 220 : 203, hex(col), hex(bg));
    },
    "billboard",
  );
}

export function envelope(k: Kit) {
  airletter(k, Ink);
}

export function letter(s: Stage, x: number, y: number, z: number, size: number, parent: Object3D = s.scene) {
  const root = s.group(x, y, z, 0, parent);
  root.scale.setScalar(size);
  s.draw(0, 0, 0, (k) => envelope(k), 0, root);
  for (const d of [-1, 1]) {
    const wing = s.draw(0.419 * d, 0.053, 0, (k) => plume(k, d, Ink.luminous), 0, root);
    s.each((a) => flap(wing.rotation, d, a.t, x));
  }
  return root;
}

export function mailbox(
  s: Stage,
  x: number,
  z: number,
  yaw: number,
  to: Reel = "post",
  id = -1,
  y = 0,
  active?: () => boolean,
) {
  const k = s.k,
    tint = id < 0 ? 0x79f1ff : mail[id].color;
  const logo = badge(s, id, id < 0 ? ivory : tint, id < 0 ? enamel : ink);
  const panel = label(s, id >= 0 ? mail[id].title.toUpperCase() : "NIGHT POST", "", ink, pearlWhite, 3.7, true);
  k.local(x, y, z, yaw, () => pillar(k, Ink, tint, logo, panel));
  s.post(x, z, 0.413);
  const bird = letter(s, x, y + 2.38, z, 0.714);
  const pore = s.light(x + 0.908 * sin(yaw), y + 1.953, z + 0.908 * cos(yaw), 6.71, tint, 1.9, 0.036);
  const hint = s.hum(x, z, 8, 64, "bell", 0.711);
  const text = id < 0 ? "Night Post" : mail[id].title + " mail";
  let near = false;
  s.each((a) => {
    const d = dist({ x, z }, a.p);
    const open = !active || active();
    bird.visible = open;
    if (!open) {
      pore.gain = hint.gain = 0;
      return;
    }
    const f = fade(6.6, 1.9, d);
    const t = a.t * 2.218 + sin(x * 1.92);
    bird.position.set(x + 0.083 * sin(t * 0.52), y + 2.438 + 0.127 * sin(t) + 0.098 * f, z + 0.074 * cos(t * 0.58));
    bird.rotation.y += wrap(Math.atan2(a.p.x - x, a.p.z - z) - bird.rotation.y) * min(1, a.dt * 5.4);
    bird.rotation.z = sin(0.74 * t) * 0.127;
    pore.gain = 1.862 + f + sin(t) * 0.169;
    hint.gain = 0.511 + f * 0.613;
    if (!near && d < 4.517) {
      near = true;
      a.sound("paper", x, z, 1.16, 0.988);
      a.sound("box", x, z, 0.842, 0.57);
    }
    if (d > 8.61) near = false;
  });
  s.door(x, z, 1.042, to, undefined, () => !s.seated && !s.flying && (!active || active()));
  s.note(
    x,
    z,
    3.27,
    text,
    (a) => {
      a.sound("paper", x, z, 0.693, 1.19);
      a.cut(to);
    },
    () => !s.seated && !s.flying && (!active || active()),
  );
}

export function postmark(s: Stage, id: number, x: number, y: number, z: number, yaw = 0) {
  const print = seal(s, id);
  const card = s.draw(
    x,
    y,
    z,
    (k) => {
      k.front(0, 0, 0.014, 0.616, 0.616, 0xffffff, print);
      k.local(0, 0, 0, PI, () => k.front(0, 0, 0.014, 0.616, 0.616, 0xffffff, print));
    },
    yaw,
  );
  s.each((a) => {
    card.visible = s.memory.postmarks.includes(id);
    if (!card.visible) return;
    card.rotation.y = yaw + 0.627 * sin(a.t * 1.34);
    card.position.y = y + 0.076 * sin(a.t * 2.9);
    card.rotation.z = -0.107 + 0.083 * cos(a.t * 1.45);
  });
  return card;
}
