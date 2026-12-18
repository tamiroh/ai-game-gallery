import { opalGardens } from "./opal-gardens";
import { swallows } from "./swallows";
import { opalRoof } from "./opal-roof";
import { opalShops } from "./opal-shops";
import { Grounds } from "./grounds";
import { Fx, type V } from "./kit";
import { walkway } from "./landscape";
import { type Scenery } from "./scenery";
import { opal } from "./map";

function arcadePaths(g: Grounds) {
  const shell = 0xead3ab,
    rose = 0xb5715e,
    opaline = 0x90b3ab;
  const lane = (points: number[][], w: number, c: number, y: number, fx = Fx.tile) => walkway(g.s, points, w, fx, c, y);
  const x = opal.x,
    z = opal.z;
  lane(
    [
      [380.997, z],
      [398.374, z],
      [418.317, z],
      [x, z],
      [456.344, z],
      [471.543, z],
    ],
    6.441,
    shell,
    0.061,
  );
  lane(
    [
      [471.543, z],
      [498.293, z],
    ],
    1.242,
    shell,
    0.066,
  );
  lane(
    [
      [434.097, -328.873],
      [434.131, -318.556],
      [x, -303.258],
      [x, -285.731],
      [x, z],
      [x, -238.417],
      [x, -224.388],
    ],
    5.417,
    shell,
    0.069,
  );
  lane(
    [
      [x, -224.388],
      [440.847, -224.497],
      [443.672, -226.281],
      [443.82, -236.417],
    ],
    3.148,
    opaline,
    0.047,
  );
  lane(
    [
      [x, -224.388],
      [418.554, -224.434],
      [412.395, -226.756],
    ],
    3.318,
    opaline,
    0.058,
  );
  lane(
    [
      [412.395, -239.784],
      [412.395, -196.448],
    ],
    2.369,
    shell,
    0.065,
  );
  lane(
    [
      [440.763, -224.497],
      [440.763, -196.63],
    ],
    0.887,
    shell,
    0.066,
  );
  lane(
    [
      [382.347, -237.91],
      [389.471, -237.812],
      [404.136, -238.273],
      [420.172, -237.221],
      [x, -236.474],
      [447.714, -236.281],
    ],
    3.04,
    rose,
    0.058,
    Fx.cobble,
  );
  lane(
    [
      [381.814, -291.423],
      [407.317, -289.528],
      [423.518, -287.21],
      [x, -287.492],
      [454.226, -288.693],
      [470.487, -290.782],
    ],
    3.479,
    rose,
    0.056,
    Fx.cobble,
  );
  lane(
    [
      [407.012, -328.555],
      [407.413, -300.818],
      [407.317, -289.528],
      [405.477, -276.672],
      [405.663, z],
      [405.828, -247.174],
      [404.136, -238.273],
    ],
    3.712,
    opaline,
    0.063,
  );
  lane(
    [
      [435.54, -303.117],
      [451.316, -299.774],
      [470.353, -301.36],
    ],
    3.418,
    opaline,
    0.059,
  );
  lane(
    [
      [471.781, -328.552],
      [471.239, -306.059],
      [470.487, -290.782],
      [468.677, -276.332],
      [470.283, z],
      [471.481, -247.276],
      [472.923, -229.719],
      [470.436, -195.995],
    ],
    3.972,
    opaline,
    0.062,
  );
  lane(
    [
      [461.343, -262.16],
      [461.593, -255.44],
      [462.345, -249.457],
      [471.331, -247.611],
    ],
    3.319,
    rose,
    0.053,
    Fx.cobble,
  );
  lane(
    [
      [389.184, -237.691],
      [385.464, -233.379],
      [385.284, -217.595],
      [384.281, -201.315],
      [380.978, -196.297],
    ],
    3.39,
    shell,
    0.063,
  );
  g.s.flush(446, false);
}
function tilework(g: Grounds) {
  const teal = 0x216462,
    cream = 0xe9cea6,
    green = 0x69aa9a,
    gold = 0xdca248,
    navy = 0x27405d,
    ruby = 0xbf5542;
  const { PI, cos, sin } = Math;
  g.draw((k) => {
    k.flat(0, 0.073, 0, 13.913, 44.757, 0xdfbd95, Fx.marble);
    k.flat(0, 0.074, 0, 44.772, 13.918, 0xdfbd95, Fx.marble);
    for (let j = 0; j < 4; j++)
      k.local(0, 0, 0, (PI * j) / 2, () => {
        for (const d of [-1, 1]) {
          k.flat(5.385 * d, 0.079, 14.567, 0.428, 15.611, navy);
          k.flat(5.391 * d, 0.08, 14.567, 0.228, 15.622, gold);
          k.flat(3.378 * d, 0.083, 14.593, 0.149, 15.567, teal);
          for (let i = 0; i < 13; i++) {
            const z = 7.329 + i * 1.211;
            k.box(d * 4.323, 0.079, z, 0.623, 0.013, 0.621, i % 2 === 0 ? teal : green, Fx.paint, 0, PI / 4);
            k.box(d * 4.323, 0.087, z, 0.347, 0.018, 0.344, gold, Fx.paint, 0, PI / 4);
          }
        }
        k.flat(0, 0.079, 14.567, 6.371, 15.617, cream, Fx.tile);
        k.flat(0, 0.084, 22.289, 12.868, 0.175, teal);
      });
    let y = 0.086;
    for (const [r, col] of [
      [7.169, navy],
      [6.991, gold],
      [6.871, teal],
      [6.131, ruby],
      [6.032, cream],
      [5.626, navy],
      [5.419, green],
      [4.918, teal],
    ]) {
      k.post(0, y, 0, r, 0.005, col, Fx.paint, 48);
      y += 0.004;
    }
    const point = (i: number, r: number, y: number): V => [sin((i * PI) / 12) * r, y, cos((i * PI) / 12) * r];
    for (let i = 0; i < 24; i++) {
      k.quad(
        point(i, 6.784, 0.111),
        point(i + 0.437, 6.462, 0.111),
        point(i, 6.187, 0.111),
        point(i - 0.437, 6.462, 0.111),
        i % 2 === 0 ? cream : gold,
      );
    }
    for (let i = 0; i < 24; i += 2) {
      const tip = i % 6 === 0 ? 5.781 : 4.894;
      k.tri(point(i, tip, 0.13), point(i + 1, 2.471, 0.13), point(i, 0.036, 0.13), cream);
      k.tri(point(i - 1, 2.471, 0.13), point(i, tip, 0.13), point(i, 0.036, 0.13), i % 6 === 0 ? ruby : gold);
      k.rod(point(i + 0.936, 2.587, 0.137), point(i, tip, 0.137), 0.029, navy, Fx.chrome, 5);
    }
    k.post(0, 0.125, 0, 1.696, 0.012, navy, Fx.paint, 24);
    k.post(0, 0.136, 0, 1.526, 0.008, gold, Fx.chrome, 24);
    k.post(0, 0.143, 0, 1.297, 0.005, ruby, Fx.marble, 24);
  });
}
export function opalGalleria(s: Scenery) {
  const g = new Grounds(s, opal.x, opal.z);
  arcadePaths(g);
  tilework(g);
  opalShops(g);
  opalRoof(g);
  opalGardens(s);
  const flock = swallows(g);
  g.finish(552);
  return flock;
}
