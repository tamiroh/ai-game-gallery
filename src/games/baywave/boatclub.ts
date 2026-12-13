import { Fx, type Kit, type V, tone } from "./kit";
import { Grounds } from "./grounds";
import { cream, iron, wood, type Scenery } from "./scenery";
import { badge } from "./signs";
import { table, pergola, bollard, strings } from "./quayside";
import { TAU } from "./map";
import { pennant } from "./beach";
import { person } from "./citizens";
import { fanlight } from "./arcades";
import { drainPipe, notice } from "./architecture";

const brick = 0x9b4736,
  navy = 0x193756,
  green = 0x196258,
  cream2 = 0xf5ddad;
const red = 0xe14631,
  yellow = 0xfbb631;
const sea = 0x65cabb,
  mint = 0x4ab67e,
  bronze = 0xb47949;
const fleet = [cream, yellow, mint, red, navy, sea];
function scull(k: Kit, c: number) {
  const hull = (u: number, v: number): V => {
    const along = u * 2 - 1,
      q = Math.sqrt(1 - along ** 2);
    const a = Math.PI * (0.998 * v - 0.498);
    const bow = Math.pow(Math.abs(along), 4);
    return [0.397 * q * Math.sin(a), 0.232 * bow - 0.328 * q * Math.cos(a), 7.94 * along];
  };
  k.sheet(22, 9, hull, (u) => (u < 0.137 || u > 0.863 ? cream : c), Fx.paint);
  for (const v of [0, 1])
    for (let i = 0; i < 16; i++) k.rod(hull(i / 16, v), hull((i + 1) / 16, v), 0.031, wood, Fx.chrome, 5, 0.031, false);
  for (let n = 0; n < 5; n++) {
    const z = (n - 2) * 2.134;
    k.box(0, -0.082, z, 0.491, 0.092, 0.476, wood, Fx.deck);
    k.box(0, -0.174, z - 0.541, 0.427, 0.083, 0.221, navy);
    for (const side of [-1, 1]) {
      k.rod([side * 0.141, -0.184, z - 0.617], [side * 0.141, -0.184, z + 0.546], 0.017, cream, Fx.chrome, 5);
      k.rod([side * 0.3, -0.084, z + 0.311], [side * 0.61, 0.017, z], 0.018, iron, Fx.chrome, 5);
      k.rod([side * 0.31, -0.063, z - 0.376], [side * 0.61, 0.017, z], 0.018, iron, Fx.chrome, 5);
    }
  }
}
function rack(g: Grounds, x: number, z: number, c: number, count = 3, turn = false) {
  const yaw = turn ? Math.PI * 0.5 : 0;
  const h = 0.724 + 0.953 * (count - 1);
  g.solid(x, z, turn ? 16.114 : 1.286, turn ? 1.286 : 16.114, h + 0.354);
  g.draw((k) =>
    k.local(x, 0, z, yaw, () => {
      for (const side of [-1, 1]) {
        k.box(-0.497, h * 0.5, side * 4.061, 0.127, h + 0.298, 0.134, c, Fx.panel);
        k.box(0.042, 0.103, side * 4.061, 1.543, 0.204, 0.231, c);
        for (let i = 0; i < count; i++) k.box(0.071, 0.374 + 0.953 * i, side * 4.061, 1.293, 0.091, 0.135, cream);
      }
      for (let i = 0; i < count; i++) {
        const color = fleet[(Math.round(x) + i) % fleet.length];
        k.local(0.134, 0.72 + 0.953 * i, 0, 0, () => scull(k, color));
      }
    }),
  );
}
function shellHouse(g: Grounds, x: number, z: number, trim: number) {
  const w = 19.927,
    d = 32.671,
    y = 6.732,
    h = 5.113;
  const e = w * 0.5,
    f = d * 0.5;
  const slope = Math.atan2(h, e);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.flat(0, 0.059, 0, w, d, 0xb38562, Fx.deck);
      for (const sign of [-1, 1]) {
        k.box(sign * (e - 0.196), y * 0.5, 0, 0.392, y, d, brick, Fx.brick);
        k.box(sign * (e - 0.195), y - 0.129, 0, 0.621, 0.431, d + 0.483, cream2, Fx.stone);
        k.box(
          sign * (e + 0.237) * 0.5,
          y + h * 0.494,
          0,
          Math.hypot(h, e) + 0.984,
          0.313,
          d + 2.54,
          trim,
          Fx.roof,
          0,
          0,
          -sign * slope,
        );
        for (const v of [-1, 1]) {
          k.box(sign * 6.857, y * 0.5, v * f, 6.368, y, 0.62, brick, Fx.brick);
          k.box(sign * 3.799, y * 0.5, v * f, 0.459, y, 0.778, cream2, Fx.stone);
          k.box(sign * 9.692, y * 0.5, v * f, 0.549, y, 0.817, cream2, Fx.stone);
          k.box(
            sign * e * 0.5,
            y + h * 0.498,
            v * (f + 0.841),
            Math.hypot(h, e) + 1.447,
            0.37,
            0.317,
            cream,
            Fx.paint,
            0,
            0,
            -sign * slope,
          );
        }
      }
      k.box(0, y + h + 0.158, 0, 0.396, 0.363, d + 2.54, cream);
      for (const phi of [0, Math.PI]) {
        k.local(0, 0, 0, phi, () => {
          k.tri([-e, y, f], [e, y, f], [0, y + h, f], brick, Fx.brick);
          k.tri([e, y, f], [-e, y, f], [0, y + h, f], brick, Fx.brick);
          k.box(0, 5.807, f, w, 2.023, 0.643, brick, Fx.brick);
          k.box(0, 4.829, f, w, 0.371, 1.031, cream);
          k.box(0, y, f, w + 0.395, 0.391, 0.892, cream);
          k.box(0, 5.773, f + 0.347, 6.052, 1.596, 0.169, navy);
          badge(k, 0, 5.781, f + 0.452, 5.671, 1.429, trim === navy ? "college" : "sail");
          k.ring(0, 8.75, f + 0.151, 1.632, 0.162, cream, Fx.stone, 28);
          k.oval(0, 8.75, f + 0.062, 3.341, 3.341, 0.119, 0x5994a4, Fx.glass, 19, 9);
          for (let i = 0; i < 6; i++) {
            const a = (i * TAU) / 12;
            k.box(0, 8.75, f + 0.254, 0.099, 3.021, 0.089, cream, Fx.panel, 0, 0, a);
          }
          for (const s of [-1, 1]) {
            fanlight(k, s * 6.789, 0.746, f + 0.326, 3.93, 3.78, brick, cream, 0x5d909e, trim !== navy);
            k.box(s * 4.407, 2.454, f + 0.484, 0.157, 0.411, 0.252, 0xffce77, Fx.lamp);
          }
        });
      }
      for (let j = -2; j <= 2; j++) {
        const u = j * 6.238;
        k.box(0, 6.547, u, w, 0.186, 0.179, wood, Fx.deck);
        for (const s of [-1, 1]) {
          k.box(s * e * 0.5, 9.087, u, Math.hypot(e, h), 0.246, 0.261, cream, Fx.stone, 0, 0, -s * slope);
          k.rod([s * (e - 0.211), 6.511, u], [0, 9.864, u], 0.073, wood);
          k.post(s * (e - 0.455), 0, u, 0.183, y, wood);
        }
        k.box(0, 6.388, u, 4.191, 0.115, 0.341, 0xffde91, Fx.lamp);
      }
    }),
  );
  for (const s of [-1, 1]) {
    g.structure(x + s * (e - 0.363), z, 0.857, d, y + 0.93);
    for (const v of [-1, 1]) g.solid(x + s * 6.857, z + v * f, 6.576, 0.767, y);
    rack(g, x + s * 6.974, z, trim, 5);
    rack(g, x + s * 3.571, z, wood, 3);
    g.lamp(x, z + 13.71 * s, 15.612, 0xffc987, 0.658);
    g.lamp(x, z + 6.12 * s, 12.21, 0xffdcab, 0.469);
    for (const v of [-1, 1]) {
      g.detail(x + s * 9.159, z + v * f, 142, (k) => drainPipe(k, 0, 6.869), v < 0 ? Math.PI : 0);
    }
  }
  g.detail(x, z, 161, (k) => {
    for (let j = -5; j <= 5; j++) {
      for (const sign of [-1, 1]) {
        k.box(
          sign * (e + 0.496) * 0.5,
          y + h * 0.493 + 0.185,
          j * 3.369,
          Math.hypot(h, e) + 1.37,
          0.121,
          0.167,
          tone(trim, 1.34),
          Fx.chrome,
          0,
          0,
          -sign * slope,
        );
      }
    }
  });
}

