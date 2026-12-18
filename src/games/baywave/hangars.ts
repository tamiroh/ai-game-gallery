import { airMuseum } from "./air-museum";
import { aircraft } from "./mail-plane";
import { postalHall } from "./postal-hall";
import { freightBay, receiving } from "./ground-crew";
import { jetWorks } from "./jet-works";
import { Grounds } from "./grounds";
import { Fx, tone, type Kit } from "./kit";
import { cream, iron, railColor, type Scenery } from "./scenery";
import { raisedLetters } from "./raised-letters";

const { PI, hypot, atan2 } = Math;
const crown = 0x233553,
  metal = 0xb6c3c8,
  ivory = 0xefe4c7,
  lamp = 0xffda94,
  amber = 0xf6a526;
const plans = [
  [0x457686, "SEABIRD", 11.682, 2.46],
  [0xad5c37, "AIR FREIGHT", 8.879, 5.93],
  [0x395679, "SEABIRD", 10.647, 3.97],
  [0x2e7d84, "SKYPORT", 9.67, 4.2],
  [0xc74e41, "AIR MAIL", 11.749, 4.251],
  [0x2e7d84, "SKYPORT", 10.632, 3.24],
  [0x395679, "SEABIRD", 9.243, 2.783],
  [0xab4535, "AIR MUSEUM", 10.31, 6.84],
  [0, "", 0, 0],
  [0x287195, "JET WORKS", 13.394, 5.371],
  [0x456a59, "SKYPORT", 9.531, 4.357],
] as const;

function roof(g: Grounds, j: number, open: boolean) {
  const [trim, , h, rise] = plans[j],
    w = 32.861;
  const round = open || j === 3,
    panels = round ? 14 : 2;
  const section = (i: number) => {
    const u = (2 * i) / panels - 1;
    return { z: u * 26.209, y: h + rise * (1 - (round ? u * u : Math.abs(u))) };
  };
  g.draw((k) => {
    for (let i = 0; i < panels; i++) {
      const a = section(i),
        b = section(i + 1);
      const tilt = -atan2(b.y - a.y, b.z - a.z),
        y = (a.y + b.y) / 2,
        z = (a.z + b.z) / 2;
      const length = hypot(a.z - b.z, a.y - b.y);
      k.box(
        0,
        y + 0.186,
        z,
        w,
        0.41,
        length + 0.073,
        i % 5 === 0 && round ? tone(trim, 1.146) : tone(trim, 0.889),
        Fx.roof,
        tilt,
      );
      for (const d of [-1, 1]) {
        k.box(d * 16.341, y + 0.164, z, 0.447, 0.631, length + 0.138, trim, Fx.panel, tilt);
        k.local(d * 15.677, 0, 0, (d * PI) / 2, () => {
          const left = d === 1 ? b : a,
            right = d === 1 ? a : b;
          const u = -left.z * d,
            v = -right.z * d;
          k.quad(
            [u, h - 0.172, 0],
            [v, h - 0.172, 0],
            [v, right.y + 0.149, 0],
            [u, left.y + 0.149, 0],
            j === 7 ? ivory : metal,
            Fx.panel,
            (v - u) * 0.331,
            2,
          );
          if (open)
            k.quad(
              [v, h - 0.172, -0.049],
              [u, h - 0.172, -0.049],
              [u, left.y + 0.149, -0.049],
              [v, right.y + 0.149, -0.049],
              railColor,
              Fx.panel,
              1,
              2,
            );
        });
      }
      if (round) {
        if (i === 4 || i === 9) k.box(0, y + 0.414, z, 26.883, 0.129, length - 0.319, 0x578199, Fx.glass, tilt);
      } else {
        k.box(0, y + 0.299, z, 24.919, 0.328, 15.512, j % 2 ? 0xa9b7bf : 0x273858, j % 2 ? Fx.siding : Fx.solar, tilt);
      }
    }
    for (const d of [-1, 1]) {
      k.box(
        0,
        h * 0.5,
        d * 25.626,
        31.634,
        h + 0.223,
        0.485,
        j === 7 ? 0xb6674d : metal,
        j === 7 ? Fx.brick : Fx.panel,
      );
      k.box(0, h - 1.953, d * 25.652, 30.985, 2.388, 0.655, 0x477292, Fx.glass);
      k.box(0, 1.227, d * 25.628, 31.583, 2.447, 0.648, trim, Fx.panel);
      k.box(0, 2.435, d * 25.655, 31.873, 0.264, 0.695, ivory);
      k.box(0, h - 3.156, d * 25.601, 31.671, 0.296, 1.103, trim, Fx.panel);
      for (let i = -3; i <= 3; i++) k.box(i * 5.107, h * 0.5, d * 25.598, 0.467, h + 0.211, 1.144, trim, Fx.panel);
      k.box(0, h + 0.16, d * 26.178, 32.84, 0.701, 0.357, trim, Fx.panel);
      if (!round) {
        const x = 7.728 * d;
        k.box(x, h + rise + 0.306, 0, 4.714, 1.274, 4.669, railColor, Fx.panel);
        k.box(x, h + rise + 0.948, 0, 4.911, 0.215, 4.811, metal);
        for (const side of [-1, 1]) k.flat(x + side * 1.071, h + rise + 1.065, 0, 1.877, 1.882, iron, Fx.fan);
      }
    }
    if (round) {
      k.box(0, h + rise + 0.577, 0, 29.931, 1.199, 3.433, 0x456d8b, Fx.glass);
      k.box(0, h + rise + 1.242, 0, 30.862, 0.363, 4.284, trim, Fx.panel);
      for (const d of [-1, 1]) k.post(d * 13.117, h + rise + 1.42, 0, 0.198, 0.313, 0xff4541, Fx.lamp, 7);
    }
  });
  g.detail(0, 0, 121, (k) => {
    for (const d of [-1, 1]) {
      for (let i = -6; i <= 6; i++) k.box(i * 2.566, h - 1.861, d * 25.676, 0.095, 2.514, 0.764, ivory);
      for (const a of [-1, 1]) {
        k.post(a * 14.416, 0, d * 26.123, 0.103, h + 0.099, railColor, Fx.chrome);
        k.box(a * 8.211, 3.669, d * 25.982, 3.338, 0.295, 0.436, crown);
        k.box(a * 8.211, 3.501, d * 26.023, 2.881, 0.094, 0.386, lamp, Fx.lamp);
      }
      k.local(0, 0, d * 25.94, d < 0 ? PI : 0, () => {
        k.box(0, 1.422, 0.082, 2.671, 2.859, 0.186, iron, Fx.panel);
        k.box(0, 1.37, 0.191, 2.442, 2.742, 0.112, tone(trim, 0.779), Fx.panel);
        for (const sign of [-1, 1]) {
          k.front(sign * 0.599, 1.877, 0.254, 0.632, 0.915, 0x628a9d, Fx.glass);
          k.box(sign * 0.086, 1.144, 0.297, 0.071, 0.643, 0.163, metal, Fx.chrome);
        }
        k.box(0, 3.051, 0.243, 3.377, 0.237, 1.059, trim);
      });
    }
  });
}

