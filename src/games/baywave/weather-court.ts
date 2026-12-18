import { Fx, Kit, type V } from "./kit";
import { compass, spyglass } from "./beacon-quay";
import { iron, cream, railColor, type Scenery } from "./scenery";
import { TAU } from "./map";
import { Grounds } from "./grounds";
import { raisedLetters } from "./raised-letters";
import { valise } from "./apron";

const { sin, cos, PI } = Math;
const ink = 0x233954,
  blue = 0x196792,
  salt = 0xfaf5e9,
  orange = 0xff5622,
  brass = 0xf6ab39,
  sea = 0x178b95;

function station(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.057, 0, 12.84, 10.43, salt, Fx.marking);
    k.flat(0, 0.062, 0, 12.49, 10.11, 0x465563, Fx.concrete);
    k.flat(0, 0.072, 0, 11.71, 9.27, 0x92ac53, Fx.grass);
    for (const x of [-4.415, 4.415]) {
      for (let i = -4; i <= 4; i++) {
        k.flat(x, 0.082, 0.983 * i, 1.361, 0.942, 0xacb4bc, Fx.concrete);
      }
    }
    k.flat(0, 0.082, 0, 4.788, 3.631, 0xafb1ae, Fx.tile);
    for (let i = 0; i < 7; i++) k.flat(0, 0.09, (i - 3) * 0.568, 4.217, 0.048, cream, Fx.marking);
    for (let i = 0; i < 9; i++)
      k.post(0, 0.04 + i * 0.947, 0, 0.174 - i * 0.011, 0.948, i % 2 ? cream : orange, Fx.white, 9, 0.163 - i * 0.011);
    k.post(0, 0.093, 0, 0.636, 0.326, ink, Fx.panel, 12, 0.562);
    k.post(0, 0.382, 0, 0.397, 0.531, railColor, Fx.panel, 8, 0.24);
    k.post(0, 8.491, 0, 0.113, 0.243, orange, Fx.lamp, 9);
    k.post(0, 7.163, 0, 0.197, 0.792, ink, Fx.chrome, 12);
  });
  g.solid(0, 0, 1.106, 1.106, 8.664);
  for (const d of [-1, 1]) {
    g.planter(-3.379, d * 4.086, 3.264, 1.261, 0x8b94a4, true);
    g.planter(3.379, d * 4.086, 3.264, 1.261, 0x8b94a4, true);
  }
  g.detail(0, 0, 126, (k) => {
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8;
      k.post(0.451 * sin(a), 0.401, 0.451 * cos(a), 0.069, 0.095, brass, Fx.chrome, 6);
    }
    k.box(0.219, 1.546, 0, 0.392, 0.594, 0.344, ink, Fx.panel);
    k.front(0.219, 1.602, 0.181, 0.274, 0.187, 0x63ffe4, Fx.lamp);
    for (let i = 0; i < 4; i++) {
      const z = i * 0.057 - 0.09;
      k.rod([0.422, 1.271, z], [0.236, 0.637, z], 0.024, iron, Fx.paint, 5);
    }
  });
  g.solid(4.415, 0, 1.298, 1.271, 2.178);
  g.draw((k) => {
    for (const x of [3.939, 4.891])
      for (const z of [-0.459, 0.459]) k.box(x, 0.951, z, 0.081, 1.77, 0.081, salt, Fx.paint);
    k.box(4.415, 1.524, 0, 1.043, 0.862, 1.029, 0x8b99a1, Fx.panel);
    k.box(4.415, 1.975, 0, 1.464, 0.117, 1.39, salt);
    k.box(4.415, 2.108, 0, 1.357, 0.143, 1.245, salt, Fx.panel);
    k.box(4.415, 1.082, 0, 1.213, 0.125, 1.201, cream);
    k.post(-4.415, 0.081, 0, 0.116, 4.198, cream, Fx.paint, 8, 0.071);
    k.post(-4.415, 0.086, 0, 0.279, 0.848, ink, Fx.panel, 9, 0.191);
    k.post(-4.415, 3.762, 0, 0.186, 0.506, orange, Fx.chrome, 8);
  });
  g.solid(-4.415, 0, 0.522, 0.522, 4.321);
  g.detail(4.415, 0, 120, (k) => {
    for (let i = 0; i < 4; i++)
      k.local(0, 0, 0, (i * PI) / 2, () => {
        for (let j = 0; j < 9; j++) k.box(0, 1.169 + 0.088 * j, 0.562, 1.104, 0.064, 0.113, salt, Fx.paint, 0.69);
        for (const d of [-1, 1]) k.box(d * 0.533, 1.518, 0.532, 0.083, 0.814, 0.081, salt);
        k.rod([-0.463, 0.261, 0.46], [0.463, 1.052, 0.46], 0.031, salt, Fx.white, 6);
      });
    k.box(0.611, 1.551, 0, 0.094, 0.291, 0.231, brass);
  });
  const cone = new Kit();
  const hem = (u: number, v: number): V => {
    const a = v * TAU,
      r = 0.648 - 0.373 * u + 0.009 * sin(a * 11);
    return [1.171 + u * 4.98, r * sin(a) - 0.313 * u - 0.641 * u * u, r * cos(a)];
  };
  for (let i = 0; i < 16; i++) {
    const a = i / 16;
    cone.rod(hem(0, a), hem(0, a + 0.0625), 0.034, salt, Fx.panel, 6, 0.034, false);
    if (i % 4 === 0) cone.rod([0, 0, 0], hem(0, a), 0.021, iron, Fx.paint, 5);
  }
  for (let i = 0; i < 5; i++)
    cone.sheet(
      6,
      18,
      (u, v) => hem((u + i) / 5, v),
      () => (i % 2 ? salt : orange),
      Fx.flag,
      2,
      0.2,
      1,
      i * 0.2,
    );
  const sock = g.s.view.mesh(cone);
  sock.position.set(g.x, 7.571, g.z);
  const kit = new Kit();
  kit.post(0, -0.078, 0, 0.11, 0.281, railColor, Fx.chrome, 8);
  for (let i = 0; i < 3; i++)
    kit.local(0, 0, 0, (i * TAU) / 3, () => {
      kit.rod([0, 0, 0], [0.739, 0, 0], 0.046, iron, Fx.panel, 6);
      kit.sheet(
        5,
        12,
        (u, v) => {
          const a = PI * u * 0.5,
            b = TAU * v;
          return [0.74 + 0.234 * sin(a) * cos(b), 0.234 * sin(a) * sin(b), -0.274 * cos(a)];
        },
        () => brass,
        Fx.chrome,
      );
    });
  const cups = g.s.view.mesh(kit);
  cups.position.set(g.x - 4.415, 4.321, g.z);
  g.guest(5.645, 1.373, 0.618);
  g.post(-5.697, 4.547, ink, 0xffe4bc, 3.257);
  g.lamp(4.225, 2.544, 11.983, 0xffddb1, 0.584);
  g.finish(417);
  return (time: number) => {
    const near = g.s.view.camera.position.distanceToSquared(sock.position) < 412 ** 2;
    sock.visible = cups.visible = near;
    if (!near) return;
    const storm = g.s.view.light.wet.value;
    sock.rotation.set(
      0,
      0.413 + 0.336 * sin(0.44 * time) + 0.139 * cos(1.347 * time),
      0.123 * storm - 0.078 + 0.074 * sin(2.677 * time) + 0.119 * sin(0.719 * time),
      "YXZ",
    );
    cups.rotation.y = time * 3.7 - 1.26 * cos(0.719 * time) - 0.169 * cos(2.677 * time);
  };
}

