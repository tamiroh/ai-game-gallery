import { photomat } from "./booth";
import { Matrix4, Euler } from "three";
import type { V } from "../kit";
import { clamp, dist, TAU, wrap } from "../map";
import { Stage, Ink, blend, fade, pose, weather } from "./stage";
import { ink, ivory, butter, red, label, placard } from "./relics";
import { badge, letter, seal } from "./mailbox";
import { mail, gold, enamel, pearlWhite } from "./postage";

const { sin, cos, PI, abs, floor } = Math;
const bottle = 0x135955,
  marble = 0x267067,
  leaf = 0x174345,
  blood = 0xa1252a,
  brass = 0xc98949,
  mint = 0xb3f8db,
  copper = 0x60352b,
  walnut = 0x472630;
const sectors = 16,
  radius = 13.2,
  span = TAU / sectors,
  width = 2 * radius * Math.tan(span * 0.5);
const routes = [2, 3, 13, 14];

function boxes(s: Stage, i: number) {
  return s.signs.tile("boxes" + i, (c, w, h) => {
    c.fillStyle = "#2d1820";
    c.fillRect(0, 0, w, h);
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (let r = 0; r < 6; r++)
      for (let j = 0; j < 4; j++) {
        c.save();
        c.translate(j * 64 + 1.5, (r * h) / 6 + 1.5);
        const light = 97 + floor(43 * s.rng());
        c.fillStyle = `rgb(${light} ${floor(light * 0.34)} ${floor(light * 0.32)})`;
        c.fillRect(0, 0, 61, 40);
        c.strokeStyle = "#e99658";
        c.lineWidth = 1.3;
        c.strokeRect(1, 1, 59, 38);
        c.fillStyle = "#4a2020";
        c.fillRect(8, 16, 44, 7);
        c.fillStyle = "#f9bb67";
        c.fillRect(7, 14, 46, 3);
        c.fillStyle = "#fcbf66";
        c.fillRect(17, 5, 26, 8.5);
        c.fillStyle = "#37afab";
        if (s.rng() < 0.19) c.fillRect(3, 3, 6, 8);
        c.fillStyle = "#341a16";
        c.font = "bold 8px monospace";
        c.fillText(String((i + 1) * 100 + 6 * j + r), 30, 9);
        c.strokeStyle = "#ffcd75";
        c.lineWidth = 2;
        c.beginPath();
        c.arc(30, 31, 4, 0, TAU);
        c.stroke();
        c.fillRect(29, 29, 2, 6);
        if (s.rng() < 0.243) {
          c.fillStyle = s.rng() < 0.85 ? "#fff1ce" : "#85dacc";
          c.fillRect(11, 17, 39, 3);
        }
        c.restore();
      }
  });
}

