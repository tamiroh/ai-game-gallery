import * as T from "three";
import { Fx, type Kit, type V } from "./kit";
import { type Scenery, cream, iron, bench, wood } from "./scenery";
import { Grounds } from "./grounds";
import { TAU, dice } from "./map";
import { hip, palmRow } from "./breakers";
import { boatyard } from "./yachts";
import { waterLevel, swell } from "./water";
import { badge } from "./signs";
import { bollard, table, kiosk, strings, cafeColors } from "./quayside";
import { fanlight } from "./arcades";
import { person } from "./citizens";
import { pennant } from "./beach";
import { bicycle } from "./streetlife";
import { townhouse } from "./tenements";
import { notice, drainPipe } from "./architecture";

const { sin, cos, PI } = Math;
const chalk = 0xfff3da,
  nickel = 0xced9da,
  steel = 0x506277,
  azure = 0x2b709e,
  marine = 0x1b3f5a;
const coral = 0xf45244,
  lemon = 0xffae33,
  warm = 0xffca71,
  pine = 0x187371,
  mint = 0xa5dcc6;
function cleat(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.039, z, 0.317, 0.095, 0.323, iron);
  k.post(x, y + 0.031, z, 0.11, 0.179, iron, Fx.chrome, 7, 0.068);
  k.rod([x, y + 0.241, z - 0.261], [x, y + 0.241, z + 0.261], 0.057, nickel, Fx.chrome, 6);
}
export function lifering(k: Kit, x: number, y: number, z: number, r = 0.346) {
  const segment = (t: number): V => [x + sin(t) * r, y + cos(t) * r, z];
  for (let n = 0; n < 24; n++) {
    const a = (TAU * n) / 24,
      b = a + TAU / 24;
    k.rod(segment(a), segment(b), r * 0.28, n % 6 <= 1 ? chalk : 0xff6426, Fx.paint, 9, r * 0.28, false);
  }
  k.ring(x, y, z, r * 1.367, r * 0.026, cream, Fx.paint, 16);
}
function slips(g: Grounds) {
  const { s } = g,
    k = s.kit;
  const builder = boatyard(s);
  const boats: T.Mesh[] = [];
  const tint = [0x225784, 0xe36234, 0x197687, 0xfbb137];
  const r = dice(85216);
  for (let j = 0; j < 5; j++) {
    const x = 2249.942 + j * 16.57;
    k.box(x, -1.405, 1396.725, 2.021, 0.579, 37.178, marine, Fx.panel);
    k.box(x, -1.071, 1396.725, 2.156, 0.146, 37.211, 0xc08951, Fx.deck);
    k.box(x, -1.431, 1377.996, 2.131, 0.582, 5.893, marine, Fx.panel);
    k.box(x, -0.674, 1377.8, 2.283, 0.161, 5.107, wood, Fx.deck, 0.184);
    for (const s of [-1, 1]) {
      const px = x + 0.931 * s;
      k.box(px, -1.12, 1396.26, 0.079, 0.104, 38, cream);
      k.rod([px, 1.132, 1375.731], [px, -0.046, 1380.31], 0.041, nickel, Fx.chrome);
      for (let i = 0; i <= 4; i++) {
        const z = 1379.917 + i * 8.778;
        k.post(px, -3.11, z, 0.16, 3.14, marine, Fx.panel, 8);
        k.post(px, 0.017, z, 0.189, 0.217, 0x80f8eb, Fx.lamp, 8);
        k.post(px, 0.217, z, 0.205, 0.187, steel, Fx.chrome, 8, 0.039);
        cleat(k, px, -0.99, z + 0.604);
      }
      for (let i = 0; i < 2; i++) {
        const size = 11.349 + 2.23 * r();
        const px = x + 4.069 * s,
          z = 1387.918 + 17.314 * i;
        if ((i + j * 11 + s) % 5 === 1) continue;
        const craft = builder(
          tint[(j + 2 * i + s + 4) % 4],
          (i + j + (s === 1 ? 2 : 0)) % 4 !== 0,
          size,
          j * 4 + i,
          true,
        );
        craft.position.set(px, waterLevel, z);
        craft.rotation.y = i === 0 ? PI * 0.5 : -PI * 0.5;
        boats.push(craft);
        for (const u of [-1, 1]) {
          k.rod(
            [x + 0.931 * s, -0.799, z + u * 7.311],
            [px, -0.688, z + u * size * 0.473],
            0.033,
            0xcebb8d,
            Fx.paint,
            5,
          );
        }
      }
    }
    for (let i = 0; i < 4; i++) k.box(x, -1.565, 1382.312 + i * 8.211, 2.227, 0.783, 1.21, 0x322b3b, Fx.rubber);
    if (j % 2 === 0) k.local(x, -0.986, 1395.74, 1.371 + j, () => person(k, 228 + j * 432, "stand"));
    lifering(k, x, -0.224, 1415.31);
    k.post(x, -1.231, 1415.18, 0.063, 1.712, iron);
  }
  s.flush(733);
  return (t: number) => {
    const eye = s.view.camera.position;
    const visible = (eye.x - 2284) ** 2 + (eye.z - 1394) ** 2 < 682 ** 2;
    for (const [i, o] of boats.entries()) {
      o.visible = visible;
      if (!visible) continue;
      o.position.y = waterLevel + 0.571 * swell(o.position.x, o.position.z, t);
      o.rotation.z = 0.021 * cos(t * 1.739 + i * 5.378);
      o.rotation.x = 0.025 * sin(t * 1.134 + i * 4.731);
    }
  };
}
function clockTower(g: Grounds, x: number, z: number) {
  g.structure(x, z, 6.871, 6.879, 21.347);
  g.draw((k) => {
    k.local(x, 0, z, 0, () => {
      k.box(0, 8.71, 0, 6.852, 17.422, 6.876, 0xb9593c, Fx.brick);
      k.box(0, 17.362, 0, 7.394, 0.536, 7.392, cream, Fx.stone);
      k.box(0, 17.532, 0, 7.691, 0.129, 7.692, pine, Fx.tile);
      k.box(0, 17.156, 0, 7.421, 0.082, 7.428, warm, Fx.lamp);
      for (let j = 0; j < 4; j++) {
        k.local(0, 0, 0, PI * j * 0.5, () => {
          fanlight(k, 0, 0.432, 3.462, 3.003, 5.281, marine, cream, azure, false);
          k.box(0, 6.281, 3.522, 7.31, 0.321, 0.349, foamStone, Fx.stone);
          for (const s of [-1, 1]) k.box(s * 3.294, 8.43, 3.361, 0.614, 17.023, 0.522, foamStone, Fx.stone);
          for (let i = -1; i <= 1; i++) fanlight(k, i * 1.647, 7.068, 3.44, 1.109, 3.758, marine, cream, azure, true);
          k.local(0, 14.273, 3.514, 0, () => {
            k.rod([0, 0, 0], [0, 0, 0.121], 2.067, cream, Fx.stone, 32);
            k.rod([0, 0, 0.121], [0, 0, 0.157], 1.819, 0xffda8d, Fx.lamp, 36);
            k.ring(0, 0, 0.183, 1.836, 0.087, marine, Fx.panel, 32);
            for (let i = 0; i < 12; i++) {
              const a = (TAU * i) / 12;
              k.box(
                sin(a) * 1.574,
                cos(a) * 1.574,
                0.207,
                i % 3 ? 0.09 : 0.164,
                i % 3 ? 0.236 : 0.367,
                0.06,
                iron,
                Fx.panel,
                0,
                0,
                -a,
              );
            }
          });
        });
      }
      hip(k, 8.671, 8.673, 17.899, 5.683, pine);
      k.post(0, 23.412, 0, 0.077, 2.482, lemon, Fx.chrome, 7);
      k.oval(0, 25.807, 0, 0.471, 0.467, 0.472, lemon, Fx.chrome, 9, 7);
    });
  });
  g.s.flush(984);
  const arms = [1, 0].map((hour) => {
    const k = g.s.kit;
    k.post(0, -0.28, 0, 0.081, hour ? 1.275 : 1.734, marine, Fx.chrome, 6, 0.047);
    k.oval(0, 0, 0, 0.239, 0.244, 0.097, coral, Fx.paint, 7, 4);
    const mesh = g.s.view.mesh(k);
    mesh.position.set(x, 14.273, z);
    const hands = [mesh];
    for (let i = 1; i < 4; i++) {
      const hand = mesh.clone();
      g.s.view.scene.add(hand);
      hands.push(hand);
    }
    hands.forEach((m, i) => {
      const r = i * PI * 0.5;
      m.position.set(x + sin(r) * (3.791 + hour * 0.067), 14.273, z + cos(r) * (3.791 + hour * 0.067));
      m.rotation.y = r;
      m.rotation.order = "YXZ";
    });
    return hands;
  });
  return (hour: number) => {
    for (const [j, hands] of arms.entries()) {
      for (const m of hands) m.rotation.z = (-hour * TAU) / (j === 0 ? 12 : 1);
    }
  };
}
const foamStone = 0xd4ac76;

