import { eastWorks } from "./east-works";
import { makers } from "./makers";
import { Grounds } from "./grounds";
import { Fx, type Kit, tone, type V } from "./kit";
import { type Lot } from "./map";
import { cream, type Scenery } from "./scenery";
import { badge } from "./signs";
import { doorHalf, type Workshop } from "./workshops";
const { PI, cos, sin } = Math;
const dark = 0x303543,
  amber = 0xffcf87,
  white = 0xc4e7f0;
type Theme = { mark: number; paint: number; wall: number; beam: number; bulb: number; brand?: boolean };
export const themes: Record<Workshop, Theme> = {
  cycle: { mark: 12, paint: 0xbd7d5e, wall: 0x90443a, beam: 0x165e54, bulb: amber },
  sound: { mark: 16, paint: 0x606077, wall: 0x514b68, beam: 0x173849, bulb: 0x63fff4 },
  paper: { mark: 13, paint: 0xf6dca2, wall: 0xcd8454, beam: 0x962937, bulb: 0xffce75 },
  frame: { mark: 22, paint: 0xffe7bc, wall: 0xe6d6bd, beam: 0x166359, bulb: white },
  flora: { mark: 17, paint: 0xffe2b4, wall: 0xc38466, beam: 0x29634a, bulb: 0xffeca0 },
  coffee: { mark: 2, paint: 0xf1c08f, wall: 0xa65540, beam: 0x184b45, bulb: 0xffb260 },
  motor: { mark: 12, paint: 0xaecada, wall: 0x49788a, beam: 0x2f3b4c, bulb: white, brand: true },
  kite: { mark: 0, paint: 0xd7e3d3, wall: 0x87baba, beam: 0x126da2, bulb: 0x7eeaf2 },
  band: { mark: 15, paint: 0xc98c82, wall: 0x794541, beam: 0x422957, bulb: 0xff548a },
  arcade: { mark: 19, paint: 0x676584, wall: 0x4b3e65, beam: 0x202e52, bulb: 0x5fdcff },
  boat: { mark: 33, paint: 0x97ccd7, wall: 0x5b7e98, beam: 0x1a435d, bulb: 0xffba51, brand: true },
};
function entrance(k: Kit, w: number, theme: Theme, main: boolean, close: boolean) {
  const { paint, wall, beam, bulb, mark, brand } = theme;
  const half = w * 0.5;
  const wing = half - doorHalf;
  const deep = main ? 1.338 : 0.838;
  if (!close) {
    for (const d of [-1, 1]) {
      const x = (doorHalf + wing * 0.5) * d;
      k.box(x, 2.349, -0.19, wing, 4.777, 0.383, wall, Fx.brick);
      k.box(x, 0.421, -0.171, wing, 0.792, 0.537, tone(wall, 0.64), Fx.cutStone);
      k.box(x, 3.024, 0.017, wing * 0.715, 2.583, 0.148, beam, Fx.panel);
      k.front(x, 3.059, 0.108, wing * 0.697, 2.426, 0x709dba, Fx.glass);
      k.box(x, 1.749, 0.159, wing * 0.754, 0.154, 0.347, paint, Fx.concrete);
      k.box(d * (doorHalf + 0.178), 2.368, -0.189, 0.376, 4.784, 0.771, beam, Fx.panel);
      k.box(d * (half - 0.323), 3.93, -0.166, 0.517, 7.914, 0.716, beam, Fx.panel);
    }
    k.box(0, 6.291, -0.19, w, 3.178, 0.388, paint, Fx.siding);
    k.box(0, 4.764, -0.218, w + 0.151, 0.246, 0.764, beam, Fx.panel);
    k.box(0, 7.74, -0.022, w, 0.279, 0.532, beam, Fx.panel);
    k.box(0, 4.819, deep * 0.5, 8.31, 0.184, deep + 0.22, beam, Fx.panel, 0.11);
    k.box(0, 4.622, deep, 8.161, 0.078, 0.165, bulb, Fx.lamp);
    const board = main ? 7.241 : 5.338;
    k.box(0, 6.138, 0.097, board + 0.223, 2.138, 0.217, beam);
    if (brand) k.front(0, 6.133, 0.232, board, 1.976, 0xffffff, Fx.sign + mark);
    else badge(k, 0, 6.133, 0.232, board, 1.976, mark);
    return;
  }
  for (const d of [-1, 1]) {
    const x = (doorHalf + wing * 0.5) * d;
    for (let i = -2; i <= 2; i++) k.box(x + wing * 0.128 * i, 3.082, 0.133, 0.074, 2.423, 0.096, dark);
    k.box(x, 3.398, 0.147, wing * 0.708, 0.091, 0.094, beam);
    k.box(x, 4.338, 0.149, wing * 0.751, 0.182, 0.356, paint, Fx.concrete);
    k.box(d * (doorHalf + 0.161), 0.636, -0.167, 0.422, 1.334, 0.832, 0xf9af31);
    for (let j = 0; j < 3; j++) k.box(d * (doorHalf + 0.161), 0.229 + j * 0.402, -0.167, 0.438, 0.169, 0.842, dark);
    k.rod([d * 3.854, 3.719, 0.073], [d * 3.854, 4.626, deep - 0.033], 0.059, beam, Fx.paint, 6);
    k.box(d * (doorHalf + 0.167), 3.036, 0.253, 0.158, 1.428, 0.152, bulb, Fx.lamp);
    for (let i = 0; i < 4; i++) k.box(d * (doorHalf + 0.177), 3.974 + i * 0.183, 0.172, 0.424, 0.066, 0.138, paint);
    const a = (half + 4.211) * 0.5;
    k.box(a * d, 6.259, 0.064, wing * 0.721, 1.631, 0.138, beam, Fx.panel);
    k.front(a * d, 6.253, 0.153, wing * 0.694, 1.352, 0x81c2d4, Fx.glass);
    for (let j = -2; j <= 2; j++) k.box(a * d + j * 0.119 * wing, 6.252, 0.178, 0.07, 1.491, 0.116, beam);
  }
}
function spanRoof(k: Kit, w: number, d: number, t: Theme, arched: boolean, close: boolean) {
  const n = arched ? 12 : 6;
  const half = w * 0.5,
    front = d * 0.5;
  const y = 7.839;
  const point = (i: number, z: number): V => {
    const a = i / n;
    const x = w * (a - 0.5);
    return [x, y + (arched ? 3.526 * sin(PI * a) : 3.381 * (1 - Math.abs(a * 2 - 1))), z];
  };
  if (!close)
    for (let j = 0; j < n; j++) {
      const skylight = j === (arched ? 4 : 1) || j === (arched ? 7 : 4);
      const a = point(j, front + 0.261),
        b = point(j + 1, front + 0.261);
      const c = point(j + 1, -front - 0.261),
        e = point(j, -front - 0.261);
      const paint = skylight ? 0xa1dedf : t.beam;
      k.quad(a, b, c, e, paint, skylight ? Fx.glass : Fx.roof);
      k.quad(e, c, b, a, skylight ? 0xa6cfdc : t.paint, skylight ? Fx.glass : Fx.panel);
      for (const s of [-1, 1]) {
        const a = point(j, s * front),
          b = point(j + 1, s * front);
        const c: V = [b[0], y - 0.021, b[2]],
          e: V = [a[0], y - 0.021, a[2]];
        k.quad(e, c, b, a, t.wall, Fx.brick);
        k.quad(a, b, c, e, t.paint, Fx.brick);
        k.rod(a, b, 0.166, t.beam, Fx.panel, 6, 0.166, false);
      }
    }
  if (close) {
    const zSteps = 6;
    for (let i = 0; i <= zSteps; i++) {
      const z = d * (i / zSteps - 0.5);
      for (let j = 0; j < n; j++) {
        const a = point(j, z),
          b = point(j + 1, z);
        k.rod(a, b, 0.103, t.beam, Fx.paint, 6, 0.103, false);
        if (j === 0) continue;
        const v: V = [a[0], 7.503, z];
        k.rod(a, v, 0.066, t.beam, Fx.paint, 5, 0.066, false);
        if (j !== n - 1) k.rod(v, b, 0.057, t.beam, Fx.paint, 5, 0.057, false);
      }
      k.box(0, 7.38, z, w, 0.212, 0.214, t.beam, Fx.panel);
      if (i < 1 || i === zSteps) continue;
      if (Math.abs(z) >= doorHalf)
        for (const dir of [-1, 1]) {
          const x = (half - 0.518) * dir;
          k.box(x, 3.822, z, 0.311, 7.699, 0.351, t.beam, Fx.panel);
          k.rod([x, 5.43, z], [dir * (half - 2.262), 7.393, z], 0.091, t.beam, Fx.paint, 6);
        }
      if (i % 2 === 0) continue;
      for (const x of [-6, 0, 6]) {
        if (x === 0 && i === 3) continue;
        k.post(x, 6.041, z, 0.04, 1.352, dark, Fx.paint, 6);
        k.post(x, 5.917, z, 0.59, 0.358, t.beam, Fx.paint, 10, 0.173);
        k.post(x, 5.86, z, 0.498, 0.116, t.bulb, Fx.lamp, 10);
      }
    }
    for (const d of [-1, 1]) {
      k.box(0, y + 1.138, d * (front + 0.022), 3.25, 1.653, 0.127, t.beam, Fx.panel);
      k.local(0, y + 1.139, d * (front + 0.094), d === 1 ? 0 : PI, () => {
        k.front(0, 0, 0, 3.077, 1.477, 0x9ecfd9, Fx.glass);
        for (let i = -2; i <= 2; i++) k.box(i * 0.512, 0, 0.021, 0.074, 1.554, 0.07, dark);
        k.box(0, 0, 0.053, 3.075, 0.07, 0.053, t.paint);
      });
    }
  }
}