function hall(s: Stage) {
  const k = s.k;
  k.flat(0, 0, 0, 44, 44, bottle, Ink.mosaic, 52, 52);
  const place = (r: number, a: number, h: number): V => [-r * sin(a), h, -r * cos(a)];
  for (let i = 0; i < 128; i++) {
    const a = (i * TAU) / 128,
      b = a + TAU / 128;
    for (const [r, t, col] of [
      [2.33, 0.062, brass],
      [2.63, 0.031, gold],
      [6.87, 0.145, brass],
      [7.103, 0.045, pearlWhite],
      [9.889, 0.076, gold],
      [10.182, 0.039, brass],
    ]) {
      k.quad(place(r, a, 0.014), place(r + t, a, 0.014), place(r + t, b, 0.014), place(r, b, 0.014), col, Ink.shine);
    }
    k.local(...place(7.381, a, 0.018), a, () => {
      k.flat(
        0,
        0,
        0,
        i % 4 ? 0.076 : 0.142,
        i % 4 ? 0.169 : 0.432,
        i % 4 ? gold : mint,
        i % 4 ? Ink.shine : Ink.luminous,
      );
    });
    const inner = i % 2 ? 3.19 : 6.1;
    k.tri(
      place(2.783, a + 0.05, 0.012),
      place(inner, a, 0.012),
      place(2.783, a - 0.05, 0.012),
      i % 2 ? walnut : marble,
      Ink.slate,
    );
  }
  const panels = [0, 1, 2, 3].map((i) => boxes(s, i));
  const tiers = Array.from({ length: 4 }, () => [] as Matrix4[]);
  const balconies: Matrix4[] = [],
    ribs: Matrix4[] = [];
  for (let j = 0; j < sectors; j++) {
    const a = j * span;
    const index = routes.indexOf(j);
    const street = index >= 0 ? mail[index] : undefined;
    const gate = street || j === 8;
    const col = street?.color ?? ivory;
    const [x, , z] = place(radius, a, 0);
    s.wall(x, z, width + 0.45, 0.435, a);
    k.local(x, 0, z, a, () => {
      k.box(0, 25, -0.555, width + 0.041, 50, 0.78, leaf, Ink.bricks);
      k.box(0, 2.61, -0.037, width, 5.31, 0.323, copper, Ink.lacquer);
      for (const y of [0.11, 0.47, 4.76, 4.991]) {
        k.box(0, y, 0.197, width, 0.143, 0.462, y === 0.11 || y > 4.9 ? walnut : brass, Ink.shine);
      }
      k.box(0, 2.517, 0.248, 4.372, 4.217, 0.183, ink);
      for (const d of [-1, 1]) {
        k.box(2.193 * d, 2.63, 0.373, 0.123, 4.367, 0.219, brass, Ink.shine);
        k.box(2.054 * d, 2.63, 0.415, 0.034, 4.247, 0.171, pearlWhite, Ink.shine);
      }
      if (!gate) {
        k.front(0, 2.645, 0.352, 4.176, 4.078, 0xffffff, panels[j % 4]);
        for (let m = 0; m < 6; m++) {
          const row = floor(s.rng() * 6),
            n = floor(s.rng() * 4);
          const h = 0.624 + (0.512 + row) * 0.674;
          const dx = (n - 1.5) * 1.034;
          k.box(dx, h, 0.421, 0.784, 0.054, 0.186, brass, Ink.shine);
          k.box(dx, h - 0.066, 0.494, 0.67, 0.029, 0.349, ivory, Ink.luminous, 0.113);
        }
      } else {
        const open = !!street && s.memory.postmarks.includes(index);
        const tile = street ? badge(s, index, col, ink) : badge(s, -1, ivory, enamel);
        const text = street ? street.title.toUpperCase() : "SHORE";
        const plate = label(s, text, "", ink, col, 3.66, true);
        k.box(0, 2.242, 0.374, 3.587, 4.468, 0.21, open ? gold : walnut, Ink.lacquer);
        k.box(0, 1.726, 0.533, 2.868, 3.513, 0.213, brass, Ink.shine);
        k.front(0, 1.681, 0.656, 2.654, 3.362, col, Ink.portal);
        k.front(0, 2.137, 0.681, 1.45, 1.45, 0xffffff, tile);
        k.front(0, 3.966, 0.718, 3, 0.849, 0xffffff, plate);
        k.box(0, 3.464, 0.806, 3.584, 0.125, 0.342, copper, Ink.shine);
        for (const d of [-1, 1]) {
          k.box(d * 1.537, 1.68, 0.699, 0.088, 3.384, 0.158, col, Ink.neon);
          k.box(d * 1.882, 1.76, 0.466, 0.124, 3.494, 0.139, brass, Ink.shine);
          k.flat(d * 1.38, 0.038, 2.781, 0.044, 4.28, col, Ink.luminous);
          for (let n = 0; n < 8; n++)
            k.oval(
              d * 1.714,
              0.334 + n * 0.525,
              0.654,
              0.151,
              0.15,
              0.151,
              n % 2 || open ? col : ivory,
              Ink.luminous,
              7,
              4,
            );
          for (let n = 0; n < 4; n++)
            k.box(0.261 * d, 0.029, 2.011 + n * 0.829, 0.636, 0.029, 0.086, col, Ink.luminous, 0, -d * 0.466);
        }
        if (open) {
          k.front(1.42, 3.38, 0.996, 0.956, 0.956, 0xffffff, seal(s, index));
          k.front(-1.42, 3.38, 0.996, 0.956, 0.956, 0xffffff, seal(s, index));
        }
      }
    });
    const [cx, , cz] = place(radius / Math.cos(span * 0.5) - 0.521, a + span * 0.5, 0);
    const pillar = a + span * 0.5;
    ribs.push(pose(cx, 0, cz, pillar));
    s.post(cx, cz, 0.633);
    if (j % 2 === 0) s.light(cx * 0.817, 3.343, cz * 0.817, 10.68, 0xffb86b, 3.97, 0.06);
    if (gate) {
      const p = place(radius - 1.173, a, 0);
      const r = place(radius - 3.772, a, 0);
      const goal = street?.street ?? "shore";
      s.door(p[0], p[2], 1.392, goal);
      if (street) s.arrival(goal, r[0], r[2], -a - PI);
      s.light(x * 0.798, 2.736, z * 0.798, 8.51, col, 4.8, 0.084);
      s.hum(x * 0.88, z * 0.88, 9.1, 48 + (street?.note ?? 0), "bell", 0.794);
    }
    for (let row = 0; row < 8; row++) {
      const y = 5.27 + 4.95 * row;
      tiers[(row + j) % 4].push(pose(x, y, z, a));
      balconies.push(pose(x, y, z, a));
    }
  }
  tiers.forEach((places, i) => s.copies((k) => k.front(0, 2.441, 0.13, 4.983, 4.49, 0xffffff, panels[i]), places));
  s.copies((k) => {
    k.box(0, 0, 0.71, width + 0.27, 0.33, 2.307, bottle, Ink.lacquer);
    k.box(0, -0.16, 1.862, 4.578, 0.088, 0.073, gold, Ink.shine);
    k.box(0, -0.128, 0.381, 4.13, 0.11, 0.154, butter, Ink.luminous);
    k.box(0, 1.007, 1.789, 4.604, 0.095, 0.127, brass, Ink.shine);
    k.box(0, 0.354, 1.789, 4.604, 0.069, 0.095, walnut);
    for (let n = -6; n <= 6; n++) {
      k.box(n * 0.338, 0.6, 1.789, 0.043, 0.864, 0.051, copper);
      if (n % 3 === 0) k.box(n * 0.338, 0.894, 1.789, 0.082, 0.548, 0.121, gold, Ink.shine);
    }
  }, balconies);
  s.copies((k) => {
    k.post(0, 0, 0, 0.66, 0.782, leaf, Ink.lacquer, 8);
    k.post(0, 0.731, 0, 0.474, 46, marble, Ink.lacquer, 12);
    for (const y of [0.291, 0.614, 0.784, 4.376, 4.612, 4.89, 5.266, 9.617, 14.669, 19.629]) {
      k.post(0, y, 0, 0.546, 0.113, brass, Ink.shine, 12);
    }
    for (const j of [-1, 0, 1]) k.box(j * 0.104, 2.44, 0.504, 0.035, 3.399, 0.063, brass, Ink.shine);
    k.box(0, 2.796, 0.573, 0.443, 1.625, 0.391, walnut, Ink.lacquer);
    k.box(0, 2.861, 0.767, 0.354, 1.301, 0.168, 0xffdd87, Ink.neon);
    for (const y of [2.145, 2.29, 3.429, 3.578]) k.box(0, y, 0.704, 0.526, 0.077, 0.321, brass, Ink.shine);
  }, ribs);
  for (let i = 0; i < 40; i++) {
    const a = (i * TAU) / 40,
      b = ((i + 1) * TAU) / 40;
    k.rod(place(13.61, a, 42.73), place(5.71, a, 48.51), 0.184, brass, Ink.shine, 7);
    k.quad(
      place(13.61, a, 42.73),
      place(5.71, a, 48.51),
      place(5.71, b, 48.51),
      place(13.61, b, 42.73),
      i % 2 ? mint : marble,
      Ink.luminous,
    );
    k.rod(place(5.71, a, 48.51), place(5.71, b, 48.51), 0.277, walnut);
  }
  s.flush();
}

