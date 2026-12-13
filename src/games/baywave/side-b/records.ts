import { type Stage, Ink, fade } from "./stage";
import { enamel } from "./boardwalk-signs";
import { type Kit, type V } from "../kit";
import { ink, butter, ivory } from "./relics";
import { TAU, dice } from "../map";

const { sin, cos, abs, floor, PI, hypot } = Math;
const wine = 0x632741,
  timber = 0x9d5142,
  pink = 0xff5e8d,
  gold = 0xc47a37,
  blue = 0x58efe1;
const albums = [
  ["ECHO", "#17579a", "#fee1a1", "#fd5855"],
  ["LAST FERRY", "#173136", "#ebae98", "#83e6c1"],
  ["05:17", "#c52942", "#f6ca64", "#391c2a"],
  ["NOON", "#e2c99a", "#40224d", "#ff6245"],
  ["TWIN", "#221336", "#71ffe5", "#ea5c89"],
  ["ROOFTOPS", "#563686", "#ffaf38", "#401d40"],
  ["BELOW", "#142249", "#8ad7e9", "#525ccb"],
  ["LUNAR FM", "#466368", "#ffe5b3", "#311e3d"],
] as const;
function jackets(s: Stage) {
  return albums.map(([name, base, sky, detail], i) =>
    s.signs.tile(
      "jacket" + i,
      (c, w, h) => {
        c.fillStyle = base;
        c.fillRect(0, 0, w, h);
        const disc = (x: number, y: number, r: number, color: string) => {
          c.fillStyle = color;
          c.beginPath();
          c.arc(x, y, r, 0, TAU);
          c.fill();
        };
        if (i % 2 === 0) {
          c.save();
          c.translate(128, 145);
          for (let j = 0; j < 24; j++) {
            c.rotate(TAU / 24);
            c.fillStyle = j % 2 ? sky : detail;
            c.fillRect(-5, 26, 10, 51 + 21 * sin(i + j * 0.79));
          }
          c.restore();
          disc(128, 145, 61, base);
          disc(128, 145, 53, detail);
          if (i === 4 || i === 6) disc(147, 130, 41, base);
          else {
            disc(128, 145, 38, sky);
            disc(128, 145, 10, base);
          }
        } else {
          const shade = c.createLinearGradient(0, 59, 0, 194);
          shade.addColorStop(0, base);
          shade.addColorStop(1, sky);
          c.fillStyle = shade;
          c.fillRect(10, 59, 236, 188);
          disc(i === 5 ? 172 : 102, 141, 58, sky);
          c.fillStyle = detail;
          if (i === 5 || i === 3) {
            for (let j = 0; j < 17; j++) {
              const y = 136 + cos(i + j * 16.37) * 39;
              c.fillStyle = detail;
              c.fillRect(10 + j * 14, y, 14, 247 - y);
              c.fillStyle = sky;
              for (let m = 0; m < 4; m++) c.fillRect(12 + j * 14, y + 4 + m * 10, 4, 5);
            }
          } else {
            c.fillRect(10, 168, 236, 82);
            c.fillStyle = sky;
            for (let j = 0; j < 16; j++) c.fillRect(52 + 23 * cos(1.262 * j), 171 + 5 * j, 65 - j * 2, 2.7);
            c.fillStyle = base;
            c.beginPath();
            c.moveTo(122, 156);
            c.lineTo(153, 99);
            c.lineTo(155, 156);
            c.fill();
            c.fillRect(119, 159, 55, 7);
          }
        }
        c.fillStyle = sky;
        c.font = "900 34px Arial, sans-serif";
        c.textAlign = "left";
        c.fillText(name, 12, 45, 225);
        c.strokeStyle = sky;
        c.lineWidth = 3;
        c.strokeRect(7, 7, 242, 242);
      },
      "billboard",
    ),
  );
}

