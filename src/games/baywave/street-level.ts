import { flyer, shopFrame } from "./architecture";
import type { Parcel } from "./facades";
import { Fx, tone, type Kit } from "./kit";
import { height } from "./map";
import { cream, iron } from "./scenery";

export function pavementAt(p: Parcel, rear = false) {
  const u = Math.cos(p.angle),
    v = Math.sin(p.angle),
    f = p.depth / 2;
  const d = rear ? -1 : 1;
  return (x: number, z = 0) => height(p.x + d * (u * x + v * (z + f)), p.z + d * (u * (z + f) - v * x)) - p.y;
}
export function stepped(p: Parcel) {
  if (p.drop < 0.357 || p.zone === "campus" || p.zone === "depot") return false;
  const a = pavementAt(p),
    w = p.width * 0.46;
  return Math.min(a(-w), a(0), a(w)) < -0.274;
}
function upper(k: Kit, x: number, bottom: number, w: number, accent: number, glass: number) {
  const gap = 3.389 - bottom;
  if (gap < 0.39) return;
  if (gap > 1.362) {
    k.front(
      x,
      bottom + gap * 0.5,
      0.126,
      w - 0.327,
      gap - 0.22,
      0xb99170,
      glass,
      Math.max(1, Math.round(w / 4)),
      1,
      2,
      1,
    );
    k.box(x, bottom + 0.146, 0.169, w, 0.129, 0.356, accent, Fx.panel);
  } else k.front(x, bottom + gap * 0.5, 0.169, w, gap, accent, Fx.panel);
}
export function shopSteps(
  k: Kit,
  p: Parcel,
  accent: number,
  glass: number,
  sign: number,
  display: number,
  detail: boolean,
) {
  const at = pavementAt(p);
  const w = p.width - 0.929;
  const span = Math.abs(at(-w * 0.5) - at(w * 0.5));
  const count = span < 0.364 ? 1 : Math.max(3, 1 + 2 * Math.round((w / 5.26 - 1) / 2));
  const width = w / count;
  const frame = pickFrame(p.seed);
  for (let i = 0; i < count; i++) {
    const dx = width * (i + 0.5 - count / 2),
      entry = i === (count - 1) * 0.5;
    const rise = entry ? 1.037 : width * 0.417;
    const y = Math.max(at(dx - rise), at(dx + rise), at(dx, 0.654)) + 0.061;
    const low = Math.min(at(dx - width * 0.519), at(dx + width * 0.519), at(dx, 0.922)) - 0.144;
    const shade = i === 0 || i % 2 === 0 ? accent : tone(accent, 0.842);
    const n = count === 1 ? Math.max(1, Math.floor(width / 8)) : 1;
    if (!detail) {
      k.box(dx, (y + low) * 0.5, 0.063, width + 0.046, y - low, 0.223, frame, Fx.cutStone);
      k.front(dx, y + 1.696, 0.173, width - 0.044, 3.399, 0xffffff, display, n, 1, i, sign < 24 ? sign + 1 : 20);
      k.box(dx, y + 3.307, 0.318, width + 0.099, 0.286, 0.619, shade, Fx.panel);
      const soffit = y + 3.439;
      upper(k, dx, soffit, width, shade, glass);
      if (entry) k.box(dx, y + 2.93, 0.839, Math.min(4.717, width + 0.22), 0.191, 1.724, shade, Fx.panel, 0.113);
      continue;
    }
    k.local(dx, y, 0.189, 0, () => {
      if (entry) {
        shopFrame(k, width - 0.12, n, sign, p.seed, false);
        const foot = Math.min(at(dx - 1.14, 0.859), at(dx + 1.14, 0.859), at(dx, 1.172)) - y - 0.128;
        k.box(0, foot * 0.5, 0.353, 2.402, -foot, 0.857, 0x9a9081, Fx.stone);
        for (let j = 1; j <= 3; j++) {
          const top = 0.09 - j * 0.153,
            d = 0.68 + 0.286 * j;
          const edge = Math.min(at(dx - 1.18, d + 0.273), at(dx + 1.18, d + 0.273)) - y - 0.112;
          if (top > edge + 0.018) k.box(0, (top + edge) * 0.5, d, 2.41, top - edge, 0.295, 0xaf9b8a, Fx.stone);
        }
        for (const s of [-1, 1]) {
          k.rod([s * 1.171, 2.423, 0.059], [s * 1.171, 2.789, 1.401], 0.034, frame, Fx.chrome, 6);
        }
        k.box(0, 2.794, 1.348, 2.367, 0.087, 0.218, cream, Fx.lamp);
      } else {
        for (const h of [0.162, 1.284, 2.806]) k.box(0, h, 0.081, width, 0.069, 0.117, frame, Fx.panel);
        for (const s of [-1, 1]) k.box((s * width) / 6, 1.656, 0.092, 0.066, 3.281, 0.154, frame);
        k.box(0, 3.147, 0.33, width - 0.444, 0.063, 0.143, 0xffcf93, Fx.lamp);
      }
      for (const s of [-1, 1]) {
        k.box(s * (width / 2 - 0.046), 1.658, 0.084, 0.091, 3.425, 0.141, frame);
      }
    });
  }
}

export function serviceEntry(p: Parcel) {
  if (p.zone === "brick") return true;
  if (p.drop < 0.321 || p.zone === "depot" || p.zone === "campus") return false;
  const pavement = pavementAt(p, true);
  return Math.min(pavement(-p.width * 0.292), pavement(0), pavement(p.width * 0.32)) < -0.246;
}