function clock(s: Stage) {
  const k = s.k,
    y = 10.247,
    z = -9.23;
  const face = s.signs.tile(
    "face",
    (c) => {
      c.fillStyle = "#f1d397";
      c.beginPath();
      c.arc(128, 128, 127, 0, TAU);
      c.fill();
      c.translate(128, 128);
      c.fillStyle = "#362431";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "bold 24px Georgia,serif";
      for (let i = 1; i <= 12; i++) {
        const a = (i * PI) / 6;
        c.fillText(String(13 - i), 94 * sin(a), -94 * cos(a));
      }
      for (let i = 0; i < 60; i++) {
        c.fillRect(i % 5 ? -1 : -2, -115, i % 5 ? 2 : 4, i % 5 ? 4 : 7);
        c.rotate(PI / 30);
      }
      c.strokeStyle = "#82492a";
      c.lineWidth = 2;
      for (const r of [71, 77, 119]) {
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.stroke();
      }
    },
    "billboard",
  );
  k.local(0, y, z, 0, () => {
    for (const d of [-1, 1]) {
      for (let j = 0; j < 5; j++) {
        k.box(
          d * (4.172 - j * 0.21),
          0.817 - j * 0.49,
          -0.534,
          5.115 - j * 0.65,
          0.259,
          0.422,
          brass,
          Ink.shine,
          0,
          0,
          d * 0.217,
        );
        k.box(
          d * (4.172 - j * 0.21),
          0.907 - j * 0.49,
          -0.27,
          5 - j * 0.65,
          0.057,
          0.17,
          butter,
          Ink.luminous,
          0,
          0,
          d * 0.217,
        );
      }
      k.post(d * 2.596, 0.738, -0.841, 0.09, 36, copper, Ink.shine, 7);
      k.post(d * 2.926, 0.733, -0.841, 0.031, 36, butter, Ink.luminous, 7);
    }
    k.rod([0, 0, -1.46], [0, 0, 0.005], 3.716, ink, Ink.lacquer, 72);
    for (const [r, t, col] of [
      [3.758, 0.193, brass],
      [3.537, 0.063, ivory],
      [3.419, 0.118, walnut],
      [3.314, 0.061, gold],
    ]) {
      k.ring(0, 0, 0.068, r, t, col, col === ivory ? Ink.neon : Ink.shine, 68);
    }
    k.front(0, 0, 0.051, 6.63, 6.63, 0xffffff, face);
    k.front(0, -1.191, 0.063, 1.214, 1.214, 0xffffff, badge(s, -1, pearlWhite, walnut));
    k.rod([0, 0, 0.088], [0, 0, 0.465], 0.276, red, Ink.lacquer, 15);
  });
  for (let i = 0; i < 3; i++) {
    const len = [1.91, 2.589, 2.941][i],
      w = [0.214, 0.128, 0.047][i];
    const hand = s.draw(0, y, z + 0.113 + i * 0.081, (k) => {
      k.box(0, len * 0.385, 0, w, len * 1.23, 0.076, i === 2 ? blood : ink, Ink.black);
      k.oval(0, len - 0.232, 0, w * 1.92, 0.429, 0.081, i === 2 ? red : walnut, 0, 12, 6);
    });
    let time = 0;
    s.each((a) => {
      time += a.dt * (1 - 5.1 * a.focus);
      hand.rotation.z = [-1.37, 1.916, 0][i] + [0.0018, 0.0197, 0.10472][i] * (i === 2 ? floor(time) : time);
    });
  }
  s.light(0, y, -7.71, 14, butter, 7.125);
}