function cabinet(k: Kit, art: number[], index: number, r: () => number) {
  k.box(0, 0.524, 0, 1.066, 0.807, 2.213, timber, Ink.bark);
  k.box(0, 0.207, 0, 1.112, 0.159, 2.25, ink, Ink.lacquer);
  k.box(0, 0.917, 0, 1.097, 0.196, 2.241, gold, Ink.shine);
  k.box(0, 1.007, 0, 1.033, 0.083, 2.161, ink);
  for (const d of [-1, 1]) {
    k.box(d * 0.516, 1.023, 0, 0.063, 0.231, 2.207, wine, Ink.bark);
    k.box(0, 1.023, 1.084 * d, 1.071, 0.243, 0.087, wine);
    k.box(0, 0.833, 1.124 * d, 0.884, 0.051, 0.027, pink, Ink.luminous);
  }
  for (let j = 0; j < 2; j++) {
    const y = 1.22,
      lz = 0.929 - j * 0.997;
    const id = (2 * index + j) % art.length;
    for (let n = 0; n < 8; n++) {
      const tint = [ivory, wine, blue, ink, butter, pink][floor(r() * 6)];
      k.box(0, y + r() * 0.137, lz - 0.107 * n, 0.841, 0.542, 0.072, tint, Ink.bark, -0.221 + 0.062 * r());
    }
    k.box(0, 1.399, lz + 0.024, 0.778, 0.776, 0.036, ink);
    k.front(0, 1.4, lz + 0.045, 0.737, 0.737, 0xffffff, art[id]);
  }
}

function horn(k: Kit) {
  const cone = (u: number, v: number): V => {
    const a = TAU * u;
    const t = v * 1.451;
    const r = 0.079 + (0.82 + 0.069 * cos(10 * a)) * v ** 3.492;
    return [r * cos(a), 0.847 * sin(t) - sin(t) * r * sin(a), 0.847 * (1 - cos(t)) + cos(t) * r * sin(a)];
  };
  k.sheet(32, 12, cone, (u) => (cos(u * TAU * 10) > 0.2 ? butter : gold), Ink.shine);
  for (let j = 0; j < 32; j++)
    k.rod(cone(j / 32, 1), cone((j + 1) / 32, 1), 0.032, butter, Ink.luminous, 5, 0.032, false);
  k.oval(0, 0.826, 0.422, 0.571, 0.552, 0.373, wine, Ink.lacquer, 10, 6);
  k.oval(0, 0.831, 0.628, 0.123, 0.126, 0.079, pink, Ink.neon, 7, 4);
}

function decorator(k: Kit, art: number[], side: number) {
  for (let j = 0; j < 3; j++) {
    const y = 1.109 + j * 1.017;
    k.box(0, y - 0.487, 0.188, 10.43, 0.114, 0.377, timber, Ink.bark);
    k.box(0, y - 0.518, 0.379, 10.414, 0.059, 0.036, j === 0 ? pink : butter, Ink.luminous);
    for (let i = 0; i < 10; i++) {
      const x = (i - 4.5) * 1.019;
      const id = (i * 7 + j * 3 + side + art.length) % art.length;
      k.box(x, y, 0.179, 0.901, 0.91, 0.169, ink);
      k.front(x, y, 0.273, 0.884, 0.887, 0xffffff, art[id]);
    }
  }
}
function speaker(k: Kit) {
  k.box(0, 1.257, 0, 1.491, 2.264, 1.192, wine, Ink.bark);
  k.box(0, 1.263, 0.611, 1.307, 2.017, 0.058, ink);
  for (const [y, r] of [
    [0.989, 0.557],
    [1.877, 0.262],
  ]) {
    k.rod([0, y, 0.622], [0, y, 0.714], r, 0xd8b899, Ink.shine, 19);
    k.rod([0, y, 0.703], [0, y, 0.75], r * 0.9, ink, Ink.lacquer, 19, r * 0.76);
    k.rod([0, y, 0.748], [0, y, 0.798], r * 0.329, y > 1 ? blue : pink, Ink.neon, 12);
  }
}
function platter(k: Kit) {
  k.post(0, 0, 0, 1.994, 0.041, 0x5c426d, Ink.record, 64);
  k.post(0, 0.039, 0, 0.868, 0.013, pink, Ink.luminous, 36);
  k.post(0, 0.052, 0, 0.478, 0.009, wine, Ink.lacquer, 32);
  k.post(0, 0.061, 0, 0.124, 0.016, ink, Ink.shine, 16);
  for (const d of [-1, 1])
    for (let i = 0; i < 4; i++) k.flat(0, 0.058, d * (0.753 - i * 0.061), 0.453 - i * 0.07, 0.026, ink);
  k.box(0.869, 0.045, 0.071, 1.423, 0.017, 0.026, blue, Ink.luminous, 0, -0.081);
}