function terminal(g: Grounds) {
  const x = 2352,
    z = 1316.624;
  const k = g.s.kit;
  const top = (a: number) => 7.112 + 5.793 * cos(a * PI * 0.5);
  const rib = (u: number, v: number, h = 0): V => [x + 19.144 * u, top(u) + h, z + 17.214 * v];
  k.sheet(
    48,
    17,
    (u, v) => rib(u * 2 - 1, 1 - 2 * v),
    (u) => (Math.abs(u - 0.5) < 0.116 ? 0x96d5da : 0xd9ebd8),
    Fx.glass,
  );
  for (let j = -4; j <= 4; j++) {
    const a = j / 4;
    const width = Math.abs(j) === 4 ? 0.294 : 0.109;
    for (let i = -16; i < 16; i++) {
      const u = i / 16,
        v = (i + 1) / 16;
      k.rod(rib(u, a), rib(v, a), width, marine, Fx.panel, 7, width, false);
      if (i % 2 === 0) k.rod(rib(u, a), rib(u, a, -0.983), width * 0.41, steel, Fx.chrome, 5, 0.046, false);
      k.rod(rib(u, a, -0.983), rib(v, a, -0.983), width * 0.58, azure, Fx.panel, 6, width * 0.58, false);
      k.rod(rib(u, a, -0.983), rib(v, a), 0.037, azure, Fx.paint, 5, 0.037, false);
      if (Math.abs(j) === 4) k.rod(rib(u, a, -0.417), rib(v, a, -0.417), 0.091, 0x78faff, Fx.lamp, 6, 0.091, false);
    }
    for (const side of [-1, 1]) {
      const [px, , pz] = rib(side, a);
      k.post(px, 0, pz, 0.219, 7.294, marine, Fx.chrome, 9);
      k.post(px, 0.0, pz, 0.352, 1.135, cream, Fx.stone);
      k.post(px, 0.962, pz, 0.361, 0.241, lemon, Fx.chrome);
      k.rod([px, 5.158, pz], rib(0.786 * side, a, -0.993), 0.096, azure, Fx.chrome);
      g.solid(px, pz, 0.67, 0.67, 7);
    }
    if (Math.abs(j) < 4) {
      k.rod(rib(0.067, a, -0.96), rib(0.067, a, -3.57), 0.038, iron, Fx.paint);
      k.rod(rib(-0.067, a, -0.96), rib(-0.067, a, -3.57), 0.038, iron, Fx.paint);
      k.box(x, 9.112, z + 17.214 * a, 3.537, 0.219, 0.524, iron);
      k.box(x, 8.867, z + 17.214 * a, 3.274, 0.327, 0.357, warm, Fx.lamp);
    }
  }
  for (let j = -6; j <= 6; j++) k.rod(rib(j / 6, -1), rib(j / 6, 1), 0.091, nickel, Fx.chrome, 7);
  for (const side of [-1, 1]) {
    k.local(x, 0, z + 17.271 * side, side === 1 ? 0 : PI, () => {
      k.box(0, 7.12, 0, 38.883, 0.614, 0.567, marine, Fx.panel);
      k.box(0, 6.788, 0.113, 38.434, 0.127, 0.541, warm, Fx.lamp);
      k.box(0, 7.941, 0, 18.211, 4.027, 0.83, iron, Fx.panel);
      k.box(0, 7.91, 0.243, 17.814, 3.771, 0.408, lemon, Fx.panel);
      badge(k, 0, 7.916, 0.487, 17.674, 3.607, "portside");
      for (const d of [-1, 1]) {
        k.rod([d * 13.9, 7.082, 0], [d * 9.387, 11.071, 0], 0.094, azure, Fx.chrome);
        k.rod([d * 10.531, 7.08, 0], [d * 10.531, 10.807, 0], 0.108, marine, Fx.chrome);
        k.oval(d * 12.311, 7.661, 0.267, 0.611, 0.621, 0.648, warm, Fx.lamp, 9, 7);
      }
    });
    const px = x + side * 14.33;
    g.structure(px, z, 9.188, 31.518, 6.162);
    k.box(px, 3.081, z, 9.188, 6.142, 31.518, cream, Fx.panel);
    for (let i = 0; i < 4; i++) {
      const dye = [15, 8, 1, 10, 13, 17, 6, 2][i + (side < 0 ? 0 : 4)];
      g.shop(
        px - side * 4.61,
        z - 11.628 + 7.752 * i,
        7.682,
        dye,
        -PI * 0.5 * side,
        marine,
        i === 0 && side < 0 ? "tickets" : dye,
      );
      k.local(px + side * 4.613, 0, z - 11.628 + i * 7.752, side * PI * 0.5, () =>
        fanlight(k, 0, 0.692, 0, 4.123, 4.793, azure, marine, 0x407e91, true),
      );
    }
    for (const d of [-1, 1]) {
      k.local(px, 0, z + 15.786 * d, d === 1 ? 0 : PI, () => {
        k.front(0, 2.742, 0.024, 8.878, 4.751, 0x7ba4b8, Fx.window + 20, 4, 1);
        k.box(0, 5.441, 0.081, 9.038, 1.213, 0.37, azure, Fx.panel);
        badge(k, 0, 5.414, 0.281, 4.487, 1.046, "portside");
        for (const m of [-1, 1]) k.box(4.294 * m, 2.641, 0.114, 0.387, 5.49, 0.542, chalk, Fx.concrete);
      });
      g.lamp(x + side * 5.349, z + 10.366 * d, 18, warm, 0.699);
      g.detail(x + side * 5.674, z + 9.11 * d, 146, (k) => {
        bench(k, 0, 0.019, 0, PI * d * 0.5);
        k.box(1.38 * d, 0.444, 0.311, 0.69, 0.838, 0.542, lemon, Fx.panel);
        k.rod([1.257 * d, 0.841, 0.311], [1.257 * d, 1.304, 0.311], 0.026, steel);
        k.rod([1.487 * d, 0.841, 0.311], [1.487 * d, 1.304, 0.311], 0.026, steel);
        k.rod([1.257 * d, 1.297, 0.311], [1.487 * d, 1.297, 0.311], 0.039, iron);
        k.box(1.351 * d, 0.423, 0.598, 0.17, 0.126, 0.039, chalk);
      });
      g.solid(x + side * 5.674, z + 9.11 * d, 3.341, 2.54, 1.24);
    }
    for (let i = -1; i <= 1; i++)
      g.guest(x + 5.967 * side + 0.56 * sin(i * 9), z + 3.121 * i, side * PI * 0.5 - 0.857 * i);
    g.detail(
      px,
      z - 15.864,
      95,
      (k) => {
        for (const v of [-1, 1]) notice(k, v * 3.333, 1.527, 0, 1.216, 1.894, v > 0 ? 2 : 4);
        drainPipe(k, -4.219, 5.696);
      },
      PI,
    );
  }
  g.s.flush(970);
}
function ticketGate(g: Grounds) {
  const x = 2352,
    z = 1365.46;
  g.draw((k) => {
    k.flat(x, 0.015, z, 25.372, 21.073, 0xb57f51, Fx.deck);
    for (const d of [-1, 1]) {
      for (let i = 0; i <= 4; i++) {
        const px = x + 5.218 * d,
          pz = z - 9.063 + i * 4.203;
        k.post(px, 0.023, pz, 0.127, 4.356, marine, Fx.chrome, 9);
        k.post(px, 0.013, pz, 0.187, 0.629, cream, Fx.stone);
        k.rod([px, 0.617, pz], [px, 0.613, pz + 3.901], 0.051, marine, Fx.chrome, 6);
        k.rod([px, 1.061, pz], [px, 1.061, pz + 3.901], 0.071, marine, Fx.chrome, 7);
        k.oval(px, 4.871, pz, 0.359, 0.567, 0.352, lemon, Fx.lamp, 8, 5);
      }
      k.box(x + 3.931 * d, 1.059, z - 4.516, 2.359, 2.107, 2.127, marine, Fx.panel);
      k.box(x + 3.931 * d, 1.987, z - 4.51, 2.36, 1.683, 2.128, 0x3b87b5, Fx.glass);
      k.box(x + 3.931 * d, 2.876, z - 4.514, 2.644, 0.119, 2.42, cream);
      k.box(x + 3.931 * d, 1.071, z - 5.76, 2.52, 0.154, 0.474, wood, Fx.deck);
      k.box(x + 3.931 * d, 2.448, z - 5.608, 2.331, 0.469, 0.061, 0xf3ca5a, Fx.lamp);
      k.local(x + 3.931 * d, 0, z - 5.656, PI, () => badge(k, 0, 2.437, 0, 1.739, 0.383, "tickets"));
    }
    k.box(x, 4.48, z - 0.6, 11.517, 0.269, 18.251, cream, Fx.panel);
    k.box(x, 4.421, z - 0.6, 11.955, 0.371, 18.698, azure, Fx.panel);
    k.box(x, 4.34, z - 9.897, 11.963, 0.09, 0.348, 0x9affff, Fx.neon);
    k.local(x, 0, z - 9.993, PI, () => badge(k, 0, 4.161, 0.117, 7.377, 1.779, "portside"));
    for (let i = 0; i < 4; i++) k.box(x, 4.167, z - 7.463 + 4.16 * i, 10.526, 0.092, 0.216, warm, Fx.lamp);
  });
  for (const side of [-1, 1]) {
    g.solid(x + side * 5.218, z - 0.482, 0.228, 17.438, 1.269);
    g.solid(x + side * 3.931, z - 4.512, 2.372, 2.394, 2.918);
    g.guest(x + 3.75 * side, z - 6.617, PI - 0.186 * side);
    g.guest(x + 4.66 * side, z - 1.714, side * 0.442);
    g.board(x + 7.79 * side, z - 6.491, "tickets", PI, 3.484, marine, 1.816);
  }
  g.lamp(x, z - 1.527, 19.814, 0xffce6e, 0.837);
  g.s.flush(692);
}