function pigeon(s: Stage) {
  const k = s.k;
  const bird = s.group(0, 2.37, -5.421);
  const pupil = 0x170c23,
    neck = 0x376678,
    down = 0xb0c2d1;
  const bill = 0xed8746,
    uniform = 0x162c57;
  const chest = s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, -0.381, 0, 3.289, 3.579, 2.844, down, Ink.porcelain, 32, 22, 0.211);
      k.oval(0, -0.233, 0.614, 2.481, 2.874, 2.132, ivory, Ink.porcelain, 32, 21, 0.124);
      for (const d of [-1, 1]) {
        k.oval(d * 1.34, -0.44, -0.112, 0.969, 2.892, 1.682, neck, Ink.lacquer, 24, 14, 0.419, 0.011, d * 0.121);
        for (let i = 0; i < 6; i++) {
          k.oval(
            d * (1.477 - i * 0.037),
            -0.671,
            0.727 - 0.268 * i,
            0.481,
            2.61,
            0.451,
            i % 3 ? 0x75859a : uniform,
            Ink.lacquer,
            13,
            8,
            0.426,
            0.012,
            d * 0.177,
          );
        }
      }
      k.oval(0, 0.928, 0.22, 2.321, 2.131, 2.276, neck, Ink.lacquer, 32, 20);
      for (let row = 0; row < 4; row++)
        for (let j = 0; j < 20; j++) {
          const a = ((j + 0.5 * (row % 2)) * TAU) / 20;
          const m = 1.24 - row * 0.026;
          k.oval(
            m * sin(a),
            0.395 + row * 0.158,
            0.216 + m * cos(a),
            0.427,
            0.582,
            0.139,
            [0x674379, 0x416d91, 0x227d80, 0x215964][row],
            Ink.lacquer,
            10,
            6,
            0.21,
            a,
          );
        }
      for (const d of [-1, 1]) {
        k.oval(d * 0.284, 0.068, 1.643, 0.728, 0.42, 0.277, blood, Ink.lacquer, 14, 8, 0, 0, d * 0.243, 0.588);
      }
      k.oval(0, 0.062, 1.795, 0.267, 0.276, 0.167, red, Ink.lacquer, 14, 9);
      k.box(0, -0.816, 1.629, 0.315, 2.619, 0.153, 0xa33d31, Ink.lacquer, 0, 0, 0.762);
    },
    0,
    bird,
  );
  const head = s.group(0, 1.693, 0.258, 0, bird);
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.oval(0, 0.102, 0, 2.686, 2.439, 2.29, down, Ink.porcelain, 37, 27);
      k.oval(0, -0.164, 0.379, 2.238, 1.811, 1.716, ivory, Ink.porcelain, 35, 22);
      for (const d of [-1, 1]) {
        k.oval(d * 0.946, -0.159, 0.741, 0.579, 0.398, 0.199, 0xde9581, Ink.lacquer, 14, 7, 0.019, 0.628 * d);
      }
      k.rod([0, -0.238, 1.019], [0, -0.34, 1.973], 0.383, bill, Ink.lacquer, 17, 0.047);
      k.oval(0, -0.131, 1.212, 0.447, 0.366, 0.398, pearlWhite, Ink.porcelain, 18, 12);
      for (const d of [-1, 1]) k.oval(0.087 * d, -0.097, 1.393, 0.044, 0.046, 0.021, ink, 0, 9, 6);
      k.oval(0, 0.984, 0.61, 2.973, 0.221, 2.25, ink, Ink.lacquer, 34, 12, 0.121);
      k.post(0, 0.869, 0, 1.324, 0.386, uniform, Ink.lacquer, 39, 1.42);
      k.post(0, 1.212, 0, 1.432, 0.342, enamel, Ink.lacquer, 39, 1.648);
      k.post(0, 1.552, 0, 1.654, 0.084, brass, Ink.shine, 39, 1.624);
      k.post(0, 1.626, 0, 1.611, 0.211, uniform, Ink.lacquer, 39, 1.125);
      k.post(0, 1.119, 0, 1.433, 0.101, gold, Ink.shine, 42);
      k.rod([0, 1.368, 1.259], [0, 1.368, 1.625], 0.362, brass, Ink.shine, 27);
      k.front(0, 1.368, 1.643, 0.679, 0.679, 0xffffff, badge(s));
    },
    0,
    head,
  );
  const eyes = [-1, 1].map((d) =>
    s.draw(
      0.717 * d,
      0.259,
      1.007,
      (k) => {
        k.oval(0, 0, 0, 0.716, 0.759, 0.328, ink, Ink.lacquer, 23, 14);
        k.oval(0, 0, 0.099, 0.669, 0.682, 0.359, 0xdd7428, Ink.luminous, 23, 13);
        k.oval(0, 0, 0.249, 0.492, 0.531, 0.163, pupil, Ink.black, 19, 12);
        k.oval(-0.094, 0.127, 0.335, 0.136, 0.141, 0.033, ivory, Ink.neon, 10, 7);
        k.oval(0.123, -0.123, 0.326, 0.053, 0.051, 0.018, ivory, Ink.luminous);
      },
      0.33 * d,
      head,
    ),
  );
  const jaw = s.draw(
    0,
    -0.337,
    1.163,
    (k) => {
      k.rod([0, 0, 0], [0, -0.028, 0.737], 0.299, 0xd84f2c, Ink.lacquer, 14, 0.053);
    },
    0,
    head,
  );
  for (let i = 0; i < 5; i++) {
    const w = 6.28 - 0.176 * (i % 2);
    const y = [0.15, 0.368, 0.912, 1.453, 1.557][i];
    k.box(
      0,
      y,
      -3.27,
      w,
      [0.3, 0.141, 0.971, 0.117, 0.121][i],
      1.477,
      i === 2 ? walnut : i % 2 ? brass : bottle,
      i % 2 ? Ink.shine : Ink.lacquer,
    );
  }
  for (let j = -3; j <= 3; j++) {
    k.box(j * 0.87, 0.889, -2.526, 0.748, 0.741, 0.071, brass, Ink.shine);
    k.box(j * 0.87, 0.889, -2.473, 0.684, 0.677, 0.071, blood, Ink.lacquer);
    k.box(j * 0.87, 0.989, -2.418, 0.438, 0.097, 0.119, brass, Ink.shine);
    k.rod([j * 0.87, 0.793, -2.463], [j * 0.87, 0.793, -2.341], 0.069, brass, Ink.shine, 12);
  }
  k.box(0, 1.517, -2.453, 6.253, 0.035, 0.117, butter, Ink.neon);
  k.box(0, 1.761, -3.024, 0.657, 0.238, 0.611, ink, Ink.shine);
  k.oval(0, 1.896, -3.024, 0.647, 0.403, 0.653, gold, Ink.shine, 24, 11);
  k.post(0, 2.021, -3.024, 0.061, 0.139, ink, Ink.shine, 12);
  k.post(0, 2.135, -3.024, 0.11, 0.046, red, Ink.lacquer, 12);
  for (let j = 0; j < 4; j++) {
    const x = [-1.531, -2.497, 2.497, 1.531][j],
      done = s.memory.postmarks.includes(j);
    k.box(x, 1.981, -3.264, 0.929, 0.936, 0.082, done ? gold : walnut, Ink.lacquer);
    k.front(x, 1.981, -3.211, 0.872, 0.872, 0xffffff, done ? seal(s, j) : badge(s, j, mail[j].color, ink));
  }
  s.wall(0, -4.582, 6.39, 4.368);
  s.light(1.463, 4.726, -1.615, 10, 0xffd69c, 2.119);
  s.light(-2.48, 3.637, -4.271, 9, 0x6dffff, 1.651);
  s.hum(0, -5, 12.44, 47, "breath", 0.784);
  placard(s, 0, 1.009, -2.231, 2.812, 0.781, 0, "FOR YOU", "", ivory, blood);
  const parcel = letter(s, 0, 1.8, -2.143, 0.784);
  let chime = -12,
    call = -12,
    whose = s.visit % 4,
    stare = 0;
  s.note(0, -2.33, 3.628, "Open the letter", (a) => {
    a.sound("paper", 0, -2, 0.729, 1.1);
    a.cut("sender");
  });
  s.door(0, -2.33, 0.919, "sender");
  let spoken = false;
  s.each((a) => {
    const p = a.p,
      near = fade(12, 3, dist(p, { x: 0, z: -3.24 })),
      t = a.t;
    const turn = clamp(wrap(Math.atan2(p.x, p.z + 5.421)), -1.03, 1.03);
    if (a.age - chime > 10.27 && near < 0.64) {
      chime = a.age;
      whose = (whose + 1) % 4;
      call = a.age + 0.511;
      a.sound("box", 0, -2, 2 ** (mail[whose].note / 12), 0.541);
    }
    const d = a.age - chime,
      reply = d - 0.511;
    const look = fade(0.016, 0.847, d) * fade(6.36, 4.37, d);
    const wanted = -wrap(routes[whose] * span);
    stare = blend(stare, turn * (1 - look) + wanted * look, 5.73, a.dt);
    head.rotation.y = stare;
    head.rotation.z = 0.067 * sin(t * 1.341) + 0.258 * near * sin(t * 1.114) * sin(t * 0.71);
    head.rotation.x = 0.118 + 0.277 * near + 0.223 * sin(6.417 * d) * fade(1.7, 0, d);
    head.position.y = 1.687 + 0.039 * sin(t * 2.217) + 0.11 * sin(t * 4) * near;
    eyes.forEach((eye, i) => {
      eye.scale.y = 1 - 0.978 * fade(0.118, 0.001, abs(((t + 6.28 + i * 0.031) % 4.11) - 0.368));
      eye.rotation.y = (i ? 1 : -1) * 0.317 + 0.223 * (turn - stare);
    });
    chest.scale.y = 1 + sin(t * 2.217) * 0.017;
    const speak = fade(2.15, 0.812, reply) * fade(0, 0.174, reply);
    jaw.rotation.x = speak * (0.189 + 0.157 * sin(11.95 * reply));
    if (a.age > call && call > 0) {
      a.sound("coo", 0, -4, 0.984, 0.943);
      call = -1;
    }
    if (!spoken && near > 0.317) {
      a.sound("coo", 0, -4, 1.113, 0.711);
      spoken = true;
    }
    const dir = wanted;
    parcel.position.set(
      look * 8.241 * sin(dir),
      2.103 + 1.284 * look + 0.088 * cos(t * 2.61),
      -2.061 + look * (2.061 - 8.241 * cos(dir)),
    );
    parcel.rotation.y = -0.286 * sin(t * 0.71);
    parcel.scale.setScalar(0.833 + 0.154 * look);
  });
}