export function records(s: Stage, x: number, z: number, w: number, d: number) {
  const k = s.k,
    half = w * 0.5,
    sidewall = half - 0.131;
  const art = jackets(s),
    r = dice(6901),
    badge = enamel(s, 8, true).tile;
  k.box(0, 0.097, 0, w, 0.129, d, 0xb37556, Ink.bark);
  k.box(0, 3.739, 0, w, 0.223, d, 0x4e384b, Ink.ceiling);
  for (const side of [-1, 1]) {
    const sign = (side * PI) / 2;
    k.box(side * sidewall, 1.893, 0, 0.262, 3.786, d, wine, Ink.bricks);
    k.box(0, 3.719, side * (d * 0.5 - 0.317), w, 0.546, 0.726, ink, Ink.lacquer);
    k.box(0, 3.348, side * (d * 0.5 - 0.009), w, 0.133, 0.317, pink, Ink.neon);
    k.local(side * (half - 0.277), 0, 0, -sign, () => decorator(k, art, side));
    s.wall(x, z - side * (half - 0.34), d, 0.706);
    for (const end of [-1, 1]) {
      k.local(0, 0, 0, end === 1 ? 0 : PI, () => {
        const span = half - 1.736;
        const cx = (half - span * 0.5) * side;
        k.box(cx, 1.817, d * 0.5 - 0.119, span, 3.418, 0.239, wine, Ink.bricks);
        k.box(cx, 1.749, d * 0.5 + 0.091, span - 0.264, 2.76, 0.219, ink);
        k.front(cx, 1.748, d * 0.5 + 0.212, span - 0.416, 2.54, 0xffbe8a, Ink.stalls, 1, 1, 4, 11);
        k.front(cx, 1.937, d * 0.5 + 0.231, 1.431, 1.437, 0xffffff, badge);
        k.box(1.737 * side, 1.682, d * 0.5 + 0.184, 0.134, 3.352, 0.138, blue, Ink.neon);
      });
      s.wall(x + end * (d * 0.5 - 0.109), z + side * (half + 1.736) * 0.5, 0.41, half - 1.736);
      const at = 2.673 * side;
      k.local(at, 0, 4.793 * end, end > 0 ? PI : 0, () => speaker(k));
      s.wall(x + 4.793 * end, z - at, 1.262, 1.51);
      k.local(at, 0, 1.476 * end, end > 0 ? 0 : PI, () => cabinet(k, art, side + end * 2 + 3, r));
      s.wall(x + 1.476 * end, z - at, 2.291, 1.129);
    }
    k.box(side * 3.624, 3.581, 0, 0.341, 0.126, 10.577, side > 0 ? pink : blue, Ink.neon);
    k.local(side * 2.677, 1.716, 0, -sign, () => horn(k));
    k.post(side * 2.677, 0.161, 0, 0.214, 1.571, gold, Ink.shine, 8, 0.082);
    s.post(x, z - side * 2.677, 0.237);
    s.light(x, 2.617, z - side * 2.967, 6.267, side > 0 ? pink : blue, 3.09);
  }
  const floorRecord = s.draw(x, 0.166, z, platter);
  const ceiling = s.draw(x, 3.614, z, platter);
  ceiling.rotation.x = PI;
  const light = s.light(x, 3.39, z, 6.878, 0xffb867, 2.136);
  const pulse = s.hum(x, z, 12.88, 41, "pulse", 0.467);
  const scratch = s.hum(x, z, 10.372, 54, "hiss", 0.53);
  const before = s.floor;
  s.floor = (px, pz, y) => {
    const dx = abs(px - x),
      dz = abs(pz - z);
    if (dx <= d * 0.5 && dz <= half) return dx * dx + dz * dz <= 4 ? 0.221 : 0.162;
    return before(px, pz, y);
  };
  let beat = -1,
    phase = 0;
  const notes = [5, 9, 12, 16, 9, 17, 12, 9, 4, 7, 11, 16, 12, 9, 7, 0];
  s.each(({ p, t, focus, dt, motion, sound }) => {
    const near = fade(12.8, 3.21, hypot(p.x - x, p.z - z));
    if (near === 0) return;
    const rate = 1 - focus * 0.37;
    phase += dt * rate;
    const i = floor(phase * 2.248);
    floorRecord.rotation.y = -phase * 3.49 * motion;
    ceiling.rotation.y = phase * 1.743 * motion;
    pulse.key = 41 + 12 * Math.log2(rate);
    scratch.key = 52 - 7 * focus + sin(phase * 3.49) * 2;
    light.gain = 1.72 + 0.577 * cos(phase * 2.248 * TAU) + 0.24 * sin(t);
    if (i !== beat) {
      beat = i;
      const pitch = 2 ** ((notes[i % notes.length] - 8) / 12);
      sound(i % 4 ? "tone" : "box", x, z + 2.677 * (i % 2 ? 1 : -1), pitch * rate, near * (i % 4 ? 0.362 : 0.482));
    }
  });
}