function harborCafe(g: Grounds) {
  const x = 2471,
    z = -1217;
  g.structure(x, z, 18.544, 12.139, 11.79);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 5.141, 0, 18.543, 10.251, 12.139, 0xc56649, Fx.brick);
      k.box(0, 10.597, 0, 19.381, 0.941, 12.691, cream2, Fx.stone);
      k.box(0, 11.281, 0, 19.112, 0.519, 12.426, green, Fx.panel);
      for (let i = -2; i <= 2; i++) pennant(k, i * 4.202, 11.591, 4.721, i % 2 ? yellow : green);
      for (const phi of [0, Math.PI]) {
        k.local(0, 0, 0, phi, () => {
          for (let i = -2; i <= 2; i++)
            fanlight(k, i * 3.45, 5.927, 6.132, 2.483, 3.418, green, cream, 0x518689, i % 3 === 0);
          k.box(0, 5.131, 6.217, 18.739, 0.341, 0.984, cream2, Fx.stone);
        });
      }
      for (const s of [-1, 1])
        k.local(s * 9.281, 0, 0, s * Math.PI * 0.5, () => {
          k.front(0, 7.56, 0.016, 11.133, 4.511, 0x85cdca, Fx.window + 17, 3, 1);
          k.box(0, 3.151, 0.176, 11.229, 3.874, 0.294, navy);
          badge(k, 0, 3.192, 0.346, 10.951, 3.61, "college");
        });
      k.local(0, 2.34, -6.183, Math.PI, () => notice(k, 0, 0, 0.091, 5.31, 3.688, 3));
    }),
  );
  g.shop(x, z + 6.079, 17.531, 2, 0, green);
  for (let n = -1; n <= 1; n++) table(g, x + 5.692 * n, z + 12.173, n === 0 ? green : red);
  g.guest(x - 6.294, z + 8.736, 0.156);
}
function club(g: Grounds) {
  shellHouse(g, 2489, -1246, navy);
  shellHouse(g, 2510, -1246, green);
  harborCafe(g);
  rack(g, 2499.5, -1211, navy, 2, true);
  g.draw((k) => {
    k.flat(2499, 0.033, -1228, 97.911, 86.28, 0xc6b599, Fx.tile);
    k.flat(2489, 0.042, -1230, 6.414, 78.183, 0xbd935f, Fx.deck);
    k.flat(2510, 0.042, -1230, 6.414, 78.183, 0xbd935f, Fx.deck);
    k.flat(2536, 0.041, -1232, 6.417, 86.277, 0xca9262, Fx.deck);
  });
  for (const x of [2476.417, 2522.591]) {
    for (const z of [-1265.283, -1230.337, -1202.351]) {
      g.post(x, z, navy, 0xffe4a6, 5.643);
    }
  }
  g.board(2499.573, -1202.381, "sail", 0, 6.571, navy, 2.311);
  g.guest(2506.13, -1212.71, -1.131);
  g.guest(2507.19, -1212.123, 1.517);
  g.detail(2506.1, -1209.29, 129, (k) => {
    for (let j = 0; j < 7; j++) {
      const x = j * 0.142;
      k.rod([x, 0.121, -0.201], [x, 2.719, -1.27], 0.028, wood, Fx.paint, 6);
      k.oval(x, 0.284, -0.267, 0.124, 0.51, 0.114, red, Fx.paint, 8, 5, -0.373, 0, 0, 0.581);
    }
  });
  for (const x of [2464, 2527.4]) {
    for (let i = 0; i < 4; i++) {
      const z = -1260.23 + 8.264 * i;
      g.tree(x, z, 6.496 + i * 1.152, 0);
      if (i % 2 === 0) g.seat(x + 1.17, z, Math.PI * 0.5);
    }
    g.tree(x, -1196.721, 8.543, 1);
    g.planter(x, -1196.721, 5.211, 2.612, 0xb2835c, true);
  }
  g.s.city.promenade(2489, -1269.51, 2489, -1195.468, 4.26);
  g.s.city.promenade(2510, -1269.51, 2510, -1195.468, 4.19);
  g.s.city.promenade(2536, -1268.81, 2536, -1192.468, 4.511);
  g.s.flush(518);
}
function airStation(g: Grounds) {
  const x = 2794,
    z = -1238;
  const phi = -Math.PI * 0.5;
  g.draw((k) => {
    k.flat(2755, 0.026, -1232, 100.412, 84.521, 0xabacac, Fx.concrete);
    k.flat(2756, 0.036, -1197.227, 10.411, 29.489, 0xb8ae94, Fx.tile);
    k.flat(2756, 0.039, -1255.177, 8.789, 39.618, 0xb9976d, Fx.deck);
    for (const sign of [-1, 1]) {
      k.flat(2756 + sign * 18, 0.043, -1233, 0.177, 36.212, cream, Fx.marking);
      k.flat(2756, 0.043, -1233 + sign * 18, 36.212, 0.177, cream, Fx.marking);
      for (let i = 0; i < 4; i++) {
        k.local(2756 + 13.817 * sign, 0, -1208 + i * 2.631, 0, () => bollard(k, 0, 0, navy));
      }
    }
    k.local(x, 0, z, phi, () => {
      k.box(0, 4.841, 0, 35.66, 9.681, 19.88, 0x829aa1, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(d * 9.037, 11.173, 0, 18.795, 0.513, 21.707, navy, Fx.panel, 0, 0, -0.147 * d);
        k.tri([0, 9.682, 10.047], [d * 18.122, 9.682, 10.047], [0, 12.66, 10.047], navy);
        k.tri([0, 9.682, 10.047], [0, 12.66, 10.047], [d * 18.122, 9.682, 10.047], navy);
        k.box(d * 9.362, 4.341, 10.012, 16.024, 8.569, 0.181, cream, Fx.siding);
        k.box(d * 9.362, 6.522, 10.157, 15.61, 1.841, 0.176, navy, Fx.glass);
        k.box(0, 8.848, d * 10.004, 36.171, 0.813, 0.619, red, Fx.panel);
        k.post(d * 16.4, 9.464, 7.812, 0.114, 2.164, iron);
        k.oval(d * 16.4, 11.671, 7.812, 0.382, 0.447, 0.381, red, Fx.neon);
      }
      for (let j = -8; j <= 8; j++) {
        k.box(j * 2.113, 4.323, 10.267, 0.097, 8.376, 0.137, navy, Fx.panel);
        if (j % 3 === 0) k.box(j * 2.113, 8.325, 10.354, 2.73, 0.077, 0.057, 0xffeaaf, Fx.lamp);
      }
      k.box(0, 10.731, 10.317, 10.091, 2.916, 0.671, navy);
      badge(k, 0, 10.71, 10.671, 9.747, 2.636, "summit");
    });
  });
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) g.solid(2756 + 13.817 * s, -1208 + i * 2.631, 0.298, 0.293, 0.893);
  g.structure(x, z, 20.675, 35.818, 12.714);
  g.lamp(2781, -1236, 21.512, 0xffecb1, 0.783);
  g.lamp(2756, -1198, 16.1, 0xffc963, 0.617);
  const tower = 2722,
    cz = -1250;
  g.structure(tower, cz, 11.247, 11.216, 27.615);
  g.draw((k) =>
    k.local(tower, 0, cz, 0, () => {
      k.post(0, 0, 0, 5.78, 19.42, 0xddc49c, Fx.concrete, 10, 3.462);
      k.post(0, 18.113, 0, 4.729, 3.018, navy, Fx.panel, 10, 6.912);
      k.post(0, 21.131, 0, 7.435, 0.487, cream, Fx.panel, 10);
      k.post(0, 21.623, 0, 5.732, 3.471, 0x55a6c3, Fx.glass, 10, 6.669);
      for (let i = 0; i < 10; i++) {
        const a = (i * TAU) / 10;
        k.local(0, 0, 0, a, () => {
          k.rod([0, 21.613, 5.777], [0, 25.19, 6.738], 0.115, navy, Fx.paint, 7);
          k.box(0, 12.139, 4.441, 1.637, 9.322, 0.167, navy, Fx.glass, -0.115);
        });
      }
      k.post(0, 25.059, 0, 6.917, 0.296, red, Fx.lamp, 10);
      k.post(0, 25.354, 0, 7.347, 1.14, navy, Fx.panel, 10, 5.643);
      k.oval(1.781, 27.882, -0.71, 4.346, 4.731, 4.347, cream, Fx.paint, 13, 8);
      k.post(-2.41, 25.611, 0, 0.123, 11.411, red, Fx.chrome);
      k.post(-2.41, 37.043, 0, 0.227, 0.516, 0xff6638, Fx.neon);
      k.box(0, 2.156, 5.276, 4.869, 4.271, 0.964, navy, Fx.panel);
      k.box(0, 1.607, 5.818, 2.46, 3.074, 0.149, 0x78a3ac, Fx.glass);
      k.box(0, 3.309, 6.369, 5.713, 0.138, 1.94, cream);
      k.box(0, 3.21, 7.16, 5.408, 0.103, 0.11, 0xffffb9, Fx.lamp);
    }),
  );
  g.lamp(2722, -1242, 12.04, 0xffbe76, 0.617);
  g.board(2745, -1195, "vista", 0, 5.416, navy);
  g.guest(2779, -1234, -1.611);
  g.guest(2778.219, -1235.153, 1.263);
  g.guest(2741, -1203, 1.432);
  for (let i = 0; i < 4; i++) {
    g.tree(2715 + i * 6.362, -1197, 7.34 + i * 0.421, i % 2 ? 1 : 0);
    g.tree(2779 + i * 6.196, -1196, 7.61, 0);
  }
  g.planter(2724, -1197, 24.671, 2.172, 0x9f765e, true);
  g.planter(2788, -1196, 24.493, 2.113, 0x9f765e);
  pergola(g, 2724, -1209, 0, navy, 4);
  pergola(g, 2774, -1263, Math.PI, red, 4);
  for (const x of [2713, 2782]) g.post(x, -1222);
}