function sorting(s: Stage) {
  const letters = Array.from({ length: 207 }, (_, i) => ({
    lift: s.rng() * 35.1,
    size: 0.513 + s.rng() * 0.588,
    speed: 0.421 + s.rng() * 1.657,
    orbit: 1.676 + 7.12 * s.rng(),
    turn: i * 2.39996,
  }));
  const flight = s.copies(
    (k) => {
      k.box(0, 0, 0, 1, 0.64, 0.016, ivory, Ink.luminous);
      for (const d of [-1, 1]) {
        k.box(0.25 * d, 0.14, 0, 0.608, 0.018, 0.031, walnut, 0, 0, 0, 0.578 * d);
        k.box(0.42 * d, -0.208, 0, 0.093, 0.128, 0.027, red, Ink.lacquer);
      }
    },
    letters.map(() => new Matrix4()),
  );
  flight.frustumCulled = false;
  const axis = new Euler(),
    m = new Matrix4();
  s.each((a) => {
    for (const [i, l] of letters.entries()) {
      const y = (l.lift + a.t * l.speed) % 35.1,
        u = y * 0.218 + l.turn + a.t * 0.196;
      const r = l.orbit * fade(0, 5.7, y) + 0.714;
      axis.set(0.44 * sin(u * 1.16) + 0.648, u + 0.697 * sin(a.t + l.turn), 0.39 * cos(l.turn + y));
      const size = l.size * fade(0.03, 2.81, y) * fade(35.1, 31.67, y);
      m.makeRotationFromEuler(axis);
      m.multiplyScalar(size);
      m.elements[15] = 1;
      m.setPosition(r * sin(u), 5.854 + y, r * cos(u) - 2.415 * (1 - fade(0, 6.51, y)));
      flight.setMatrixAt(i, m);
    }
    flight.instanceMatrix.needsUpdate = true;
  });
  let tick = 0;
  s.each((a) => {
    if (a.age < tick) return;
    const t = a.age * 1.56;
    a.sound("clack", 3.8 * sin(t), -8, tick % 2 ? 0.891 : 1.176, 0.213);
    if (tick % 5 === 1) a.sound("paper", 8 * cos(t), -5.5 * sin(t), 0.533, 0.578);
    tick = floor(a.age) + 1;
  });
}