function stencil(k: Kit, j: number, x: number, y: number, z: number) {
  const segments = ["012345", "12", "01643", "01623", "5612", "05623", "056234", "012", "0123456", "056123"];
  k.box(x, y, z, 4.832, 4.094, 0.14, crown, Fx.panel);
  for (const d of [-1, 1]) {
    const u = x + d * 0.967;
    const digit = d > 0 ? (j + 1) % 10 : Math.floor((j + 1) / 10);
    for (const c of segments[digit]) {
      const n = Number(c);
      if (n % 3 === 0) k.front(u, y + (n === 6 ? 0 : n === 0 ? 1 : -1) * 1.321, z + 0.112, 1.453, 0.197, lamp, Fx.lamp);
      else
        k.front(
          u + (n < 3 ? 0.663 : -0.663),
          y + (n === 1 || n === 5 ? 0.667 : -0.667),
          z + 0.109,
          0.184,
          1.338,
          lamp,
          Fx.lamp,
        );
    }
  }
}

function doors(g: Grounds, j: number, open: boolean) {
  const [trim, name, h] = plans[j],
    gap = open ? 14.147 : 0;
  const frame = j === 7 ? 0xac6c51 : metal;
  const brand = j === 1 ? Fx.island + 5 : Fx.directory + (name === "SKYPORT" || j === 4 ? 2 : 12);
  for (const d of [-1, 1]) {
    const a = (d * PI) / 2;
    g.draw((k) =>
      k.local(d * 15.624, 0, 0, a, () => {
        k.box(0, h - 0.527, 0, 51.831, 1.127, 0.477, trim, Fx.panel);
        k.box(0, h - 0.986, 0.278, 51.689, 0.33, 1.136, crown, Fx.panel);
        for (const side of [-1, 1]) {
          const wing = side * 22.917;
          k.box(wing, h * 0.5, 0, 5.854, h, 0.436, frame, j === 7 ? Fx.brick : Fx.siding);
          k.box(wing, 1.249, 0.024, 5.937, 2.501, 0.604, trim, Fx.panel);
          k.box(wing, h - 1.701, 0.072, 5.891, 2.295, 0.447, trim, Fx.panel);
          k.box(side * 20.13, (h - 0.59) * 0.5, 0.177, 0.678, h - 0.59, 0.896, crown, Fx.panel);
          const center = side * (19.991 + gap) * 0.5;
          k.box(center, (h - 1) * 0.5, 0, 19.998 - gap, h - 1, 0.427, j === 7 ? 0x88362f : 0x8596a2, Fx.panel);
          k.box(center, h - 3.368, 0.062, 19.948 - gap, 2.031, 0.411, 0x385676, Fx.glass);
          k.box(center, 1.712, 0.093, 19.971 - gap, 0.612, 0.358, trim);
          k.box(center, 1.302, 0.132, 19.97 - gap, 0.131, 0.333, ivory);
          const panels = open ? 2 : 5;
          for (let i = 0; i <= panels; i++) {
            const u = side * (gap + ((19.882 - gap) * i) / panels);
            k.box(u, (h - 1.149) * 0.5, 0.021, 0.166, h - 1.143, 0.687, tone(trim, 0.726), Fx.panel);
          }
          k.box(side * 17.681, h - 1.198, 0.441, 3.579, 0.162, 0.451, lamp, Fx.lamp);
          if (open) {
            k.box(side * gap, (h - 1.252) * 0.5, 0, 0.36, h - 1.241, 0.742, amber, Fx.panel);
            k.box(side * gap, 1.623, 0.007, 0.397, 3.251, 0.768, amber, Fx.chevron);
          }
        }
        k.box(0, h + 0.883, 0.251, 16.153, 2.658, 0.689, crown, Fx.panel);
        if (!open) k.front(0, h + 0.958, 0.621, 15.759, 2.349, 0xffffff, brand);
        k.box(0, h - 0.561, 0.44, 15.972, 0.117, 0.197, lamp, Fx.lamp);
      }),
    );
    g.detail(
      d * 15.624,
      0,
      197,
      (k) => {
        if (open) raisedLetters(k, name, 0, h + 0.91, 0.65, 1.259, lamp, 1.047, Fx.lamp);
        for (const side of [-1, 1]) {
          if (side === 1) stencil(k, j, 22.837, h * 0.49, 0.282);
          else {
            k.box(-22.962, 1.572, 0.337, 2.381, 3.137, 0.241, iron, Fx.panel);
            k.box(-22.962, 1.539, 0.485, 2.082, 3.041, 0.124, trim, Fx.panel);
            k.box(-22.921, 1.96, 0.589, 1.319, 1.092, 0.143, 0x2d5168, Fx.glass);
            k.box(-23.822, 1.091, 0.647, 0.147, 0.406, 0.137, railColor, Fx.chrome);
            k.box(-22.964, 3.533, 0.326, 3.651, 0.313, 1.218, trim);
            k.front(-22.967, 4.65, 0.389, 4.831, 1.744, 0xffffff, brand);
          }
          k.box(side * 15.278, 0.341, 0.291, 3.211, 0.143, 0.184, metal, Fx.chrome);
          k.box(side * 15.177, 4.111, 0.317, 1.982, 0.837, 0.113, cream, Fx.panel);
          k.front(side * 15.177, 4.111, 0.394, 1.856, 0.769, 0xffffff, brand);
          for (let i = 0; i < 4; i++)
            k.box(
              side * 17.577 + (0.5 - i / 3) * 2.31,
              1.846,
              0.328,
              0.192,
              1.629,
              0.144,
              lamp,
              Fx.panel,
              0,
              0,
              -side * 0.569,
            );
        }
      },
      a,
    );
    for (const sign of [-1, 1]) g.lamp(d * 16.73, sign * 17.26, 13.763, lamp, 0.478);
    if (open) {
      for (const side of [-1, 1]) g.solid(d * 15.681, side * 19.986, 0.956, 12.101, h);
      g.structure(0, d * 25.687, 30.665, 0.888, h + 0.367);
    }
  }
  if (!open) g.structure(0, 0, 32.103, 52.242, h + 1.92);
}

