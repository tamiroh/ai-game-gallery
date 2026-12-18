import { Fx, Kit, type V } from "./kit";
import { glazing } from "./glasshouse";
import type { Grounds } from "./grounds";
import { raisedLetters } from "./raised-letters";
import { cream } from "./scenery";
import { TAU } from "./map";

const { PI, sin, cos } = Math;
const jade = 0x176968,
  bottle = 0x113e4d,
  copper = 0xd78c39,
  gilt = 0xffbb4a,
  lamp = 0xffdc8c;
const ruby = 0xd35647,
  teal = 0x199d9e,
  sapphire = 0x3676c7;
const colors = [teal, gilt, ruby, lamp, sapphire, gilt];
const inner = 6.681,
  top = 12.248;
const run = 22.379;

function glassFlower(k: Kit, a: V, b: V, p: V, q: V, c: number) {
  k.quad(a, b, p, q, c, Fx.washi);
  k.quad(q, p, b, a, c, Fx.washi);
  for (const [u, v] of [
    [a, b],
    [b, p],
    [p, q],
    [q, a],
  ])
    k.rod(u, v, 0.039, copper, Fx.chrome, 5, 0.039, false);
}
function gallery(k: Kit, panes: Kit) {
  const pos = (j: number) => inner + ((run - inner) * j) / 6;
  const curve = (i: number, j: number, offset = 0): V => [
    inner * cos((i * PI) / 16),
    8.877 + 3.371 * sin((i * PI) / 16) + offset,
    pos(j),
  ];
  for (let j = 0; j <= 6; j++) {
    for (let i = 0; i < 16; i++) {
      const a = curve(i, j),
        b = curve(i + 1, j);
      const r = j === 0 || j === 6 ? 0.16 : j % 2 === 1 ? 0.063 : 0.093;
      k.rod(a, b, r, j % 2 === 1 ? copper : bottle, Fx.paint, 6, r, false);
      if (j === 6) continue;
      const c = curve(i + 1, j + 1),
        d = curve(i, j + 1);
      panes.quad(a, b, c, d, 0xffffff, Fx.glass, 2, 1);
      k.rod(a, d, i % 4 ? 0.049 : 0.094, i % 4 ? jade : bottle, Fx.paint, 5, 0.059, false);
      if (i === 0 || i === 15)
        k.box(a[0], 8.935, (a[2] + d[2]) / 2, 0.467, 0.426, d[2] - a[2] + 0.054, bottle, Fx.panel);
      if (i === 2 || i === 13) {
        glassFlower(
          k,
          curve(i + 0.5, j, -0.073),
          curve(i + 1, j + 0.507, -0.073),
          curve(i + 0.5, j + 1, -0.073),
          curve(i, j + 0.507, -0.073),
          colors[j],
        );
      }
    }
    if (j === 0 || j === 6) continue;
    const z = pos(j);
    if (j % 2 === 1) {
      k.box(0, 8.614, z, 13.426, 0.161, 0.143, jade);
      for (const d of [-1, 1]) {
        k.rod([0.039, 8.62, z], [d * 5.661, 10.414, z], 0.063, bottle, Fx.panel, 6);
        k.rod([d * 5.661, 7.317, z], [d * 6.782, 8.714, z], 0.044, copper, Fx.chrome, 6);
      }
      k.post(0, 7.127, z, 0.051, 5.174, bottle, Fx.panel, 7);
      k.post(0, 8.221, z, 0.318, 0.561, copper, Fx.chrome, 8, 0.104);
      k.oval(0, 7.491, z, 0.869, 1.561, 0.869, lamp, Fx.lamp, 9, 6, 0, 0, 0, 0.731);
      k.post(0, 6.346, z, 0.059, 0.516, gilt, Fx.chrome, 6, 0.296);
    } else {
      for (const d of [-1, 1]) {
        k.rod([6.811 * d, 7.184, z], [d * 4.311, 11.385, z], 0.127, bottle, Fx.panel, 6);
        k.rod([6.811 * d, 7.614, z], [d * 2.171, 12.113, z], 0.063, gilt, Fx.chrome, 7);
      }
    }
  }
  k.box(0, 8.812, run, 13.689, 0.276, 0.427, jade, Fx.panel);
  k.box(0, 8.987, run + 0.079, 13.74, 0.071, 0.437, copper, Fx.chrome);
  k.box(0, 8.437, run, 10.773, 0.414, 0.27, bottle, Fx.panel);
  k.box(0, 7.571, run, 11.487, 1.714, 0.42, bottle, Fx.panel);
  for (const d of [-1, 1]) {
    k.box(0, 7.571 + 0.862 * d, run, 11.932, 0.116, 0.597, gilt, Fx.chrome);
    k.local(0, 7.574, run + d * 0.242, d === 1 ? 0 : PI, () => {
      raisedLetters(k, "OPAL GALLERIA", 0, 0, 0.094, 0.854, cream, 0.961, Fx.lamp);
    });
    for (let i = 0; i < 4; i++) {
      k.box((6.52 - i * 0.454) * d, 6.673 - 0.218 * i, run, 0.219, 1.328 - i * 0.105, 0.247, jade);
      k.oval((6.52 - i * 0.454) * d, 5.907 - 0.183 * i, run, 0.324, 0.416, 0.388, lamp, Fx.lamp, 7, 5);
    }
  }
  for (let j = 0; j < 16; j++) {
    const a = curve(j, 6),
      b = curve(j + 1, 6);
    const to = (p: V): V => [p[0], 8.998, p[2]];
    panes.quad(a, b, to(b), to(a), 0xffffff, Fx.glass);
    k.rod([1.612 * cos((PI * j) / 16), 8.923, run], a, 0.057, copper, Fx.chrome, 6, 0.041, false);
  }
  k.oval(0, 10.257, run, 2.701, 2.733, 0.249, bottle, Fx.paint, 20, 7);
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6;
    k.oval(
      0.693 * sin(a),
      10.257 + 0.693 * cos(a),
      run,
      0.317,
      0.911,
      0.31,
      colors[i % 6],
      i % 2 ? Fx.lamp : Fx.washi,
      7,
      6,
      0,
      0,
      -a,
    );
  }
  k.oval(0, 10.257, run, 0.774, 0.774, 0.467, lamp, Fx.lamp, 11, 6);
}
function column(k: Kit, x: number, z: number, h: number) {
  k.box(x, 0.257, z, 0.96, 0.473, 0.977, cream, Fx.marble);
  k.post(x, 0.396, z, 0.626, 1.217, jade, Fx.panel, 8, 0.482);
  k.post(x, 1.439, z, 0.474, h - 1.44, bottle, Fx.paint, 12, 0.327);
  for (const [y, r] of [
    [0.376, 0.617],
    [1.463, 0.592],
    [1.653, 0.531],
    [6.769, 0.494],
    [8.418, 0.571],
    [8.694, 0.636],
  ]) {
    k.post(x, y, z, r, 0.176, copper, Fx.chrome, 10);
  }
  for (let j = 0; j < 8; j++) {
    const a = (j * PI) / 4;
    k.rod(
      [x + 0.469 * cos(a), 1.707, z + 0.469 * sin(a)],
      [x + 0.349 * cos(a), 6.863, z + 0.349 * sin(a)],
      0.041,
      jade,
      Fx.panel,
      5,
      0.049,
      false,
    );
  }
  k.post(x, 7.977, z, 0.437, 0.72, jade, Fx.panel, 9, 0.686);
}
function dome(k: Kit, panes: Kit) {
  const ring = (i: number, j: number): V => {
    const a = (i * PI) / 16,
      b = (j * PI) / 17;
    return [inner * cos(a) * cos(b), top + 5.841 * sin(b), inner * sin(a) * cos(b)];
  };
  for (let i = 0; i < 32; i++) {
    for (let j = 0; j < 8; j++) {
      const a = ring(i, j),
        b = ring(i + 1, j),
        c = ring(i + 1, j + 1),
        d = ring(i, j + 1);
      panes.quad(a, b, c, d, 0xffffff, Fx.glass);
      k.rod(a, d, i % 4 ? 0.062 : 0.128, i % 4 ? jade : bottle, Fx.paint, 6, 0.073, false);
      if (!j || j % 2 === 1) k.rod(a, b, j ? 0.063 : 0.207, j ? copper : jade, Fx.chrome, 6, j ? 0.063 : 0.207, false);
      if (j === 1 || j === 6)
        glassFlower(
          k,
          ring(i, j + 0.5),
          ring(i + 0.5, j + 1),
          ring(i + 1, j + 0.5),
          ring(i + 0.5, j),
          colors[(j + Math.floor(i / 2)) % 6],
        );
    }
    if (i % 2 === 0) k.oval(...ring(i, 0), 0.393, 0.717, 0.438, lamp, Fx.lamp, 8, 4);
    const outside = (a: number): V => {
      const p = ring(a, 0);
      const r = inner / Math.max(Math.abs(p[0]), Math.abs(p[2]));
      return [r * p[0], top, r * p[2]];
    };
    const a = ring(i, 0),
      b = ring(i + 1, 0),
      x = outside(i),
      z = outside(i + 1);
    k.quad(a, b, z, x, jade, Fx.paint);
    k.quad(x, z, b, a, i % 2 ? jade : bottle, Fx.panel);
    k.rod(x, z, 0.157, bottle, Fx.paint, 6);
    if (i % 2 === 0 && i % 8 !== 0) k.rod(a, x, 0.081, gilt, Fx.chrome, 6);
  }
  k.post(0, 17.839, 0, 0.977, 0.362, jade, Fx.panel, 16, 0.773);
  k.post(0, 18.157, 0, 0.692, 1.573, copper, Fx.chrome, 14, 0.034);
  k.oval(0, 19.791, 0, 0.559, 0.759, 0.557, lamp, Fx.lamp, 11, 7);
}
export function opalRoof(g: Grounds) {
  const panes = new Kit();
  g.draw((k) => {
    for (let i = 0; i < 4; i++) {
      const a = (i * TAU) / 4;
      k.local(0, 0, 0, a, () =>
        panes.local(0, 0, 0, a, () => {
          gallery(k, panes);
          for (const sign of [-1, 1]) {
            const x = sign * inner;
            column(k, x, run, 9.073);
            k.rod([x, 6.741, run], [x - sign * 2.151, 8.777, run], 0.164, jade, Fx.panel, 7);
            k.box(x, 11.781, inner, 0.747, 0.921, 0.717, jade, Fx.panel);
            k.box(x, 12.014, inner, 0.972, 0.172, 0.941, copper, Fx.chrome);
            for (let j = 0; j < 7; j++) {
              const p = (t: number): V => [sign * inner * cos((t * PI) / 14), top, inner];
              const v = p(j);
              k.rod(v, curveAt(j, sign), 0.051, jade, Fx.chrome, 6);
              panes.quad(v, p(j + 1), curveAt(j + 1, sign), curveAt(j, sign), 0xffffff, Fx.glass);
            }
          }
          column(k, inner, inner, 12.277);
        }),
      );
      g.lamp(sin(a) * 17.093, cos(a) * 17.093, 12.782, 0xffc579, 0.363);
    }
    dome(k, panes);
  });
  for (const d of [-1, 1])
    for (const n of [-1, 1]) {
      g.solid(inner * d, inner * n, 1.113, 1.116, 12.313);
      g.solid(inner * d, run * n, 1.113, 1.116, 9.223);
      g.solid(run * d, inner * n, 1.113, 1.116, 9.223);
    }
  glazing(g, panes);
  g.s.flush(649);
}
function curveAt(i: number, d: number): V {
  return [inner * d * cos((i * PI) / 14), 8.877 + 3.371 * sin((i * PI) / 14), inner];
}
