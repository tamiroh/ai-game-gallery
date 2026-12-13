import * as T from "three";
import { Grounds } from "./grounds";
import { Kit, Fx, type V } from "./kit";
import { clamp, dice, dist, TAU, type Point } from "./map";
import { badge, type Emblem } from "./signs";
import { audience } from "./stadium";
import { person } from "./citizens";
import { numberPlate } from "./speedway";
import { type Scenery, cream, iron } from "./scenery";
import { kiosk, table, strings } from "./quayside";
import { parasol, pennant } from "./beach";
import { Tennis, ballAt, centerCourt } from "./tennis";
import { playerRig, teamColors } from "./players";
import type { Simulation } from "./simulation";

const green = 0x319a7d,
  navy = 0x154378,
  blue = 0x2974bc,
  ice = 0x4cd4c1;
const white = 0xfffbe9,
  midnight = 0x132947,
  gold = 0xffcb52,
  coral = 0xf75343,
  tennisYellow = 0xcdff14;
const half = 11.885,
  outer = 5.485,
  inner = 4.115;
const netTop = (x: number) => 0.918 + 0.131 * (x / outer) ** 2 + 0.062;
const sideCourt = 43.6;
function court(k: Kit, main: boolean, clay = false) {
  const w = main ? 23.61 : 19.17,
    h = main ? 40.5 : 36.61;
  const base = clay ? 0xbb583d : main ? 0x2f7dc3 : 0x178999;
  k.flat(0, 0.031, 0, w, h, clay ? 0xca7754 : main ? green : 0x549467, Fx.acrylic);
  k.flat(0, 0.042, 0, outer * 2, half * 2, base, Fx.acrylic);
  const paint = (x: number, z: number, w: number, d: number) => k.flat(x, 0.054, z, w, d, white, Fx.paint);
  for (const sign of [-1, 1]) {
    for (const x of [outer, inner]) paint(x * sign, 0, 0.072, 2 * half - 0.09);
    paint(0, half * sign, 2 * outer + 0.071, 0.118);
    paint(0, 6.402 * sign, 2 * inner, 0.081);
    paint(0, 11.724 * sign, 0.062, 0.207);
    const x = (outer + 0.914) * sign;
    k.post(x, 0.032, 0, 0.081, 1.132, midnight, Fx.paint, 10);
    k.post(x, 0.041, 0, 0.13, 0.136, iron, Fx.chrome);
    k.oval(x, 1.19, 0, 0.168, 0.083, 0.168, white, Fx.chrome, 8, 4);
    k.box(x - sign * 0.51, 0.478, 0, 0.754, 0.817, 0.059, navy);
    k.box(x - sign * 0.51, 0.844, 0, 0.758, 0.046, 0.066, ice);
  }
  paint(0, 0, 0.066, 12.712);
  k.box(0, 0.511, 0, 0.074, 0.942, 0.042, white);
  const cord = (i: number): V => {
    const x = (i / 20 - 1) * (outer + 0.914);
    return [x, netTop(x), 0];
  };
  for (let i = 0; i < 40; i++) {
    const a = cord(i),
      b = cord(i + 1);
    k.rod(a, b, 0.037, cream, Fx.paint, 6, 0.037, false);
  }
}
function net(g: Grounds) {
  const k = new Kit();
  k.sheet(
    26,
    1,
    (u, v) => {
      const p = (u * 2 - 1) * (outer + 0.914);
      return [p, 0.063 + (netTop(p) - 0.063) * v, 0];
    },
    () => midnight,
    Fx.paint,
    1,
  );
  const mesh = new T.Mesh(
    k.build(),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      forceSinglePass: true,
      vertexShader: `
      varying vec2 fabric;
      void main(){
        fabric=position.xy*17.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
      fragmentShader: `
      varying vec2 fabric;
      void main(){
        vec2 p=abs(fract(fabric)-.5);
        vec2 width=clamp(fwidth(fabric)*.637,.012,.49);
        vec2 net=1.-smoothstep(.041-width,.041+width,p);
        float fade=smoothstep(.217,.681,length(fwidth(fabric)));
        gl_FragColor=vec4(.006,.014,.039,mix(max(net.x,net.y)*.669,.272,fade));
      }
    `,
    }),
  );
  mesh.position.set(g.x, 0, g.z);
  g.s.view.scene.add(mesh);
}
function lamps(g: Grounds, x: number, z: number, angle: number) {
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.post(0, 0, 0, 0.184, 13.788, iron, Fx.chrome, 8, 0.114);
      k.post(0, 0, 0, 0.41, 1.96, navy, Fx.paint, 8, 0.32);
      k.box(0, 13.776, 0, 3.04, 1.145, 0.387, midnight, Fx.paint, -0.494);
      k.box(0, 13.867, 0.179, 2.912, 0.977, 0.109, white, Fx.lamp, -0.494);
    }),
  );
  g.detail(
    x,
    z,
    119,
    (k) => {
      for (let i = -3; i <= 3; i++) k.box(i * 0.427, 13.936, 0.236, 0.033, 1.1, 0.032, iron, Fx.chrome, -0.494);
      k.box(0, 13.937, 0.237, 3.071, 0.033, 0.069, iron, Fx.chrome, -0.494);
    },
    angle,
  );
  g.solid(x, z, 0.761, 0.761, 14.56);
  g.lamp(x + Math.sin(angle) * 6, z + Math.cos(angle) * 6, 17.482, 0xfff6e3, 0.425);
}
function terraces(g: Grounds, side: number, fans: number[]) {
  const r = dice(79164 + side);
  const phi = -side * Math.PI * 0.5;
  const width = 36.192;
  const dx = 11.184 * side;
  const brands: Emblem[] = ["tennis", "pearl", "sunrise", "volt", "east", "tennis", "express", "skyline"];
  g.draw((k) =>
    k.local(dx, 0, 0, phi, () => {
      k.box(0, 0.719, 0, width, 1.438, 0.484, navy);
      k.box(0, 1.456, 0, width + 0.119, 0.081, 0.551, cream);
      for (let i = 0; i < 8; i++) badge(k, (i - 3.5) * 4.524, 0.794, 0.266, 3.856, 1.018, brands[i]);
      for (let j = 0; j < 8; j++) {
        const v = -1.359 - j * 0.917,
          y = 0.994 + j * 0.587;
        k.box(0, y * 0.5, v, width, y, 0.924, 0xc3b3aa, Fx.concrete);
        for (let i = -21; i <= 21; i++) {
          const u = i * 0.818;
          if (Math.abs(i) % 11 === 0) continue;
          k.box(u, y + 0.273, v - 0.183, 0.683, 0.548, 0.169, j < 3 ? blue : j % 2 ? navy : 0x166484, Fx.paint, -0.077);
          if (r() > 0.818) continue;
          fans.push(g.x + dx - side * v, y + 0.746, g.z + u * side, r(), r(), r());
        }
      }
      k.box(0, 3.439, -8.317, width + 0.416, 6.864, 0.362, 0x395575, Fx.panel);
      for (let i = -2; i <= 2; i++) {
        const u = i * 8.949;
        k.box(u, 5.36, -8.537, 0.416, 10.721, 0.494, white);
        k.rod([u, 5.384, -8.38], [u, 8.941, -1.61], 0.167, white, Fx.paint, 6, 0.054);
        k.rod([u, 10.671, -8.537], [u, 8.888, -1.614], 0.079, iron, Fx.chrome, 6);
        k.rod([u, 8.772, -8.537], [u, 8.888, -1.614], 0.094, iron, Fx.chrome, 6);
        k.box(u, 8.815, -5, 0.134, 0.145, 7.138, navy);
        pennant(k, u, 10.73, -8.537, i % 2 ? gold : ice, 1.363);
      }
      for (let i = -2; i < 2; i++) {
        const roof = (u: number, v: number): V => [
          (i + u) * 8.949,
          8.92 + 1.949 * Math.sin(u * Math.PI) * (0.87 + 0.13 * v) - v * 0.516,
          -1.536 - v * 7.538,
        ];
        k.sheet(16, 3, roof, (u) => (u < 0.06 || u > 0.94 ? navy : white), Fx.silk);
        for (let j = 0; j < 16; j++)
          k.rod(roof(j / 16, 0), roof((j + 1) / 16, 0), 0.083, navy, Fx.paint, 6, 0.083, false);
        k.box((i + 0.5) * 8.949, 8.716, -2.47, 6.481, 0.119, 0.31, white, Fx.lamp);
      }
      for (const sign of [-1, 1]) {
        const u = sign * (width * 0.5);
        k.rod([u, 1.827, -0.466], [u, 6.53, -7.863], 0.119, iron, Fx.chrome);
        for (let j = 0; j < 9; j++) k.post(u, 0.848 + j * 0.587, -0.545 - j * 0.917, 0.047, 1.056, iron, Fx.chrome, 5);
      }
    }),
  );
  g.structure(dx + side * 4.158, 0, 9.152, width, 9.146);
  g.detail(
    dx,
    0,
    115,
    (k) => {
      for (let i = -1; i <= 1; i++) {
        k.box(i * 10, 1.23, -8.671, 4.071, 2.482, 0.11, midnight);
        for (const d of [-1, 1]) {
          k.box(i * 10 + d * 1.03, 1.218, -8.761, 1.977, 2.382, 0.096, 0x506276, Fx.glass);
          k.box(i * 10 + d * 0.126, 1.114, -8.888, 0.052, 0.651, 0.053, white, Fx.chrome);
        }
        k.local(i * 10, 3.745, -8.641, Math.PI, () => badge(k, 0, 0, 0.04, 5.596, 1.862, i ? "college" : "tennis"));
      }
    },
    phi,
  );
}
function perimeter(g: Grounds, sign: number, main: boolean) {
  const z = (main ? 19.318 : 18.217) * sign,
    phi = sign === -1 ? 0 : Math.PI;
  const w = main ? 23.51 : 19.25,
    h = main ? 3.042 : 1.181;
  g.draw((k) =>
    k.local(0, 0, z, phi, () => {
      k.box(0, h * 0.5, 0, w, h, 0.278, navy);
      for (const v of [0.11, h - 0.053]) k.box(0, v, 0, w + 0.19, 0.079, 0.337, ice);
      k.box(0, h + 0.033, 0, w + 0.27, 0.179, 0.35, white);
      if (main) {
        for (const i of [-1, 1]) {
          badge(k, 7.677 * i, 1.537, 0.163, 4.106, 1.598, i === 1 ? "college" : "sunrise");
          k.local(i * 7.778, 1.527, -0.174, Math.PI, () =>
            badge(k, 0, 0, 0, 5.618, 2.233, i === 1 ? "tennis" : "college"),
          );
          for (const u of [3.118, 5.284, 8.981, 11.476]) k.box(i * u, 1.509, -0.181, 0.197, 3.017, 0.183, blue);
        }
        badge(k, 0, 1.517, 0.161, 6.261, 2.224, "tennis");
      } else {
        for (let j = -3; j <= 3; j++) k.box(j * 3.171, 1.982, 0, 0.071, 3.964, 0.073, iron);
        k.box(0, 3.971, 0, 19.136, 0.111, 0.091, iron);
      }
    }),
  );
  g.solid(0, z, w, 0.365, h + 0.218);
  if (!main) {
    g.s.flush(526);
    g.draw((k) =>
      k.local(0, 0, z, phi, () => {
        for (const a of [0, Math.PI])
          k.local(0, 0, 0, a, () => k.front(0, 2.483, 0, w, 2.981, iron, Fx.mesh, w * 6, 18));
      }),
    );
    g.s.flush(108, false);
  }
}

function scoreboard(g: Grounds, sign: number) {
  const z = 19.563 * sign;
  g.draw((k) =>
    k.local(0, 0, z, 0, () => {
      for (const x of [-1, 1]) {
        k.box(x * 2.886, 2.683, 0, 0.276, 5.373, 0.356, iron);
        k.box(x * 3.268, 4.511, 0, 0.122, 2.547, 0.633, cream);
        k.box(x * 1.714, 4.47, 0.389, 2.284, 1.896, 0.117, teamColors[x < 0 ? 0 : 1]);
        k.box(x * 1.714, 4.47, 0.458, 1.98, 1.731, 0.034, midnight);
        k.box(0, 4.47 + 0.279 * x, 0.41, 0.138, 0.137, 0.091, white, Fx.lamp);
      }
      k.box(0, 4.502, 0, 6.392, 2.464, 0.751, midnight, Fx.panel);
      k.box(0, 5.778, 0, 6.733, 0.083, 0.846, gold, Fx.lamp);
      k.local(0, 4.529, 0, Math.PI, () => badge(k, 0, 0, 0.392, 5.977, 2.352, "tennis"));
      if (sign > 0) {
        k.box(0, 1.526, 0.339, 6.256, 2.634, 0.134, navy);
        badge(k, 0, 1.525, 0.418, 6.137, 2.423, "tennis");
      }
      for (const x of [-3.03, 3.03]) pennant(k, x, 5.866, 0, x < 0 ? coral : ice, 1.229);
    }),
  );
  const tally = teamColors.map((_, i) =>
    Array.from({ length: 6 }, (_, n) => {
      const k = new Kit();
      numberPlate(k, n, (i - 0.5) * 3.428, 4.474, 0.501, 1.48, white, Fx.neon);
      const tile = g.s.view.mesh(k);
      tile.layers.disable(1);
      tile.position.set(g.x, 0, z + g.z);
      tile.visible = false;
      return tile;
    }),
  );
  return (score: number[], visible: boolean) =>
    tally.forEach((tiles, i) => tiles.forEach((m, n) => (m.visible = score[i] === n && visible)));
}
function umpire(k: Kit) {
  for (const sign of [-1, 1]) {
    k.rod([sign * 0.678, 0.071, 0], [sign * 0.363, 2.176, 0], 0.071, cream, Fx.paint);
    k.rod([sign * 0.678, 0.071, -0.718], [sign * 0.363, 2.176, -0.718], 0.071, cream, Fx.paint);
    k.box(sign * 0.477, 1.097, -0.361, 0.076, 1.704, 0.665, navy, Fx.panel, 0, 0, sign * 0.152);
  }
  for (let i = 0; i < 8; i++) k.box(-0.676 + 0.041 * i, 0.236 + i * 0.24, -0.341, 0.269, 0.041, 0.768, iron, Fx.chrome);
  k.box(0, 2.128, -0.316, 0.863, 0.207, 0.957, navy, Fx.panel);
  k.box(0, 2.539, -0.721, 0.819, 0.874, 0.12, blue);
  k.local(0, 1.381, -0.233, Math.PI, () => person(k, 87134, "stand"));
  k.box(0, 1.783, 0.187, 0.83, 1.119, 0.183, navy, Fx.panel);
  badge(k, 0, 1.761, 0.287, 0.789, 0.626, "college");
  k.local(0.21, 0.06, -0.779, 0, () => parasol(k, blue, 3.911, 1.148));
}
function surrounds(g: Grounds, main: boolean, clay = false) {
  g.draw((k) => court(k, main, clay));
  for (const sign of [-1, 1]) {
    if (!main || sign < 0) perimeter(g, sign, main);
    if (main) {
      for (const corner of [-1, 1]) {
        lamps(g, 10.94 * sign, 18.672 * corner, -Math.atan2(sign, -corner));
        g.seat(sign * 9.176, corner * 6.414, -sign * Math.PI * 0.5);
        g.detail(sign * 9.291, corner * 9.332, 156, (k) => {
          k.post(0, 0.082, 0, 0.422, 1.091, navy, Fx.paint, 12);
          k.post(0, 1.161, 0, 0.442, 0.082, cream, Fx.paint, 12);
          for (const side of [-1, 1]) {
            k.post(side * 0.127, 1.29, 0, 0.071, 0.262, side < 0 ? ice : gold, Fx.glass, 8, 0.062);
            k.post(side * 0.127, 1.551, 0, 0.05, 0.053, navy);
          }
          k.box(0, 0.312, 0.601, 0.689, 0.522, 0.547, coral);
          k.box(0, 0.59, 0.601, 0.733, 0.094, 0.593, cream);
        });
        g.guest(sign * 8.342, corner * 17.579, corner < 0 ? Math.PI : 0);
      }
      g.detail(
        8.331 * sign,
        0,
        147,
        (k) => (sign < 0 ? umpire(k) : person(k, 17207, "stand")),
        -sign * Math.PI * 0.5 + (sign > 0 ? Math.PI : 0),
      );
    } else {
      lamps(g, sign * 9.113, sign * 17.32, sign < 0 ? 0.767 : -2.34);
      g.draw((k) =>
        k.local(sign * 9.551, 0, 0, (-sign * Math.PI) / 2, () => {
          for (let n = -6; n <= 6; n++) k.post(n * 3, 0, 0, 0.054, 3.348, iron, Fx.chrome, 5);
          for (const y of [0.141, 1.17, 3.311]) k.box(0, y, 0, 36.434, 0.087, 0.096, iron, Fx.chrome);
        }),
      );
      g.solid(9.542 * sign, 0, 0.206, 36.45, 3.345);
      g.seat(10.749 * sign, 6, (-sign * Math.PI) / 2);
      g.seat(10.749 * sign, -6, (-sign * Math.PI) / 2);
    }
  }
  g.s.flush(549);
  net(g);
  g.draw((k) => {
    if (!main)
      for (const sign of [-1, 1])
        for (const a of [Math.PI / 2, -Math.PI / 2]) {
          k.local(sign * 9.551, 0, 0, a, () => k.front(0, 1.743, 0, 36.341, 3.209, iron, Fx.mesh, 200, 21));
        }
  });
  g.s.flush(112, false);
}
function practice(g: Grounds, side: number) {
  surrounds(g, false, side === -1);
  g.detail(0, 0, 111, (k) => {
    for (let n = 0; n < 5; n++)
      k.oval(
        3.478 * Math.sin(6 * n + 0.257),
        0.109,
        -5.22 + n * 4.481,
        0.114,
        0.114,
        0.114,
        tennisYellow,
        Fx.lamp,
        9,
        5,
      );
    for (let n = 0; n < (side < 0 ? 2 : 4); n++) {
      const end = n % 2 ? 1 : -1;
      k.local((n < 2 ? 2 : -2) * end, 0, (n >= 2 ? 7 : 12) * end, n % 2 ? 0 : Math.PI, () =>
        person(k, 17681 + n, "stand"),
      );
    }
    k.box(7.977, 0.631, 1.187, 1.044, 0.51, 1.001, navy, Fx.panel);
    for (let j = 0; j < 25; j++)
      k.oval(
        7.611 + 0.18 * (j % 5),
        0.907 + 0.041 * Math.sin(11 * j),
        0.827 + 0.18 * Math.floor(j / 5),
        0.165,
        0.164,
        0.165,
        tennisYellow,
        Fx.lamp,
        7,
        4,
      );
    for (const sign of [-1, 1])
      k.rod([7.645, 0.142, 1.187 + 0.41 * sign], [8.342, 0.731, 1.187 + 0.41 * sign], 0.044, white);
  });
  g.finish();
}
function clubHouse(g: Grounds, x: number, z: number, side: number) {
  const w = 29.618;
  g.structure(x, z, w, 10.619, 9.628);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 4.468, 0, w, 8.937, 10.616, 0x9a5948, Fx.brick);
      k.box(0, 4.678, 0, w + 1.157, 0.421, 11.741, cream, Fx.stone);
      k.box(0, 9.081, 0, w + 1.008, 0.546, 11.73, cream, Fx.stone);
      k.box(0, 9.491, 0, w + 1.342, 0.272, 12.023, navy, Fx.panel);
      for (let i = -3; i <= 3; i++) {
        k.box(i * 4.711, 4.463, 5.433, 0.491, 9.127, 0.481, cream, Fx.stone);
        if (i < 3) k.front((i + 0.5) * 4.711, 6.734, 5.337, 3.812, 3.153, 0x94b3c8, Fx.window + 24, 1.98, 1);
      }
      for (let i = -2; i <= 2; i++) pennant(k, 6.827 * i, 9.622, 4.724, i % 2 ? ice : gold);
    }),
  );
  for (let i = -1; i <= 1; i++) {
    const id = i < 0 ? 6 : i === 0 ? 20 : 2;
    g.shop(
      x + i * 9.91,
      z + 5.308,
      9.431,
      id,
      0,
      i === 0 ? navy : side < 0 ? 0x9d3243 : green,
      i === 0 ? "tennis" : id,
    );
  }
  for (let i = -2; i <= 2; i++) table(g, x + i * 5.116, z + 10.123, i % 2 ? green : blue, 0.1 * i);
}
function grounds(s: Scenery) {
  const g = new Grounds(s, centerCourt.x, centerCourt.z);
  const fans: number[] = [];
  g.draw((k) => k.flat(0, 0.019, 0, 155.832, 85.311, 0xc4b79d, Fx.tile));
  surrounds(g, true);
  perimeter(g, 1, true);
  const back = scoreboard(g, 1);
  const near = s.flush()!;
  const far = scoreboard(g, -1);
  for (const side of [-1, 1]) {
    terraces(g, side, fans);
    practice(new Grounds(s, g.x + side * sideCourt, g.z), side);
    clubHouse(g, side * 20.296, -35.167, side);
    for (const x of [26, 59]) {
      for (let i = -3; i <= 3; i++) {
        g.tree(x * side, i * 9.436, 6.744 + 1.216 * Math.cos(i * 1.523), x > 30 ? 1 : 2);
      }
      g.planter(side * x, 0, 2.491, 35.41, 0xc29470, true);
      g.post(side * x, 22.179, navy);
    }
    for (let i = 0; i < 3; i++) {
      const x = side * (32.472 + i * 11.116);
      g.tree(x, 32.117, 8.368, 1);
      g.planter(x, 32.117, 6.767, 2.171, 0xcc9482, true);
      g.seat(x, 33.969);
      if (i % 2) g.guest(x + 1.736, 34.317, -1.133);
    }
    for (const i of [0, 1]) {
      const x = side * (36.55 + 12.33 * i);
      kiosk(g, x, 24.281, 0, i ? 14 : 1, i ? green : coral, i ? 14 : 1);
      g.guest(x + 0.729, 27.319, 0.341);
    }
    g.draw((k) => {
      for (const x of [7.153, 18.47]) {
        k.post(side * x, 0, 23.41, 0.147, 7.391, navy, Fx.panel, 9);
        pennant(k, side * x, 7.391, 23.41, x < 8 ? ice : coral, 1.246);
      }
      strings(k, { x: side * 7.153, z: 23.41 }, { x: side * 18.47, z: 23.41 }, 6.312, 1.087, 0xffd267, true);
    });
    for (const x of [7.153, 18.47]) g.solid(x * side, 23.41, 0.334, 0.334, 8.986);
    g.solid(side * 13.197, 19.327, 4.415, 0.317, 3.086);
    g.draw((k) => {
      k.box(side * 13.197, 1.515, 19.327, 4.415, 3.097, 0.312, navy);
      badge(k, side * 13.197, 1.566, 19.516, 3.87, 1.868, "tennis");
    });
    g.guest(side * 8.662, 24.351, side * 1.176);
    g.guest(side * 9.973, 24.671, -side * 1.164);
    for (const z of [-36, 34]) g.post(side * 9.481, z, navy, white, 5.476);
    for (const z of [-15, 0, 15]) g.lamp(side * 8.639, z, 17.322, 0xf1fcff, 0.293);
  }
  s.flush(614);
  g.draw((k) => {
    k.box(0, 6.793, 23.41, 14.574, 0.326, 0.482, cream);
    k.box(0, 6.138, 23.41, 13.876, 1.366, 0.524, navy);
    k.box(0, 5.422, 23.41, 13.993, 0.098, 0.534, ice, Fx.lamp);
    badge(k, 0, 6.143, 23.692, 5.836, 1.325, "tennis");
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 3; i++)
        k.box(
          sign * (3.612 + i * 0.659),
          6.167,
          23.709,
          0.518,
          1.134,
          0.048,
          i === 0 ? ice : i === 1 ? gold : white,
          Fx.paint,
          0,
          0,
          -0.237,
        );
      k.flat(4.827 * sign, 0.027, 29.637, 0.176, 11.469, white);
    }
    k.flat(0, 0.029, 33.376, 9.572, 0.168, white);
  });
  const header = s.flush()!;
  g.lamp(0, 26, 14.611, 0xffdfa3, 1.073);
  g.finish();
  const crowd = audience(s, fans, g.x, g.z, 193);
  return (time: number, p: Point, match: Tennis, play: boolean) => {
    const win = match.phase === "point" || match.phase === "result";
    crowd(win ? 1.732 + match.age : (time % 2) + 5, p);
    const d = dist(g, p);
    near.visible = header.visible = !play && d < 594;
    back(match.score, d < 206 && !play);
    far(match.score, d < 206);
  };
}

function marker(s: Scenery, parent: T.Object3D, radius: number, c: number, marks = 36) {
  const k = new Kit();
  const point = (i: number, y: number): V => [Math.sin((TAU * i) / 36) * y, 0, Math.cos((TAU * i) / 36) * y];
  for (let j = 0; j < 36; j++) {
    if (marks < 36 && j % 4 === 0) continue;
    k.quad(point(j, radius * 0.86), point(j, radius), point(j + 1, radius), point(j + 1, radius * 0.86), c, Fx.neon);
  }
  const m = s.view.mesh(k, parent);
  m.layers.disable(1);
  return m;
}
function tennisBall(s: Scenery, parent: T.Object3D, r: number, c: number) {
  const k = new Kit();
  k.oval(0, 0, 0, r, r, r, c, Fx.neon, 12, 7);
  const m = s.view.mesh(k, parent);
  m.layers.disable(1);
  return m;
}
export function tennisClub(s: Scenery) {
  const crowd = grounds(s);
  const demo = new Tennis(418);
  demo.start(true);
  const area = new T.Group();
  area.position.set(centerCourt.x, 0, centerCourt.z);
  s.view.scene.add(area);
  const home = playerRig(s, area, true),
    away = playerRig(s, area, false);
  const ball = tennisBall(s, area, 0.141, tennisYellow);
  const trail = Array.from({ length: 8 }, (_, i) =>
    tennisBall(s, area, 0.104 - i * 0.011, i > 3 ? gold : tennisYellow),
  );
  const hit = marker(s, area, 0.483, 0xffff9f),
    spot = marker(s, area, 0.559, white, 18);
  const sweet = marker(s, area, 0.582, 0x33ffbe, 18);
  const aim = marker(s, area, 0.81, 0xcaff96);
  const shadow = s.view.contacts;
  let last = 0;
  return (sim: Simulation, time: number, photo: boolean) => {
    const play = sim.playingTennis;
    const live = play ? sim.tennis : demo;
    const range = dist(sim.p, centerCourt);
    area.visible = range < 149;
    const dt = clamp(time - last, 0, 0.098);
    last = time;
    if (area.visible && !play) demo.tick({ steer: 0, throttle: 0, look: 0, fast: false, brake: false }, dt);
    crowd(time, sim.p, live, play);
    if (!area.visible) return;
    home(live);
    away(live);
    const { x, z } = centerCourt;
    for (const p of [live.home, live.away]) shadow.stamp(x + p.x, z + p.z, 0, 1.26, 1.19, 0.664, 0.029);
    const q = live.shot,
      b = live.ball;
    ball.position.set(b.x, b.y + 0.055, b.z);
    ball.scale.setScalar(play ? (live.open ? 1.68 : 1.284) : 0.812);
    const r = 0.214 + 0.094 * b.y;
    shadow.stamp(x + b.x, z + b.z, 0, r, r, 0.921 / (1 + b.y * 0.313), 0.026);
    const game = play && !photo,
      flight = live.phase === "flight";
    for (let i = 0; i < trail.length; i++) {
      const t = live.age - 0.0076 * (i + 1);
      const m = trail[i];
      m.visible = game && flight && !!q && t > 0;
      if (m.visible && q) {
        const p = ballAt(q, t);
        m.position.set(p.x, p.y + 0.056, p.z);
      }
    }
    spot.visible = sweet.visible = false;
    if (game && q && live.incoming && !q.fault) {
      const circle = live.open || (live.tapped && !live.early) ? sweet : spot;
      circle.visible = true;
      circle.position.set(q.bounce.x, 0.067, q.bounce.z);
      circle.scale.setScalar(0.747 + 1.321 * clamp(live.remaining));
      circle.rotation.y = time * 1.87;
    }
    aim.visible = game && live.incoming && Math.abs(live.aim) > 0.045;
    if (aim.visible) aim.position.set(live.target.x, 0.068, live.target.z);
    const span = (live.time - live.eventTime) / 0.31;
    hit.visible = game && live.event === "bounce" && span < 1;
    if (hit.visible) {
      hit.scale.setScalar(0.431 + 1.687 * span);
      hit.position.set(q?.bounce.x ?? live.effect.x, 0.069, q?.bounce.z ?? live.effect.z);
    }
  };
}