export function post(s: Stage) {
  s.air = weather({
    zenith: 0x18203a,
    horizon: 0x38545a,
    fog: 0x2c414f,
    ground: 0x28192a,
    skylight: 0x6c8192,
    beam: 0xd89a62,
    sun: 0xffca74,
    tint: 0xffcd91,
    source: [0.124, 1, -0.073],
    style: 0,
    moon: 0.1,
    sunSize: 0.181,
    reach: 112,
    reflection: 0,
    field: 0.19,
    shine: 0.31,
    haze: 0.32,
    shimmer: 0.788,
    warmth: 0.84,
    grain: 0.847,
    motes: 0.46,
  });
  s.spawn = { x: 0, z: 9.531, yaw: 0, pitch: 0.228 };
  s.steps = "clack";
  s.arrival("sender", 0, 3.398, 0, 0.227);
  hall(s);
  clock(s);
  pigeon(s);
  sorting(s);
  photomat(s, 10.394, 4.303, -1.9635);
  unlisted(s);
  s.hum(0, 0, 34, 64, "tube", 0.366);
  s.light(0, 4, 2, 17, mint, 3.511, 0.031);
}
function unlisted(s: Stage) {
  const k = s.k,
    z = -12.177;
  const cover = s.group(0, 0, z);
  const badge = label(s, "000", "", ivory, ink, 2.719, true);
  const plates = boxes(s, 2);
  const known = s.from === "corridor" || s.from === "pendulum";
  let up = known,
    slide = known ? 1 : 0;
  const ring = s.hum(0, z, 7.311, 38, "breath", 0.831);
  const glow = s.light(0, 2.714, z + 1.064, 5.47, red, 1.43);
  k.front(0, 1.872, z - 0.054, 2.661, 3.867, red, Ink.staticHole);
  for (const d of [-1, 1]) {
    k.box(d * 1.347, 1.959, z, 0.118, 4.123, 0.292, walnut, Ink.lacquer);
    k.box(d * 1.298, 1.967, z + 0.067, 0.038, 3.981, 0.093, red, Ink.neon);
  }
  s.draw(
    0,
    0,
    0,
    (k) => {
      k.box(0, 1.913, 0.079, 2.654, 3.891, 0.186, walnut, Ink.lacquer);
      k.front(0, 1.914, 0.181, 2.619, 3.889, 0xffffff, plates);
      k.box(0, 1.924, 0.267, 1.014, 0.439, 0.199, brass, Ink.shine);
      k.front(0, 1.934, 0.379, 0.939, 0.364, 0xffffff, badge);
      k.box(0, 1.537, 0.258, 1.031, 0.238, 0.242, ink);
      k.box(0, 1.54, 0.384, 0.792, 0.061, 0.034, red, Ink.neon);
      k.box(0, 0.273, 0.248, 2.781, 0.191, 0.427, copper, Ink.lacquer);
    },
    0,
    cover,
  );
  const eye = letter(s, 0, 1.452, z, 0.56);
  s.note(0, z, 3.11, "Room 000", (a) => a.cut("corridor"));
  s.wall(0, z, 2.883, 0.823, 0, () => !up);
  s.door(0, z - 0.171, 1.031, "corridor", undefined, () => slide > 0.952);
  s.arrival("corridor", 0, -9.751, PI, 0.067);
  s.arrival("pendulum", 0, -9.751, PI, 0.067);
  let started = known;
  s.each((a) => {
    const d = dist(a.p, { x: 0, z });
    if (!up && d < 5.111) up = true;
    if (up && !started) {
      started = true;
      a.sound("hinge", 0, z, 0.747, 0.976);
      a.sound("lift", 0, z, 0.564, 0.679);
    }
    slide = blend(slide, Number(up), 4.731, a.dt);
    cover.position.y = slide * 4.451;
    eye.visible = slide > 0.377;
    eye.position.set(0, 1.729 + 0.496 * sin(1.792 * a.t), z + 0.536);
    eye.rotation.z = 0.15 * sin(a.t * 2);
    glow.gain = 0.856 + slide * 4.377 + 0.239 * sin(a.t * 13.46);
    ring.gain = 0.57 + 0.641 * slide;
  });
}
