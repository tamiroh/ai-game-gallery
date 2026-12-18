import { trace } from "./bridge-trails";
import { boards, chairs, parasol, pennant } from "./beach";
import { Grounds } from "./grounds";
import { Fx, type V } from "./kit";
import { bordersRoute, lawn, wildflowers, type Track } from "./landscape";
import { dice, height } from "./map";
import { cream, palm, type Scenery } from "./scenery";

const { sin, cos, PI } = Math;
const teal = 0x1d727c,
  sun = 0xf8b834,
  blue = 0x348dc1,
  dusk = 0x283651,
  scarlet = 0xe24a30,
  mint = 0x92ede0,
  orange = 0xff9246,
  bronze = 0xcf8938;

function northern(s: Scenery) {
  lawn(s, -191.5, 553, -163.52, 616.036, 0x9eae51);
  lawn(s, -140.8, 572, -102.195, 625.682, 0x91b058);
  s.flush(522);
  const paths = [trace(s, "board", 4.556, Fx.deck, 0xb97a4b, 0.107), trace(s, "huts", 4.297, Fx.tile, 0xcc995f, 0.066)];
  s.flush(473);
  return paths;
}
function southern(s: Scenery) {
  lawn(s, -220, 1000, -163.51, 1112, 0x759954);
  lawn(s, -271, 998, -220, 1024, 0x729752);
  lawn(s, -140.64, 998, -50.311, 1112, 0x72a954);
  lawn(s, -35.264, 1000, 15.37, 1112.814, 0x90b062);
  s.flush(633);
  const paths = [
    trace(s, "wharf", 5.114, Fx.cobble, 0xcb8e63, 0.062),
    trace(s, "quay", 5.453, Fx.deck, 0x9c6441, 0.089),
    trace(s, "pass", 5.781, Fx.deck, 0xbf8955, 0.062),
    trace(s, "hillside", 4.272, Fx.cobble, 0xbc945e, 0.101),
    trace(s, "arcade", 4.653, Fx.cobble, 0xddab77, 0.121),
    trace(s, "shoal", 6.394, Fx.tile, 0xd1b59a, 0.145),
    trace(s, "marina", 5.82, Fx.cobble, 0xc99765, 0.057),
    trace(s, "dome", 5.516, Fx.cobble, 0xd8aa84, 0.084),
  ];
  s.flush(651);
  return paths;
}
function cabanas(s: Scenery) {
  const colors = [0x58d6d3, 0xf4ad37, 0x3888ce, 0xee6653, 0x42b184, 0xf4728a];
  for (let i = 0; i < 6; i++) {
    const x = -185.36,
      z = 557.294 + i * 5.81,
      h = height(x, z);
    const g = new Grounds(s, x, z, h);
    const c = colors[i];
    g.draw((k) =>
      k.local(0, 0, 0, PI * 0.5, () => {
        k.box(0, 0.023, 0.611, 4.463, 0.236, 5.451, 0x996947, Fx.deck);
        k.box(0, 1.537, 0, 3.813, 2.981, 3.671, c, Fx.siding);
        k.box(0, 1.322, 1.856, 1.296, 2.372, 0.176, cream, Fx.deck);
        k.box(0, 1.312, 1.955, 1.113, 2.273, 0.087, i % 2 ? teal : dusk, Fx.panel);
        k.rod([0, 1.897, 1.933], [0, 1.897, 2.032], 0.371, cream, Fx.bronze, 12);
        k.rod([0, 1.897, 2.018], [0, 1.897, 2.045], 0.299, blue, Fx.glass, 12);
        k.oval(-0.403, 1.272, 2.053, 0.129, 0.138, 0.116, bronze, Fx.bronze, 6, 4);
        k.box(0, 2.764, 1.966, 0.881, 0.167, 0.388, 0xffce85, Fx.lamp);
        for (const d of [-1, 1]) {
          k.box(d * 1.856, 1.581, 1.827, 0.121, 3.139, 0.191, cream);
          k.box(d * 1.085, 3.412, 0, 2.462, 0.173, 4.671, dusk, Fx.roof, 0, 0, -d * 0.457);
          k.box(d * 1.085, 3.412, 2.342, 2.521, 0.178, 0.122, cream, Fx.paint, 0, 0, -d * 0.457);
          const v = d * 1.856;
          k.box(v, 1.834, 0.091, 0.282, 1.262, 1.478, cream);
          k.box(d * 2.017, 1.834, 0.091, 0.084, 1.091, 1.285, blue, Fx.glass);
          k.box(d * 2.069, 1.855, 0.091, 0.052, 0.084, 1.296, cream);
          k.box(d * 2.071, 1.857, 0.091, 0.053, 1.157, 0.085, cream);
          k.tri([-d * 1.956, 2.96, d * 1.857], [d * 1.956, 2.96, d * 1.857], [0, 3.977, d * 1.857], c);
        }
      }),
    );
    g.structure(0, 0, 3.816, 4.166, 3.801);
    if (i % 2 === 0) {
      g.draw((k) => k.local(2.673, 0.117, -1.021, PI / 2, () => boards(k, 0, 0, 0)));
      g.solid(2.613, -1.904, 1.037, 2.463, 2.13);
    } else {
      g.guest(2.386, 0.774, -PI / 2, 0.158);
      g.detail(3.182, -1.438, 77, (k) => pennant(k, 0, 0.116, 0, c, 1.279));
      g.solid(3.182, -1.438, 0.151, 0.153, 4.138);
    }
    g.lamp(1.933, 0, 7.942, 0xffaf67, 0.45);
  }
  for (const [x, z, c] of [
    [-133, 576, scarlet],
    [-123, 583, teal],
    [-132, 590, sun],
    [-121, 596, blue],
    [-166, 586, orange],
  ]) {
    const g = new Grounds(s, x, z, height(x, z));
    g.draw((k) => {
      k.box(0, -0.179, 0, 4.623, 0.533, 3.89, 0xc99663, Fx.deck);
      k.local(0, 0.104, 0, 0, () => {
        parasol(k, c, 3.121, 1.91);
        chairs(k, c);
      });
    });
    g.solid(0, 0, 0.166, 0.163, 2.898);
    for (const d of [-1, 1]) g.solid(1.222 * d, 0.301, 0.817, 2.148, 0.824);
  }
  s.flush(471);
}

