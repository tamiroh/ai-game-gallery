import { Kit, Fx, type V } from "./kit";
import { Grounds } from "./grounds";
import { cream, railColor } from "./scenery";
import { glazing } from "./glasshouse";
import { raisedLetters } from "./raised-letters";

const { PI, cos, sin } = Math;
const teal = 0x148697,
  deep = 0x1c3351,
  lamp = 0xffeab3,
  cool = 0xd6fbff,
  gilt = 0xc49158;
const arch = (n: number, z: number, lift = 0): V => [
  -7.894 * cos((n * PI) / 16),
  10.739 + 5.099 * sin((n * PI) / 16) + lift,
  z,
];

function vault(g: Grounds, panes: Kit) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      k.box(d * 14.461, 10.264, 0, 13.358, 1.21, 161.481, cream, Fx.panel);
      k.box(d * 14.483, 10.932, 0, 13.662, 0.363, 161.637, teal, Fx.roof);
      k.box(d * 14.649, 11.136, 0, 8.283, 0.112, 141.79, 0x174373, Fx.solar);
      k.box(d * 14.543, 9.522, 0, 9.316, 0.291, 157.382, 0xaa7652, Fx.woodgrain);
      k.box(d * 7.833, 10.121, 0, 0.607, 1.304, 159.968, deep);
      for (const x of [9.467, 17.64]) k.box(x * d, 9.323, 0, 0.146, 0.178, 157.353, lamp, Fx.lamp);
      for (let j = -9; j <= 9; j++) {
        k.box(d * 14.372, 9.227, j * 8.207, 11.682, 0.244, 0.145, cream);
        k.box(d * 14.252, 11.19, j * 8.207, 12.022, 0.284, 0.188, deep);
      }
    }
    for (let i = 0; i < 16; i++) {
      for (let j = 0; j < 4; j++) {
        const a = (j - 2) * 39.812,
          b = a + 39.812;
        panes.quad(arch(i, a), arch(i, b), arch(i + 1, b), arch(i + 1, a), 0xffffff, Fx.glass, 8, 1);
      }
      if (i % 2 === 0) k.rod(arch(i, -79.624), arch(i, 79.624), i === 8 ? 0.143 : 0.077, teal, Fx.panel, 6);
      for (let j = -8; j <= 8; j++) {
        const z = j * 9.953;
        k.rod(arch(i, z), arch(i + 1, z), 0.174, cream, Fx.panel, 7, 0.174, false);
        k.rod(arch(i, z, -0.827), arch(i + 1, z, -0.827), 0.097, deep, Fx.panel, 6, 0.097, false);
        k.rod(
          arch(i, z, i % 2 ? -0.827 : 0),
          arch(i + 1, z, i % 2 ? 0 : -0.827),
          0.064,
          gilt,
          Fx.chrome,
          5,
          0.064,
          false,
        );
        if ((i === 3 || i === 12) && j % 2 === 0)
          k.rod(arch(i, z, -0.96), arch(i + 1, z, -0.96), 0.055, lamp, Fx.lamp, 6);
      }
    }
    for (const side of [-1, 1]) {
      const z = side * 79.51;
      for (let j = 0; j < 16; j++) {
        const a = arch(j, z),
          b = arch(j + 1, z);
        panes.quad([a[0], 10.213, z], [b[0], 10.213, z], b, a, 0xffffff, Fx.glass, 1, 2);
        k.rod([a[0], 10.213, z], a, 0.081, deep, Fx.panel, 6);
      }
    }
  });
}

function curtainWall(g: Grounds, panes: Kit) {
  g.draw((k) => {
    for (const side of [-1, 1]) {
      const x = side * 18.634;
      for (const d of [-1, 1]) {
        const z = 45.364 * d;
        k.box(x, 0.367, z, 0.591, 0.714, 65.24, deep, Fx.panel);
        for (const y of [0.752, 3.776, 6.865, 9.459]) k.box(x, y, z, 0.304, 0.181, 65.218, teal, Fx.panel);
        for (let i = 0; i < 12; i++) {
          const a = d * (12.764 + i * 5.432),
            b = a + d * 5.432;
          panes.quad([x, 0.651, a], [x, 0.651, b], [x, 9.783, b], [x, 9.783, a], 0xffffff, Fx.glass, 2, 3);
          k.box(x, 4.742, a, 0.416, 9.481, 0.172, deep, Fx.panel);
          if (i % 2 === 0) {
            k.post(x, 0.041, a, 0.341, 9.773, railColor, Fx.chrome, 7);
            k.rod([x, 0.234, a], [x + side * 1.621, 9.739, a + d * 4.63], 0.142, cream, Fx.panel, 6);
            k.box(side * 20.11, 10.557, a, 0.235, 2.824, 0.246, teal);
          }
        }
        k.box(11.616 * d, 5.077, 78.444 * side, 15.211, 10.375, 1.94, cream, Fx.concrete);
        k.box(11.616 * d, 1.187, 78.444 * side, 15.11, 2.383, 2.232, teal, Fx.panel);
        k.box(11.567 * d, 5.982, 78.444 * side, 13.32, 5.708, 2.041, 0x5386a2, Fx.glass);
        for (let i = 0; i < 7; i++)
          k.box((5.123 + i * 2.176) * d, 5.941, 78.444 * side, 0.153, 5.788, 2.337, deep, Fx.panel);
      }
      k.box(0, 7.642, 78.444 * side, 8.23, 5.273, 1.94, cream, Fx.concrete);
      k.box(0, 4.936, 78.444 * side, 8.732, 0.538, 2.179, deep, Fx.panel);
      k.box(0, 4.608, 78.444 * side, 7.943, 0.133, 1.884, lamp, Fx.lamp);
      k.box(x, 8.538, 0, 0.443, 2.168, 25.558, teal, Fx.panel);
      for (const dir of [-1, 1]) {
        const z = dir * 12.764;
        k.post(x, 0.04, z, 0.474, 9.664, deep, Fx.panel, 10, 0.285);
        k.post(x, 0.12, z, 0.526, 0.926, teal, Fx.panel, 10, 0.444);
        k.box(x, 7.229, dir * 10.332, 0.514, 1.843, 4.796, deep);
        k.box(x, 6.341, dir * 10.332, 0.566, 0.087, 4.922, lamp, Fx.lamp);
      }
    }
  });
  for (const side of [-1, 1]) {
    const end = side * 78.444;
    g.lamp(0, end, 11, lamp, 0.783);
    for (const d of [-1, 1]) {
      g.solid(d * 11.616, end, 15.258, 2.212, 10.484);
      g.solid(d * 18.634, side * 45.364, 0.753, 65.348, 10.178);
      g.solid(d * 18.634, side * 12.764, 1, 1, 9.78);
    }
  }
}

