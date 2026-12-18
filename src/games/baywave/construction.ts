import { person } from "./citizens";
import type { Parcel } from "./facades";
import { Kit, Fx } from "./kit";
import { smooth, TAU } from "./map";
import { raisedLetters } from "./raised-letters";
import { cream, iron, type Scenery } from "./scenery";
const yellow = 0xffa51e,
  black = 0x283446,
  white = 0xefece1,
  red = 0xe74826,
  zinc = 0x91a0a9;
const { PI, sin, cos } = Math;

function arm(k: Kit, length: number) {
  const heel = -6.482;
  for (const d of [-1, 1]) {
    const z = 0.682 * d;
    k.rod([heel, 0, z], [length, 0, z], 0.103, yellow, Fx.paint, 6);
    k.rod([heel, 1.312, z], [length, 1.312, z], 0.084, yellow, Fx.paint, 6);
    k.rod([0, 6.815, z * 0.493], [length * 0.869, 1.427, z], 0.049, black, Fx.paint, 5);
    k.rod([0, 6.815, z * 0.493], [heel, 1.427, z], 0.047, black, Fx.paint, 5);
    k.rod([0, 5.162, z * 0.811], [length * 0.491, 1.427, z], 0.037, black, Fx.paint, 5);
    const n = 16;
    for (let j = 0; j < n; j++) {
      const x = heel + ((length - heel) * j) / n;
      k.rod([x, j % 2 ? 1.312 : 0, z], [x + (length - heel) / n, j % 2 ? 0 : 1.312, z], 0.061, yellow, Fx.paint, 5);
      if (d === 1) k.box(x, 1.306, 0, 0.081, 0.081, 1.387, yellow, Fx.paint);
    }
    k.box(0, 4.189, z * 0.622, 0.166, 5.76, 0.155, yellow);
    if (d === 1)
      for (let j = 0; j < 6; j++)
        k.box(0, 1.756 + j * 0.928, 0, 0.086, 0.082, 1.264, yellow, Fx.paint, j % 2 ? 0.813 : -0.813);
    k.box(heel + 1.281, 0.724, z * 1.312, 3.775, 0.891, 0.093, cream);
    k.local(heel + 1.281, 0.732, z * 1.471, d === 1 ? 0 : PI, () =>
      raisedLetters(k, "HIBIKI", 0, 0, 0, 0.478, black, 1.132),
    );
  }
  k.box(0, 6.931, 0, 0.536, 0.223, 1.373, yellow);
  k.post(0, 7.061, 0, 0.144, 0.261, red, Fx.neon);
  k.oval(length, 0.679, 0, 0.317, 0.424, 0.334, red, Fx.neon);
  k.box(length, 0.671, 0, 0.199, 1.517, 1.446, yellow);
  for (let j = 0; j < 5; j++) k.box(heel + 0.206 + j * 0.548, -0.62, 0, 0.527, 1.702, 1.712, 0x817879, Fx.concrete);
  k.box(heel + 1.25, 0.083, 0, 3.312, 0.331, 1.914, yellow);
  k.box(0, -0.198, 0, 3.469, 0.356, 2.527, yellow);
  k.post(0, -0.923, 0, 0.861, 0.596, black, Fx.panel, 12, 1.161);
  k.box(1.059, -0.105, 1.574, 2.376, 0.446, 1.531, yellow);
  k.box(0.931, 0.771, 1.585, 2.038, 1.499, 1.363, 0x254a62, Fx.glass);
  k.box(0.882, 1.538, 1.597, 2.239, 0.181, 1.521, white);
  for (const x of [-0.113, 1.107, 1.922]) k.box(x, 0.768, 2.276, 0.117, 1.516, 0.088, yellow);
  k.box(1.963, 0.706, 1.597, 0.116, 1.548, 0.101, yellow);
  k.box(2.258, -0.296, 1.594, 0.103, 0.163, 1.076, 0xffcc61, Fx.lamp);
}
function packageFrame(k: Kit) {
  k.box(0, 0, 0, 0.728, 0.458, 0.79, yellow, Fx.panel);
  k.post(0, -0.348, 0, 0.103, 0.32, black, Fx.chrome, 6);
  for (const d of [-1, 1]) {
    k.box(0, 0.087, d * 0.403, 0.683, 0.132, 0.061, black);
    for (const v of [-1, 1]) k.rod([0, -0.277, 0], [1.419 * d, -1.798, 0.557 * v], 0.033, black, Fx.paint, 6);
    k.box(d * 1.419, -1.792, 0, 0.178, 0.132, 1.306, yellow);
    k.box(d * 1.419, -1.522, 0, 0.117, 0.476, 1.211, zinc, Fx.panel);
  }
  for (const z of [-0.326, 0.326]) {
    k.box(0, -1.731, z, 3.867, 0.092, 0.461, iron, Fx.chrome);
    k.box(0, -1.524, z, 3.867, 0.391, 0.087, red, Fx.paint);
    k.box(0, -1.349, z, 3.867, 0.099, 0.461, red, Fx.paint);
  }
}