function propeller(s: Scenery, x: number, z: number, seed: number) {
  const y = height(x, z);
  const g = new Grounds(s, x, z, y);
  g.draw((k) => {
    k.post(0, -0.736, 0, 3.619, 1.528, 0x9b7762, Fx.stone, 16, 3.052);
    k.post(0, 0.748, 0, 3.123, 0.206, dusk, Fx.bronze, 16);
    k.post(0, 0.959, 0, 2.91, 0.083, 0xffcf85, Fx.lamp, 16);
    k.local(0, 4.691, 0, seed, () => {
      k.rod([0, 0, -1.145], [0, 0, 1.145], 1.073, 0x266d69, Fx.bronze, 12, 0.838);
      k.rod([0, 0, 1.09], [0, 0, 1.681], 0.747, bronze, Fx.bronze, 12, 0.341);
      k.rod([0, -4.166, -0.64], [0, 0, -0.64], 0.287, dusk, Fx.paint, 8);
      const blade = (i: number, u: number, v: number): V => {
        const a = (i * PI) / 2 - 0.098 + v * 0.558 + u * (0.359 + 0.267 * sin(v * PI));
        const d = 0.716 + v * 3.441;
        const gain = 0.166 + sin(v * PI) ** 0.37;
        return [
          d * sin(a) * gain + d * sin(0.226 + (i * PI) / 2) * (1 - gain),
          d * cos(a) * gain + d * cos(0.226 + (i * PI) / 2) * (1 - gain),
          u * 0.73 + 0.247 * sin(v * PI),
        ];
      };
      for (let i = 0; i < 4; i++) {
        k.sheet(
          6,
          12,
          (u, v) => blade(i, u - 0.5, v),
          () => bronze,
          Fx.bronze,
        );
        for (const edge of [-0.5, 0.5])
          for (let j = 0; j < 12; j++)
            k.rod(blade(i, edge, j / 12), blade(i, edge, (j + 1) / 12), 0.048, 0xffcf82, Fx.bronze, 4, 0.048, false);
        k.rod(blade(i, -0.5, 1), blade(i, 0.5, 1), 0.049, 0xffcf82, Fx.bronze, 4);
      }
    });
  });
  g.solid(0, 0, 5.517, 5.621, 7.467, -0.483);
  g.lamp(0, 0, 14.21, 0xffbd62, 0.665);
}