function ribs(g: Grounds, j: number) {
  const [trim, , h, rise] = plans[j];
  const y = (z: number) => h + rise * (1 - (z / 26.209) ** 2);
  g.draw((k) => {
    k.flat(0, 0.056, 0, 31.621, 51.298, j === 7 ? 0xba8161 : 0x929699, j === 7 ? Fx.deck : Fx.concrete);
    const c = j === 7 ? 0x732e28 : amber;
    for (const d of [-1, 1]) {
      k.flat(0, 0.067, d * 12.377, 32.707, 0.166, c);
      k.flat(0, 0.069, d * 12.719, 32.707, 0.089, cream);
      k.flat(d * 11.938, 0.071, 0, 0.145, 46.919, cream);
      k.box(0, 4.678, d * 25.319, 30.411, 1.266, 0.284, trim, Fx.panel);
      k.box(0, 4.049, d * 25.28, 30.443, 0.141, 0.373, cream, Fx.panel);
      if (j !== 4 && (j !== 7 || d < 0))
        k.local(0, 4.648, d * 24.292, d === 1 ? PI : 0, () => {
          k.box(0, 0, 0, 8.295, 2.127, 0.383, crown, Fx.panel);
          k.front(0, 0, 0.213, 7.911, 1.811, 0xffffff, j === 1 ? Fx.island + 5 : Fx.directory + 12);
          k.box(0, 1.117, 0.079, 8.293, 0.167, 0.511, lamp, Fx.lamp);
        });
      for (const x of [-10.485, 0, 10.485]) {
        if (j === 4 && d === 1 && x === 0) continue;
        const z = d * 8.476;
        k.box(x, h - 0.422, z, 2.668, 0.271, 1.375, crown, Fx.panel);
        k.box(x, h - 0.587, z, 2.443, 0.111, 1.184, lamp, Fx.lamp);
        for (const side of [-1, 1]) k.post(x + side * 0.962, h - 0.347, z, 0.047, rise * 0.888, iron, Fx.chrome, 6);
      }
    }
    for (let i = -2; i <= 2; i++) {
      const x = i * 6.96;
      for (const d of [-1, 1]) {
        k.box(x, h * 0.5, d * 24.851, 0.451, h + 0.109, 0.847, crown, Fx.panel);
        k.box(x, 2.014, d * 24.846, 0.547, 4.026, 0.939, trim, Fx.panel);
        k.rod([x, h - 3.836, d * 24.911], [x, h - 0.082, d * 19.467], 0.226, trim, Fx.panel, 6);
      }
      k.box(x, h - 0.148, 0, 0.213, 0.481, 49.815, crown, Fx.panel);
    }
  });
  g.detail(0, 0, 108, (k) => {
    for (let i = -2; i <= 2; i++) {
      const x = i * 6.96;
      for (let n = -7; n < 7; n++) {
        const a = n * 3.72,
          b = a + 3.72;
        k.rod([x, y(a) - 0.113, a], [x, y(b) - 0.113, b], 0.147, crown, Fx.panel, 6);
        k.rod([x, y(a) - 0.089, a], [x, h - 0.112, (a + b) * 0.5], 0.083, trim, Fx.panel, 6);
        k.rod([x, h - 0.112, (a + b) * 0.5], [x, y(b) - 0.089, b], 0.083, trim, Fx.panel, 6);
      }
    }
    for (let n = -6; n <= 6; n++) {
      const z = n * 3.719;
      k.box(0, y(z) - 0.261, z, 30.97, 0.184, 0.331, railColor, Fx.panel);
    }
  });
  for (const d of [-1, 1]) {
    for (let i = -2; i <= 2; i++) g.solid(6.96 * i, d * 24.851, 0.568, 1.041, h);
    for (const x of [-9.889, 5.831]) g.lamp(x, d * 8.611, 18.107, lamp, 0.577);
  }
}
export function hangars(s: Scenery, jet: (k: Kit) => void) {
  const displays: ((time: number) => void)[] = [];
  const release: (() => void)[] = [];
  for (let j = 0; j < plans.length; j++) {
    if (j === 8) continue;
    const g = new Grounds(s, 976, -661 + j * 61);
    const open = j === 1 || j === 4 || j === 7 || j === 9;
    roof(g, j, open);
    doors(g, j, open);
    if (open) ribs(g, j);
    receiving(g, j);
    if (j === 1) freightBay(g);
    if (j === 4) {
      const mail = postalHall(g);
      displays.push(mail.tick, aircraft(g, -0.75, -9.981, 1, false));
      release.push(mail.dispose);
    }
    if (j === 7) {
      displays.push(airMuseum(g), aircraft(g, 1.145, -10.812, 1, true), aircraft(g, -1.73, 10.403, -1, true, true));
    }
    if (j === 9) {
      jetWorks(g);
      g.draw((k) => k.local(2.441, 0.062, 0, -PI * 0.5, () => jet(k)));
      g.solid(2.173, 0, 35.973, 3.728, 5.614);
      for (const d of [-1, 1]) {
        g.solid(4.715, d * 5.413, 5.647, 2.643, 3.681);
        g.solid(0.418, d * 3.343, 1.228, 1.06, 2.5);
      }
    }
    g.finish(713);
  }
  return {
    tick(time: number) {
      for (const show of displays) show(time);
    },
    dispose() {
      for (const fn of release) fn();
    },
  };
}