function shopping(g: Grounds) {
  const shops = [0, 2, 19, 14, 22, 4, 21, 7, 10, 9, 20, 17, 13, 11, 6, 18, 1, 5];
  const r = dice(296314);
  let n = 0;
  for (const [a, b, count] of [
    [2238, 2317, 4],
    [2378, 2415, 2],
    [2428, 2509, 4],
  ]) {
    const d = (b - a) / count;
    for (let i = 0; i < count; i++) {
      const x = a + (i + 0.5) * d;
      for (const side of [-1, 1]) {
        const classic = i % 2 === 0;
        const z = side < 0 ? 1300.354 : 1323.18;
        const high = side > 0 ? false : a === 2378 || i === 1;
        const shop = shops[n++ % shops.length];
        townhouse(g.s, {
          x,
          z,
          w: d - 1.633,
          d: r() * 1.91 + 17.683,
          angle: side === 1 ? 0 : PI,
          high,
          floors: high ? 10 + Math.floor(8 * r()) : 2 + Math.floor(r() * 4),
          style: classic ? (side === 1 ? "cafe" : "wharf") : side === 1 ? "masonry" : "garden",
          shop,
          seed: Math.floor(r() * 882852),
        });
        if (side === 1) {
          table(g, x - 3.427, 1338.019, cafeColors[shop % 6]);
          table(g, x + 3.911, 1338.237, cafeColors[shop % 6]);
          g.guest(x, 1339.332, r() * PI);
          if (i % 2 === 0) g.guest(x + 1.321, 1339.241, -1.281);
        } else {
          g.planter(x + 4.23, 1286.798, 4.147, 1.42, i % 2 ? cream : marine, i % 2 === 0);
          g.post(x + 1.136, 1286.617, marine, 0xffca85, 5.719);
          if (i % 2 === 1) g.seat(x - 3.522, 1286.616, PI);
          else {
            g.solid(x - 4.1, 1286.677, 2.917, 2.144, 1.221);
            g.detail(x - 4, 1286.625, 84, (k) => {
              for (let j = -1; j <= 1; j++)
                k.local(j * 0.948, 0.026, 0.16, j * 0.15, () => bicycle(k, j === 1 ? mint : coral, j % 2 === 1));
            });
          }
        }
      }
    }
    g.s.flush(1187);
  }
  for (const x of [2325.11, 2421.342]) {
    for (const d of [-1, 1]) {
      const dx = d * 4.221;
      for (const z of [1329.543, 1339.612]) g.post(x + dx, z, pine, 0xffe0aa);
    }
  }
}
function parade(g: Grounds) {
  const row: number[][] = [];
  const c = g.s.city;
  const r = dice(458511);
  g.draw((k) => {
    k.flat(2369.682, 0.006, 1303.985, 283.654, 66.49, 0xceb59e, Fx.tile);
    k.flat(2369.427, 0.011, 1355.776, 283.623, 39.268, 0xb98056, Fx.deck);
    k.flat(2352, 0.013, 1313.714, 38.936, 67.983, 0xa08d82, Fx.tile);
    k.flat(2369.882, 0.018, 1345.341, 284.937, 8.53, 0xc99660, Fx.deck);
    k.flat(2369.371, 0.016, 1280.166, 281.954, 7.193, 0xb98151, Fx.deck);
    for (const s of [-1, 1]) {
      k.flat(2352 + 3.973 * s, 0.021, 1314.416, 0.157, 68.206, cream);
      k.flat(2421 + 3.899 * s, 0.019, 1323.671, 0.167, 80.193, marine);
      k.flat(2369.882, 0.023, 1345.341 + 3.64 * s, 284.926, 0.178, cream);
      k.flat(2369.882, 0.022, 1280.166 + 3.662 * s, 284.926, 0.143, cream);
    }
  });
  for (const x of [
    2241.163, 2261.829, 2282.463, 2304.361, 2322.124, 2338.581, 2366.112, 2383.144, 2404.93, 2436.299, 2457.661,
    2480.482, 2501.195,
  ]) {
    row.push([x, 1275.256, 7.531 + 5.238 * r()]);
    g.planter(x, 1275.256, 4.301, 1.688, cream, true);
    g.seat(x - 5.119, 1275.231, PI);
    g.guest(x + 3.571, 1276.421, 3.711);
  }
  const stalls = [2243, 2257, 2273, 2294, 2311, 2331, 2376, 2396, 2408, 2435, 2457, 2474, 2497];
  for (const [j, x] of stalls.entries()) {
    const z = 1354.587;
    const tint = cafeColors[j % 6];
    if (j % 3 !== 2) {
      kiosk(g, x, z, PI, j % 6, tint, [14, 7, 6, 1, 2, 22][j % 6]);
      g.guest(x + 0.811, z - 2.216, 2.991);
      g.guest(x - 0.413, z - 2.744, -2.476);
    } else {
      g.draw((k) => pennant(k, x - 0.57, 0, z + 1, tint, 1.381));
      table(g, x, z, tint);
    }
    const px = x + 5.126;
    row.push([px, z - 0.237, 7.224 + 3.831 * r()]);
    g.solid(px, z + 3.274, 0.37, 0.34, 4.62);
    g.draw((k) => k.post(px, 0, z + 3.274, 0.121, 4.62, marine, Fx.panel, 8));
    g.lamp(px, z + 2.847, 12.44, 0xffca9c, 0.54);
    g.post(px - 1.328, 1371.737, marine, 0xffbc69);
    if (j !== 5 && j !== 8) g.seat(x + 0.36, 1371.776);
    if (j > 0 && j !== 6 && j !== 9)
      g.detail(px, z + 3.274, 179, (k) =>
        strings(k, { x: stalls[j - 1] - x, z: 0 }, { x: 0, z: 0 }, 4.578, 0.706, lemon),
      );
    if (j % 2 === 0)
      g.detail(
        x,
        1374.551,
        108,
        (k) => {
          k.post(0, 0.001, 0.048, 0.071, 1.511, marine);
          lifering(k, 0, 0.954, 0, 0.411);
          for (const v of [-1, 1]) bollard(k, v * 2.451, 0, pine);
        },
        PI,
      );
  }
  for (let j = 0; j < 4; j++) {
    const x = 2339.519 + 24.961 * (j % 2),
      z = 1296.921 + 39.311 * Math.floor(j / 2);
    g.board(x, z, "portside", j > 1 ? 0 : PI, 5.139, marine, 2.138);
    g.guest(x + 3.714, z - 0.113, j > 1 ? 1.438 : 2.917);
    g.guest(x + 4.13, z + 1.279, 0.338);
  }
  palmRow(g, row);
  c.promenade(2230.547, 1345.339, 2511.731, 1345.339, 6.063);
  c.promenade(2228.411, 1365.867, 2334.991, 1365.867, 6.953);
  c.promenade(2370.18, 1365.867, 2509.686, 1365.867, 7.497);
  c.promenade(2233, 1280.166, 2513.441, 1280.166, 5.16);
  c.promenade(2352, 1273.761, 2352, 1369.627, 4.885);
  c.promenade(2421, 1273.155, 2421, 1371.761, 5.962);
  c.promenade(2511.119, 1281.236, 2511.119, 1343.516, 2.918);
}
export function portside(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  const tide = slips(g);
  const clock = clockTower(g, 2325.025, 1302.913);
  terminal(g);
  ticketGate(g);
  shopping(g);
  parade(g);
  g.finish();
  return (time: number, hour: number) => {
    tide(time);
    clock(hour);
  };
}