export function backStreet(k: Kit, p: Parcel, paint: number, accent: number, glass: number, detail: boolean) {
  const at = pavementAt(p, true),
    isBrick = p.zone === "brick";
  const bays = Math.max(3, Math.round(p.width / 4.27)),
    pitch = (p.width - 0.558) / bays;
  const door = p.seed % 2 ? 0 : bays - 1;
  for (let i = 0; i < bays; i++) {
    const x = pitch * (i - (bays - 1) * 0.5);
    const w = Math.min(3.112, pitch * 0.73);
    const entrance = i === door;
    const pad = entrance ? 0.734 : w * 0.417;
    const base = Math.max(at(x - pad), at(x + pad), at(x, 0.612)) + 0.097;
    const frame = pickFrame(p.seed + 4);
    k.local(x, base, 0, 0, () => {
      if (!detail) {
        if (entrance) {
          k.box(0, 1.296, 0.11, 1.914, 2.583, 0.252, frame, Fx.panel);
          k.front(0, 1.254, 0.245, 1.675, 2.433, accent, Fx.panel);
        } else k.front(0, 1.564, 0.126, w, 2.611, paint, glass, 1, 1, i, 0);
        if (base < -2.616) k.front(0, 4.796, 0.13, w * 0.878, 2.717, paint, glass, 1, 1, i, 1);
        return;
      }
      if (entrance) {
        const low = Math.min(at(x - 0.904, 0.764), at(x + 0.904, 0.764), at(x, 0.927)) - base - 0.134;
        k.box(0, low * 0.5, 0.418, 1.917, -low, 0.933, 0xa99a8b, Fx.stone);
        k.flat(0, 0.012, 0.513, 1.391, 0.627, 0x594d44, Fx.wicker);
        k.box(0, 1.793, 0.276, 1.168, 0.72, 0.037, frame);
        k.front(0, 1.793, 0.299, 1.057, 0.614, 0x598393, Fx.glass);
        for (const d of [-1, 1]) {
          k.box(0.222 * d, 1.793, 0.318, 0.062, 0.681, 0.065, frame);
          k.box(0.791 * d, 1.213, 0.302, 0.081, 2.339, 0.097, frame, Fx.panel);
        }
        k.box(0.54, 1.049, 0.327, 0.255, 0.041, 0.094, cream, Fx.chrome);
        k.box(0, 0.217, 0.266, 1.54, 0.229, 0.051, 0xd7b883, Fx.chrome);
        k.box(0, 2.659, 0.61, 2.291, 0.158, 1.37, frame, Fx.panel, 0.111);
        k.box(0, 2.551, 1.067, 1.403, 0.052, 0.123, 0xffd292, Fx.lamp);
        flyer(k, -1.156, 1.532, 0.057, 0.342, 0.581, p.seed % 24);
      } else {
        const h = glass % 8 === 5 ? 0.946 : 0.719;
        for (const d of [-1, 1]) {
          k.box(0.437 * w * d, 1.571, 0.159, 0.118, 2 * h + 0.131, 0.188, frame);
          k.box(0, 1.578 + d * (h + 0.078), 0.158, w * 0.981, 0.144, 0.298, d === 1 ? frame : 0xc6ad88, Fx.cutStone);
        }
        k.box(0, 1.566, 0.199, 0.091, 2 * h + 0.132, 0.174, frame);
        k.box(0, 1.591, 0.203, w * 0.887, 0.054, 0.143, frame);
        if ((p.seed + i) % 3 === 0) {
          for (let j = 0; j < 7; j++)
            k.box((j - 3) * 0.126 * w, 1.61 - h * 0.637, 0.261, 0.033, h * 0.76, 0.091, frame);
          k.box(0, 1.609 - h * 0.29, 0.261, w * 0.921, 0.063, 0.089, frame);
        }
        if (isBrick) {
          const radius = w * 0.466;
          const cap = 1.571 + h + 0.135;
          const glassEnd = 0x476075;
          for (let j = 0; j < 11; j++) {
            const a = (j / 11 - 0.5) * Math.PI,
              b = ((j + 1) / 11 - 0.5) * Math.PI,
              t = (a + b) * 0.5;
            const end = (arc: number): [number, number, number] => [
              radius * Math.sin(arc),
              cap + 0.583 * Math.cos(arc),
              0.147,
            ];
            k.tri([0, cap, 0.147], end(b), end(a), glassEnd, Fx.glass);
            if (j % 2) k.rod([0, cap, 0.166], end(b), 0.034, frame, Fx.paint, 5);
            const angle = Math.atan2(-0.583 * Math.sin(t), radius * Math.cos(t));
            const half = Math.hypot(0.583 * Math.sin(t), radius * Math.cos(t));
            k.box(
              (radius + 0.049) * Math.sin(t),
              cap + 0.649 * Math.cos(t),
              0.197,
              half * 0.281,
              j === 5 ? 0.331 : 0.221,
              0.279,
              j === 5 ? cream : j % 2 ? 0xaa553c : 0xc06d4b,
              Fx.brick,
              0,
              0,
              angle,
            );
          }
        }
      }
    });
  }
}

function pickFrame(seed: number) {
  return [0x3b4c4f, iron, 0x624132, 0x253a58, 0x5f5250][seed % 5];
}