function entrance(g: Grounds) {
  g.draw((k) => {
    k.flat(0, 0.063, 0, 39.304, 159.4, 0xccc9bb, Fx.tile);
    for (const d of [-1, 1]) {
      k.flat(d * 10.591, 0.081, 0, 1.855, 153.437, 0x719799, Fx.tile);
      k.flat(0, 0.088, d * 8.678, 38.922, 0.159, gilt, Fx.marking);
      for (const x of [2.53, 2.783, 9.464, 11.724])
        k.flat(d * x, 0.083, 0, 0.089, 154.99, x < 4 ? gilt : deep, Fx.marking);
      for (const z of [-4.732, 4.732]) k.flat(10.872 * d, 0.084, z, 16.191, 0.122, teal, Fx.marking);
      k.flat(18.631 * d, 0.076, 0, 3.083, 19.77, 0x37536e, Fx.wicker);
      for (let j = -13; j <= 13; j++) k.flat(18.631 * d, 0.084, j * 0.711, 2.977, 0.046, 0xaf917a);
      k.local(d * 18.833, 0, 0, (d * PI) / 2, () => {
        k.box(0, 9.614, 0.326, 33.812, 4.721, 0.726, deep, Fx.panel);
        k.box(0, 7.254, 0.326, 34.041, 0.28, 0.817, teal, Fx.lamp);
        k.box(0, 11.947, 0.326, 34.132, 0.277, 0.825, teal, Fx.lamp);
        k.box(0, 9.613, 1.723, 34.118, 4.895, 2.247, deep, Fx.panel);
        k.front(0, 9.671, 2.881, 19.791, 4.081, 0xffffff, Fx.directory + 2);
        k.box(0, 6.462, 1.982, 47.27, 0.379, 5.57, teal, Fx.panel);
        for (const v of [-1, 1]) {
          for (let j = 0; j < 3; j++)
            k.box(
              v * (13.031 - 0.412 * j),
              10.328 - j * 0.578,
              2.935,
              4.611 - 0.822 * j,
              0.326,
              0.317,
              j === 1 ? 0xff7736 : cool,
              Fx.lamp,
            );
          k.post(v * 20.162, 0.041, 3.033, 0.274, 6.443, railColor, Fx.chrome, 8);
          k.box(9.124 * v, 5.326, 4.212, 15.607, 2.311, 0.27, deep);
          k.front(9.124 * v, 5.326, 4.381, 15.311, 2.174, 0xffffff, Fx.directory + (v * d > 0 ? 1 : 15));
          k.box(9.124 * v, 4.161, 4.178, 15.932, 0.147, 0.43, cool, Fx.lamp);
          k.local(v * 9.124, 5.326, 4.043, PI, () => {
            k.front(0, 0, 0, 15.141, 2.136, 0xffffff, Fx.directory + (d === 1 ? 2 : 15));
          });
        }
      });
      for (let j = -11; j <= 11; j++)
        k.box(d * 20.781, 6.178, j * 1.898, 4.859, 0.122, 0.104, j % 3 ? cream : lamp, j % 3 ? Fx.panel : Fx.lamp);
    }
  });
  for (const d of [-1, 1]) {
    g.lamp(d * 18.286, 0, 15.132, cool, 0.589);
    for (const dir of [-1, 1]) {
      g.solid(d * 21.866, dir * 20.162, 0.574, 0.572, 6.43);
      g.lamp(d * 20.528, dir * 15.213, 14.78, lamp, 0.718);
    }
    g.detail(0, d * 78.44, 131, (k) => {
      const word = d === 1 ? "SOUTH APRON" : "NORTH APRON";
      for (const sign of [-1, 1])
        k.local(0, 0, 0, sign > 0 ? 0 : PI, () => {
          k.box(0, 5.996, 1.069, 8.113, 1.613, 0.227, deep);
          raisedLetters(k, word, 0, 5.989, 1.247, 0.611, lamp, 1.073, Fx.lamp);
          for (const side of [-1, 1]) {
            k.box(side * 3.961, 2.387, 0.936, 0.154, 4.732, 0.419, deep);
            k.box(side * 3.961, 1.316, 1.142, 0.163, 0.166, 0.091, 0xff9138);
          }
        });
    });
  }
}

export function skyportHall(g: Grounds) {
  const panes = new Kit();
  vault(g, panes);
  curtainWall(g, panes);
  entrance(g);
  g.s.city.footprints.push({ x: g.x, z: g.z, w: 38.4, d: 158 });
  g.s.flush(923);
  glazing(g, panes);
}