export function crane(s: Scenery, q: Parcel) {
  const k = new Kit();
  const x = q.x - 0.245 * q.width * cos(q.angle) - 0.221 * q.depth * sin(q.angle),
    z = q.z - 0.221 * q.depth * cos(q.angle) + 0.245 * q.width * sin(q.angle);
  const h = q.y + 3.61 * q.floors + 12.94;
  const reach = q.width * 0.698;
  arm(k, reach);
  const rig = k.mesh(s.view.material);
  rig.position.set(x, h, z);
  k.box(0, -0.166, 0, 1.286, 0.373, 1.897, black);
  for (const v of [-1, 1]) {
    k.box(0, -0.133, v * 0.831, 1.293, 0.296, 0.173, yellow);
    k.rod([-0.423, 0.073, 0.831 * v], [0.423, 0.073, 0.831 * v], 0.168, black, Fx.chrome, 8);
  }
  const truck = k.mesh(s.view.material);
  rig.add(truck);
  for (const v of [-1, 1]) k.box(0, -0.5, 0.293 * v, 0.041, 1, 0.046, black);
  const cable = k.mesh(s.view.material);
  truck.add(cable);
  packageFrame(k);
  const cargo = k.mesh(s.view.material);
  truck.add(cargo);
  s.view.scene.add(rig);
  const phase = (q.seed % 17) * 0.569;
  const angle = (t: number) => q.angle - 0.614 + 0.356 * t;
  s.airspace.reserve(x, z, h + 7.611);
  for (let i = -4; i <= 9; i++)
    for (let j = -3; j <= 3; j++) {
      const length = (i * reach) / 9;
      s.airspace.reserve(x + length * cos(angle(j / 3)), z - length * sin(angle(j / 3)), h + 1.724);
    }
  return (time: number, hour: number) => {
    rig.visible = s.view.camera.position.distanceToSquared(rig.position) < 731 ** 2;
    if (!rig.visible) return;
    const day = smooth(6.14, 7.37, hour) * smooth(19.216, 17.83, hour);
    const t = time * 0.181 + phase;
    rig.rotation.y = angle(sin(t) * day);
    const extension = 0.592 + 0.241 * day * cos(t);
    truck.position.x = reach * extension;
    const length = 4.527 + 1.197 * day * cos(t * 2.74 - 0.693);
    cable.scale.y = length;
    cargo.position.y = -length;
    cargo.rotation.y = 0.111 * day * sin(t * 3.511);
  };
}