function jetClub(s: Scenery) {
  const g = new Grounds(s, -23.34, 1048.657);
  g.draw((k) => {
    k.flat(0, 0.056, 0, 17.51, 28.17, 0xaf7955, Fx.deck);
    k.box(-1.612, 2.411, 0.643, 7.999, 4.917, 15.327, 0x326481, Fx.siding);
    k.box(-1.612, 4.944, 0.643, 9.234, 0.576, 16.337, cream);
    k.box(-1.612, 5.234, 0.643, 9.148, 0.139, 16.166, teal);
    k.box(-2.418, 5.641, 0.211, 3.191, 0.767, 6.143, 0x797378, Fx.panel);
    for (const d of [-1, 1]) {
      k.local(-1.61, 0, 0.643 + d * 7.682, d < 0 ? PI : 0, () => {
        for (let i = -1; i <= 1; i++) {
          const tint = i === 0 ? orange : mint,
            u = i * 2.538;
          k.oval(u, 2.969, 0, 2.016, 1.99, 0.377, tint, Fx.paint, 12, 7);
          k.oval(u, 3.045, 0.018, 1.718, 1.671, 0.474, blue, Fx.glass, 12, 7);
          k.box(u, 3.134, 0.253, 1.967, 0.092, 0.099, cream);
        }
        k.box(0, 4.426, 0.132, 7.684, 0.168, 0.279, 0xffd289, Fx.lamp);
      });
    }
  });
  g.structure(-1.612, 0.643, 8, 15.327, 5.386);
  g.shop(2.4, 0.643, 15.274, 0, PI / 2, teal, "reef");
  g.shop(-5.62, 0.643, 15.274, 10, -PI / 2, dusk);
  g.guest(4.304, 3.758, 1.31);
  g.guest(4.084, 4.83, 2.07);
  g.planter(-5.11, -10.679, 5.463, 1.212, cream, true);
  g.planter(-4.296, 11.811, 6.012, 1.366, cream, true);
  for (const d of [1, -1]) {
    g.draw((k) => k.local(3.081, 0.051, 10.399 * d, PI / 2, () => boards(k, 0, 0, 0)));
    g.solid(3, 10.399 * d - 1.041, 1.026, 2.663, 2.191);
    g.post(6.15, 12.115 * d, teal, 0xffce85, 4.618);
  }
  g.finish(433);
}
function line(s: Scenery, paths: Track[], north: boolean) {
  const clear = (x: number, z: number, r: number) =>
    (north
      ? x < -103.181 && x > -191.714 && Math.abs(x + 152) > 12 && z > 558 && z < 644 && (x > -151 || z < 616)
      : z > 997 &&
        z < 1113 &&
        Math.abs(x + 152) > 12 &&
        (Math.abs(x + 43) > 8 || z < 1022) &&
        (Math.abs(x + 75) > 10.76 || Math.abs(z - 1059) > 31.131) &&
        Math.hypot(x + 17, z - 998) > 9.497 &&
        x < 109) &&
    !paths.some((t) => bordersRoute(t, x, z, r)) &&
    !s.city.occupied({ x, z, w: r * 2, d: r * 2 }, 0.862);
  const bush = new Grounds(s, 0, 0);
  const r = dice(north ? 8432 : 741909);
  for (const [index, path] of paths.entries()) {
    const count = Math.floor(path.sample.distance / 7.436);
    for (let j = 0; j < count; j++) {
      const u = (j + 0.537) / count,
        d = j % 2 === 0 ? -1 : 1;
      const { x, z, angle } = path.sample(u, d * (path.width * 0.5 + 2.161));
      if (clear(x, z, 1.585)) {
        const g = new Grounds(s, x, z, height(x, z));
        if ((j + index) % 5 === 0) {
          const dx = height(x - 1, z) - height(x + 1, z),
            dz = height(x, z - 1) - height(x, z + 1);
          const a = Math.hypot(dx, dz) > 0.127 ? Math.atan2(dx, dz) : angle - (d * PI) / 2;
          g.draw((k) => k.box(0, -0.228, 0, 2.881, 0.531, 1.151, 0x92715a, Fx.stone, 0, a));
          g.seat(0, 0, a);
          if (index % 2 === 0 || j % 2) g.sitter(0, 0, a);
        } else if (j % 2 === 0) {
          g.post(0, 0, x < -151 ? 0x924a3c : teal, x < -151 ? 0xffbe72 : 0xabf2ed, 3.773);
        } else if (north || x > -89) {
          palm(s.kit, x, z, 5.884 + 2.996 * r(), index * 27 + j);
          g.solid(0, 0, 0.636, 0.637, 6.411);
        } else {
          bush.tree(x, z, 4.91 + 3.737 * r(), x < -151 ? (j % 3 === 0 ? 5 : 3) : 2);
        }
      }
      const p = path.sample(u, -d * (path.width * 0.5 + 3.392));
      if (clear(p.x, p.z, 2.133) && p.x > -222 && p.x < 11) {
        if (j % 3 === 0 || (p.z > 1022 && p.x > -99 && p.x < -62))
          wildflowers(s, p.x, p.z, 1.691, j * 2612 + index, 0.44);
        else bush.tree(p.x, p.z, 5.71 + 3.283 * r(), p.x < -151 ? (j % 2 ? 3 : 5) : j % 3 === 1 ? 6 : 2);
      }
    }
    s.flush(506);
  }
  if (!north) {
    for (let j = 0; j < 271; j++) {
      const x = -216 + r() * 227,
        z = 1000 + r() * 108;
      if (!clear(x, z, 2.533) || (x > -35 && x < -14 && z > 1029 && z < 1068) || Math.abs(x + 75) < 14.444) continue;
      bush.tree(x, z, 5.47 + r() * 5.227, x < -151 ? (j % 2 ? 5 : 0) : j % 4 === 0 ? 4 : 2);
      if (j % 4 === 0) wildflowers(s, x, z, 1.93, 762 + j * 4, 0.365);
    }
  }
  bush.finish(466);
}
export function vermilionBanks(s: Scenery) {
  const north = northern(s);
  const south = southern(s);
  cabanas(s);
  propeller(s, -205.187, 1065.143, 0.813);
  propeller(s, -175.822, 1031.231, -2.623);
  s.flush(529);
  jetClub(s);
  line(s, north, true);
  line(s, south, false);
}