function shell(k: Kit, l: Lot, t: Theme, close: boolean) {
  const { w, d } = l;
  for (let j = 0; j < 4; j++) {
    const a = j * PI * 0.5,
      q = (j % 2 ? w : d) * 0.5;
    k.local(sin(a) * q, 0, cos(a) * q, a, () => entrance(k, j % 2 ? d : w, t, j % 2 === 0, close));
  }
  spanRoof(k, w, d, t, l.seed % 2 === 0, close);
  if (!close) {
    k.flat(0, 0.017, 0, w, d, 0xa69e9a, Fx.concrete);
    k.flat(0, 0.026, 0, w, 5.322, tone(t.paint, 0.831), Fx.tile);
    k.flat(0, 0.033, 0, 5.322, d, tone(t.paint, 0.831), Fx.tile);
    for (const x of [-1, 1])
      for (const z of [-1, 1]) {
        k.flat(x * 2.743, 0.046, z * 6.772, 0.102, 7.936, t.beam, Fx.panel);
        k.flat(x * 7.379, 0.046, z * 2.743, 9.234, 0.102, t.beam, Fx.panel);
      }
  } else
    for (const u of [-1, 1])
      for (const v of [-1, 1]) {
        k.box(u * 11.564, 3.953, v * 8.156, 0.359, 7.871, 0.396, t.beam, Fx.panel);
        k.box(u * 7.56, 3.938, v * 10.29, 0.416, 7.915, 0.37, t.beam, Fx.panel);
        const a = u < 0 ? PI * 0.5 : -PI * 0.5;
        k.local(u * 11.487, 2.977, v * 6.739, a, () => {
          k.box(0, 0, -0.042, 4.351, 3.256, 0.211, t.beam);
          k.front(0, 0, 0.077, 4.197, 3.101, t.wall, Fx.siding);
          if (t.brand) k.front(0, 0, 0.106, 3.986, 2.083, 0xffffff, Fx.sign + t.mark);
          else badge(k, 0, 0, 0.106, 3.986, 2.083, t.mark);
          for (const d of [-1, 1]) k.box(0, d * 1.118, 0.115, 4.119, 0.071, 0.114, t.bulb, Fx.lamp);
        });
        k.local(u * 7.511, 3.472, v * 10.054, v === 1 ? PI : 0, () => {
          k.box(0, 0, -0.023, 6.872, 3.479, 0.231, t.beam);
          if (l.workshop === "sound" || l.workshop === "band") k.front(0, 0, 0.104, 6.641, 3.32, dark, Fx.spectrum);
          else if (l.workshop === "arcade") k.front(0, 0, 0.104, 6.641, 3.32, 0xffffff, Fx.marquee);
          else if (l.workshop === "paper" || l.workshop === "flora" || l.workshop === "coffee") {
            k.front(0, 0, 0.104, 6.641, 3.32, 0xffffff, Fx.shop + (t.mark % 8), 2, 1, 0, t.mark + 1);
          } else {
            k.front(0, 0, 0.104, 6.641, 3.32, 0x7ba0b7, Fx.glass);
            for (let i = -2; i <= 2; i++) k.box(i * 1.105, 0, 0.157, 0.097, 3.411, 0.092, t.beam);
            for (const y of [-1.38, 0.601]) k.box(0, y, 0.197, 6.641, 0.139, 0.079, t.beam);
            k.box(0, -1.63, 0.294, 6.775, 0.23, 0.732, t.paint, Fx.cutStone);
          }
          k.box(0, 1.718, 0.328, 6.944, 0.14, 0.781, t.beam);
          k.box(0, 1.642, 0.529, 6.436, 0.084, 0.128, t.bulb, Fx.lamp);
        });
      }
}
export function workshop(s: Scenery, l: Lot, id: Workshop) {
  const t = themes[id],
    g = new Grounds(s, l.x, l.z);
  g.draw((k) => shell(k, l, t, false));
  makers(g, id, t.bulb);
  eastWorks(g, id, t.bulb);
  g.detail(0, 0, 102, (k) => shell(k, l, t, true));
  g.lamp(0, 0, 12.7, cream, 0.59);
  for (const d of [-1, 1]) {
    g.lamp(0, d * l.d * 0.483, 11.348, t.bulb, 0.801);
    g.lamp(d * l.w * 0.483, 0, 9.732, t.bulb, 0.727);
  }
}