function blueprint(k: Kit, w: number, q: Parcel) {
  const title =
    q.zone === "campus"
      ? "UNION HALL"
      : q.zone === "brick"
        ? q.z < 0
          ? "AIR WORKS"
          : "OCEAN LOFTS"
        : q.x < 300
          ? "PIER POINT"
          : "IRIS TOWER";
  k.box(0, 1.334, 0.035, w, 1.718, 0.064, 0x134563, Fx.paint);
  k.box(0, 1.342, 0.069, w - 0.113, 1.593, 0.022, 0x206582, Fx.paint);
  for (const sign of [-1, 1]) {
    k.box(0, 1.336 + sign * 0.82, 0.081, w - 0.054, 0.053, 0.067, white);
    k.box(sign * (w / 2 - 0.04), 1.333, 0.081, 0.05, 1.652, 0.066, white);
  }
  const x = -w * 0.322;
  for (let j = 0; j < 5; j++) {
    const h = 0.542 + 0.116 * ((q.seed + 7 * j) % 6);
    const v = x + (j - 2) * 0.389;
    k.box(v, 0.61 + h * 0.5, 0.09, 0.327, h, 0.018, white);
    for (let r = 0; r < Math.floor(h / 0.155); r++) k.box(v, 0.707 + 0.155 * r, 0.106, 0.217, 0.052, 0.027, 0x318da3);
  }
  const char = Math.min(0.426, w * 0.049);
  raisedLetters(k, title, w * 0.111, 1.509, 0.098, char, cream, 0.987);
  raisedLetters(k, "HIBIKI BUILD", w * 0.112, 0.981, 0.099, char * 0.534, yellow, 1.253);
}
function hardHat(k: Kit, x: number) {
  k.local(x, 1.412, 0, 0, () => {
    k.box(0, 0, 0.05, 1.237, 1.126, 0.104, black);
    k.oval(0, 0.027, 0.112, 0.714, 0.688, 0.114, yellow, Fx.paint, 12, 7);
    k.box(0, -0.067, 0.188, 0.921, 0.122, 0.085, yellow);
    k.box(0, 0.183, 0.181, 0.087, 0.461, 0.069, cream);
    k.box(0, -0.351, 0.104, 0.974, 0.138, 0.116, red);
    for (let j = -3; j <= 3; j++) k.box(j * 0.126, -0.349, 0.181, 0.052, 0.161, 0.052, white, Fx.paint, 0, 0, -0.41);
  });
}
export function siteDetails(k: Kit, q: Parcel) {
  const { width: w, depth: d, floors } = q;
  const l = w * 0.741,
    b = d * 0.677;
  const h = floors * 3.61;
  for (let i = 0; i < 4; i++) {
    const width = i % 2 ? d : w;
    const front = (i % 2 ? w : d) * 0.5 - (i === 0 ? 0.587 : 0.086);
    k.local(0, 0, 0, (i * TAU) / 4, () => {
      k.local(0, 0, front, 0, () => {
        k.box(0, 0.256, 0, width, 0.421, 0.177, black, Fx.panel);
        for (let j = 0; j < 12; j++) {
          k.box(width * ((j + 0.5) / 12 - 0.5), 0.354, 0.117, width / 12 - 0.042, 0.127, 0.027, j % 2 ? yellow : black);
        }
        for (const v of [-1, 1]) {
          k.box(0.43 * width * v, 1.197, 0.038, 0.111, 2.4, 0.187, zinc, Fx.chrome);
          k.post(0.43 * width * v, 2.472, 0, 0.122, 0.127, black, Fx.paint, 7);
          k.oval(0.43 * width * v, 2.714, 0, 0.201, 0.279, 0.204, red, Fx.lamp, 7, 4);
        }
        if (i === 0) {
          k.box(0, 1.191, 0.027, 6.829, 2.379, 0.142, 0x425365, Fx.panel);
          for (let j = 0; j < 21; j++) k.box((j - 10) * 0.315, 1.181, 0.132, 0.038, 2.305, 0.039, zinc, Fx.chrome);
          k.box(0, 1.23, 0.198, 4.07, 0.684, 0.087, black);
          raisedLetters(k, "STAFF ONLY", 0, 1.228, 0.251, 0.31, yellow);
          for (const sign of [-1, 1]) hardHat(k, sign * 0.318 * w);
        } else {
          blueprint(k, width * 0.447, q);
          hardHat(k, -0.327 * width);
          k.box(width * 0.339, 1.341, 0.052, 2.304, 1.001, 0.056, white);
          k.box(width * 0.339, 1.342, 0.097, 0.624, 0.197, 0.048, 0x1c8358);
          k.box(width * 0.339, 1.342, 0.096, 0.198, 0.628, 0.051, 0x1c8358);
        }
      });
    });
  }
  for (let j = 0; j < 7; j++) {
    const x = (j - 3) * w * 0.15;
    k.local(x, 0.034, d / 2 - 0.157, 0, () => {
      k.box(0, 0.045, 0, 0.499, 0.093, 0.427, iron);
      k.post(0, 0.083, 0, 0.229, 0.827, 0xf14e25, Fx.paint, 6, 0.052);
      k.post(0, 0.458, 0, 0.161, 0.147, cream, Fx.paint, 6, 0.128);
      if (j !== 2 && j !== 3 && j < 6) k.box(w * 0.075, 0.816, 0, w * 0.15, 0.101, 0.11, 0xffba34);
    });
  }
  for (const [j, [x, y, z, a]] of [
    [-0.351 * l, h, 0.282 * b, 2.112],
    [0.041 * l, h, 0.221 * b, -2.397],
    [0.217 * l, h - 7.22, 0.313 * b, 3.29],
    [-0.121 * l, 3.61, 0.361 * b, 1.542],
  ].entries())
    k.local(x, y + 0.194, z, a, () => person(k, q.seed + j * 939, "stand", false, "crew"));
  for (let j = 0; j < 4; j++) {
    k.box(-0.16 * l, h + 0.252 + j * 0.21, 0.241 * b, 2.414, 0.188, 0.713, j % 2 ? zinc : cream, Fx.panel);
    k.post(0.284 * l, 3.788, (j - 2) * 1.027, 0.397, 1.118, j % 2 ? red : yellow, Fx.panel, 9);
  }
  const side = q.seed % 2 ? -1 : 1;
  for (let n = -2; n <= 2; n++)
    for (const e of [-1, 1]) {
      for (const p of [-0.154, 0.154])
        for (const t of [-0.154, 0.154])
          k.post(n * (l - 0.73) * 0.25 + p, h + 3.46, e * (b / 2 - 0.428) + t, 0.037, 0.631, red, Fx.chrome, 5);
    }
  const col = side * (l * 0.5 + 1.036);
  for (let j = 0; j <= floors; j++) {
    const y = j * 3.61;
    const direction = j % 2 ? -1 : 1;
    k.box(col - side * 0.323, y + 0.082, -direction * b * 0.331, 1.791, 0.183, b * 0.141, iron, Fx.panel);
    for (const z of [-b * 0.375, b * 0.375]) k.box(col + side * 0.65, y + 1.801, z, 0.113, 3.611, 0.111, zinc);
    if (j === floors) break;
    for (let i = 0; i < 16; i++) {
      const z = (i / 16 - 0.5) * b * 0.514 * direction;
      k.box(col, y + 0.358 + i * 0.2256, z, 1.276, 0.113, b * 0.039, zinc, Fx.panel);
    }
    for (const offset of [0.243, 1.211])
      k.rod(
        [col + side * 0.621, y + offset, -direction * b * 0.28],
        [col + side * 0.621, y + offset + 3.61, direction * b * 0.282],
        0.056,
        offset < 1 ? iron : yellow,
        Fx.paint,
        6,
      );
    for (const z of [-0.269, 0.27])
      k.post(col + side * 0.621, y + 0.164 + (z > 0 ? 3.61 : 0), direction * b * z, 0.047, 1.135, yellow, Fx.paint, 6);
  }
  for (const u of [-0.359, 0.362]) {
    k.box(l * u, 2.395, b * 0.534, 1.012, 0.276, 0.234, iron);
    k.front(l * u, 2.392, b * 0.534 + 0.126, 0.903, 0.176, 0xfff0c3, Fx.lamp);
  }
}