function boardwalk(g: Grounds) {
  g.draw((k) => {
    k.flat(2521.82, 0.049, -1275.548, 582.46, 8.783, 0xb5825e, Fx.deck);
    k.flat(2521.82, 0.061, -1271.312, 582.46, 0.179, 0xfbf1c1);
    for (let i = 0; i <= 90; i++) {
      const x = 2233.941 + i * 6.349;
      if (Math.abs(x - 2536) < 7.81) continue;
      k.post(x, 0.021, -1279.246, 0.182, 1.376, bronze, Fx.paint, 7, 0.142);
      k.post(x, 1.333, -1279.246, 0.168, 0.116, cream, Fx.lamp, 7);
      g.solid(x, -1279.246, 0.411, 0.383, 1.461);
      if (i === 90 || Math.abs(x + 6.349 - 2536) < 7.81) continue;
      for (const y of [0.36, 0.79, 1.186])
        k.rod([x, y, -1279.246], [x + 6.349, y, -1279.246], 0.046, navy, Fx.chrome, 5, 0.046, false);
    }
    strings(k, { x: 2529, z: -1264 }, { x: 2543, z: -1264 }, 6.487, 1.56, 0xffc855, true);
    for (const x of [2529, 2543]) {
      k.post(x, 0, -1264, 0.161, 6.772, navy);
      pennant(k, x, 6.772, -1264, red);
      g.solid(x, -1264, 0.353, 0.353, 7.093);
    }
  });
  g.s.city.promenade(2238, -1275.391, 2529, -1275.391, 3.527);
  g.s.city.promenade(2543, -1275.391, 2801, -1275.391, 3.575);
  for (let j = 0; j < 23; j++) {
    const x = 2242.82 + 24.91 * j;
    if (Math.abs(x - 2536) < 14) continue;
    g.post(x, -1272.488, navy, 0xffdaa8, 4.202);
    if (j % 2 === 1 && Math.abs(x - 2351) > 68) g.seat(x + 2.96, -1272.348, Math.PI);
  }
  for (const x of [2251, 2456, 2562, 2727, 2796]) g.guest(x, -1277.992, 0.121, 0.063);
  g.detail(2539, -1269, 91, (k) => k.local(0, 0.047, 0, -0.729, () => person(k, 63277, "stand")));
}
export function sailingClub(s: Scenery) {
  const g = new Grounds(s, 0, 0);
  club(g);
  airStation(g);
  boardwalk(g);
  g.finish();
}