function shelter(g: Grounds) {
  const fabric = (u: number, v: number): V => {
    const curved = sin(v * PI);
    return [
      (u - 0.5) * 5.81,
      3.35 + 0.636 * u + 0.603 * curved - 0.576 * sin(u * PI) + 0.089 * (1 - u) * curved,
      (v - 0.5) * 4.157,
    ];
  };
  g.draw((k) => {
    k.flat(0, 0.053, 0, 6.531, 13.451, 0xc5b99c, Fx.tile);
    for (const x of [-3.323, 3.323]) {
      k.flat(x, 0.067, 0, 0.112, 13.502, sea, Fx.marking);
      k.flat(x * 1.069, 0.068, 0, 0.203, 13.502, cream, Fx.marking);
    }
    for (let j = -1; j <= 1; j++)
      k.local(0, 0, 4.157 * j, 0, () => {
        k.sheet(9, 12, fabric, () => (j ? sea : salt), Fx.white);
        for (const u of [0, 1]) {
          for (let i = 0; i < 12; i++)
            k.rod(fabric(u, i / 12), fabric(u, (i + 1) / 12), 0.067, cream, Fx.panel, 6, 0.067, false);
        }
        k.box(-2.363, 2.691, 0, 0.252, 0.261, 2.371, ink, Fx.panel);
        k.box(-2.354, 2.557, 0, 0.221, 0.076, 2.316, 0xfff3c1, Fx.lamp);
      });
    for (let i = -1.5; i < 1.6; i++)
      k.local(0, 0, 4.157 * i, 0, () => {
        k.post(-2.354, 0.024, 0, 0.127, 3.149, ink, Fx.panel, 9, 0.099);
        k.post(-2.354, 0.039, 0, 0.277, 0.483, 0x919ca3, Fx.panel, 9, 0.236);
        k.rod([-2.354, 1.377, 0], [-0.137, 3.047, 0], 0.102, railColor, Fx.panel, 7);
        k.rod([-2.354, 1.737, 0], [-2.881, 3.373, 0], 0.073, salt, Fx.panel, 6);
        const rib = (j: number): V => {
          const [x, y] = fabric(j / 9, 0);
          return [x, y, 0];
        };
        for (let j = 0; j < 9; j++) k.rod(rib(j), rib(j + 1), 0.076, cream, Fx.panel, 6, 0.076, false);
        k.rod([-2.361, 2.941, 0], [1.814, 3.392, 0], 0.096, ink, Fx.paint, 7);
        k.post(2.883, 3.823, 0, 0.089, 0.218, 0xffdf76, Fx.lamp, 7);
      });
    k.box(-2.357, 2.829, 0, 0.303, 0.223, 12.684, ink, Fx.panel);
    k.box(-2.978, 2.762, 0, 0.228, 0.797, 6.861, blue, Fx.paint);
    for (const d of [-1, 1]) k.box(-2.711, 2.801, d * 2.078, 0.629, 0.157, 0.151, iron, Fx.panel);
  });
  for (let i = -1.5; i < 1.6; i++) g.solid(-2.354, i * 4.157, 0.477, 0.477, 3.235);
  for (let i = -1; i <= 1; i++) {
    const z = 4.157 * i;
    g.seat(-0.937, z, PI / 2);
    g.lamp(-0.701, z, 6.39, 0xffe6ba, 0.574);
    if (i < 1) g.sitter(-0.924, z + (i ? -0.334 : 0.209), PI / 2);
  }
  for (const side of [-1, 1]) {
    g.planter(-2.337, 4.085 * side, 1.142, 2.798, 0x718993, true);
    g.detail(5.677, side * 4.976, 126, spyglass, -PI / 2 + side * 0.315);
    g.solid(5.677, side * 4.976, 0.704, 0.69, 1.745);
  }
  g.detail(
    -3.099,
    0,
    103,
    (k) => raisedLetters(k, "FLIGHT VIEW", 0, 2.777, 0.029, 0.399, salt, 1.281, Fx.lamp),
    -PI / 2,
  );
  g.guest(4.403, 1.287, -1.397, 0.033, "camera");
  g.guest(4.984, 2.514, -1.224, 0.03, "admire");
  g.detail(
    -0.547,
    1.714,
    79,
    (k) => {
      valise(k, 0, 0.054, 0, 2);
      valise(k, 0, 0.395, 0, 3);
    },
    0.517,
  );
  g.solid(-0.547, 1.714, 0.684, 0.591, 0.666);
  g.finish(324);
}

function paving(g: Grounds) {
  g.draw((k) => {
    compass(k, 0, 0, 5.147, 0.092);
    for (const d of [-1, 1]) {
      k.flat(2.687 * d, 0.07, 9.918, 0.129, 11.156, blue, Fx.marking);
      k.flat(2.431 * d, 0.072, 9.918, 0.102, 11.021, cream, Fx.marking);
      k.flat(9 + 2.687 * d, 0.072, -16.393, 0.133, 8.269, blue, Fx.marking);
      k.flat(9 + 2.431 * d, 0.073, -16.393, 0.101, 8.311, salt, Fx.marking);
      for (const [a, c, w] of [
        [2.687, blue, 0.129],
        [2.431, salt, 0.102],
      ]) {
        k.local(4.5 + d * a, 0, -8.327, -0.833, () => k.flat(0, 0.073, 0, w, 12.241, c, Fx.marking));
      }
    }
    for (const z of [6.611, 10.586, 13.662]) {
      for (const d of [-1, 1])
        k.local(d * 0.635, 0, z, 0.989 * d, () => k.flat(0, 0.087, 0, 0.183, 1.632, brass, Fx.marking));
    }
  });
  g.planter(-8.295, 10.097, 7.319, 1.612, 0x949298, true);
  g.seat(-9.972, 8.529, PI);
  g.seat(-6.447, 8.529, PI);
  g.sitter(-6.281, 8.494, PI);
  g.post(-12.721, 9.931, ink, 0xffd389, 3.57);
  g.post(-3.874, 9.931, ink, 0xffd389, 3.57);
  g.planter(9.197, 10.196, 8.973, 1.611, 0x91959a, true);
  g.seat(6.852, 8.528, PI);
  g.seat(11.635, 8.528, PI);
  g.guest(13.186, 8.215, -0.279);
  g.post(4.015, 10.193, ink, 0xffd389, 3.57);
  g.post(14.427, 10.193, ink, 0xffd389, 3.57);
  g.finish(381);
}
export function weatherCourt(s: Scenery) {
  paving(new Grounds(s, 845, -382));
  shelter(new Grounds(s, 860.554, -385.128));
  return station(new Grounds(s, 833, -395.252));
}
