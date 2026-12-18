import { type Kit, Fx, tone } from "./kit";
import { dice, TAU } from "./map";
import { raisedLetters } from "./raised-letters";

const ink = 0x251e2c,
  seaweed = 0x263439,
  salmon = 0xff7452,
  sun = 0xffcf43,
  cream = 0xfff5d9;
const cherry = 0xbc302a,
  green = 0x6fb747,
  blue = 0x237181,
  copper = 0xcf682a,
  cedar = 0x844329;
const { sin, cos } = Math;

function lunchBox(k: Kit, id: number) {
  const c = id % 2 === 0 ? cherry : cedar;
  k.box(0, 0.071, 0, 0.699, 0.136, 0.456, c, Fx.lacquer);
  k.box(0, 0.13, 0, 0.663, 0.041, 0.424, ink);
  k.box(0, 0.157, 0, 0.708, 0.029, 0.463, c, Fx.lacquer);
  k.box(0, 0.174, 0, 0.673, 0.023, 0.421, 0x34192d);
  k.box(0.016, 0.202, 0, 0.021, 0.046, 0.438, c);
  k.box(-0.156, 0.201, 0, 0.29, 0.091, 0.394, cream, Fx.ricePaper);
  if (id % 3 === 1) {
    for (let j = -1; j <= 1; j++) {
      k.box(-0.142, 0.264, j * 0.107, 0.254, 0.082, 0.099, salmon, Fx.paint, 0.196);
      for (let q = 0; q < 3; q++)
        k.box(-0.231 + q * 0.078, 0.308, j * 0.107, 0.011, 0.008, 0.087, cream, Fx.paint, 0.153, 0.446);
    }
  } else {
    k.oval(-0.147, 0.261, 0.01, 0.099, 0.078, 0.102, id % 3 ? salmon : cherry, Fx.lacquer, 9, 6);
    for (let i = 0; i < 18; i++)
      k.box(
        -0.142 + 0.119 * sin(i * 2.741),
        0.249,
        0.17 * cos(i * 0.989),
        0.021,
        0.008,
        0.011,
        i % 2 ? ink : sun,
        Fx.paint,
        0,
        i * 1.173,
      );
  }
  for (let j = 0; j < 3; j++) {
    const x = 0.072 + j * 0.094;
    k.oval(
      x,
      0.218,
      0.104,
      0.102,
      0.116,
      0.157,
      [copper, sun, salmon][(j + id) % 3],
      Fx.paint,
      9,
      6,
      0,
      0.11,
      0.046,
      0.548,
    );
    k.oval(x, 0.237, -0.079, 0.11, 0.154, 0.147, j === 0 ? 0x56a643 : j === 1 ? 0xa35123 : 0x79391f, Fx.paint, 7, 5);
    k.box(x - 0.031, 0.287, -0.086, 0.028, 0.026, 0.114, sun, Fx.paint, 0.238);
  }
  k.oval(0.109, 0.25, 0.016, 0.079, 0.062, 0.071, cherry, Fx.lacquer, 9, 5);
  for (const d of [-1, 1]) k.box(0.03, 0.19, d * 0.014 + 0.207, 0.536, 0.018, 0.017, 0xf4bb73, Fx.woodgrain, 0, -0.039);
  k.box(0.103, 0.184, 0.207, 0.381, 0.045, 0.066, cream);
  k.box(0.124, 0.184, 0.207, 0.081, 0.049, 0.074, cherry);
}

function roundBox(k: Kit, id: number) {
  k.post(0, 0, 0, 0.275, 0.093, ink, Fx.paint, 16, 0.283);
  k.post(0, 0.091, 0, 0.294, 0.113, id % 2 ? blue : cherry, Fx.lacquer, 16, 0.311);
  k.post(0, 0.198, 0, 0.314, 0.018, sun, Fx.chrome, 16);
  k.post(0, 0.209, 0, 0.294, 0.027, cream, Fx.ricePaper, 16);
  for (let j = 0; j < 8; j++) {
    const a = (j * TAU) / 8;
    k.local(0.186 * sin(a), 0.249, 0.186 * cos(a), a, () => {
      if (j % 4 === 0) {
        k.post(0, -0.02, 0, 0.072, 0.136, seaweed, Fx.paint, 9);
        k.post(0, 0.111, 0, 0.061, 0.012, cream, Fx.paint, 9);
        k.post(0, 0.121, 0, 0.036, 0.007, salmon, Fx.paint, 6);
      } else {
        k.box(0, 0.017, 0, 0.119, 0.103, 0.183, cream, Fx.ricePaper);
        k.oval(
          0,
          0.084,
          0,
          0.148,
          0.059,
          0.221,
          j % 2 ? salmon : id % 2 ? sun : cherry,
          Fx.paint,
          8,
          5,
          0,
          0.114,
          0.213,
          0.658,
        );
        if (j % 2 === 0) k.box(0, 0.091, 0, 0.123, 0.056, 0.063, seaweed);
      }
    });
  }
  k.oval(0, 0.281, 0, 0.163, 0.127, 0.197, green, Fx.leaf, 8, 6);
  k.oval(0.029, 0.323, -0.064, 0.117, 0.137, 0.136, 0xeb5034, Fx.lacquer, 8, 6);
}

export function stationBento(k: Kit) {
  const r = dice(18346);
  for (const d of [-1, 1]) {
    k.box(d * 3.282, 1.355, 2.148, 4.216, 0.532, 0.542, ink, Fx.lacquer);
    for (let row = 0; row < 2; row++) {
      const y = 1.247 + row * 0.429,
        z = 2.758 - row * 0.615;
      k.box(d * 3.282, y - 0.078, z, 4.327, 0.156, 0.639, cedar, Fx.woodgrain, 0.173);
      k.box(d * 3.282, y - 0.116, z + 0.332, 4.34, 0.083, 0.026, 0xfec660, Fx.lamp);
      for (let i = 0; i < 5; i++) {
        const x = d * (1.569 + i * 0.847);
        k.local(x, y, z, 0.057 * d, () => {
          k.pitch(0, 0.173, () => {
            const id = i * 2 + (d === 1 ? 1 : 0) + row;
            if (i % 2 === row) lunchBox(k, id);
            else roundBox(k, id);
          });
        });
      }
    }
    for (let i = 0; i < 3; i++) {
      const u = d * (1.729 + i * 1.48);
      k.box(u, 2.813, 0.298, 1.399, 0.731, 0.143, cream, Fx.lamp);
      const c = [blue, cherry, green][i];
      k.box(u - 0.443, 2.813, 0.384, 0.459, 0.63, 0.079, c);
      for (let j = 0; j < 4; j++) {
        k.box(u + 0.161, 3.024 - j * 0.126, 0.387, 0.569 + r() * 0.246, 0.069, 0.032, j === 0 ? c : ink);
      }
      k.rod([u - 0.422, 2.737, 0.413], [u - 0.422, 2.737, 0.468], 0.158, cream, Fx.paint, 12);
      k.box(u - 0.413, 2.913, 0.459, 0.287, 0.044, 0.034, sun);
    }
    for (let j = 0; j < 3; j++) {
      k.box(3.214 * d, 0.632 + j * 0.611, 0.416, 4.693, 0.071, 0.599, copper, Fx.woodgrain);
      for (let i = 0; i < 12; i++) {
        const x = d * (1.236 + i * 0.349),
          y = 0.67 + j * 0.611;
        const c = [cream, cherry, blue, green, sun][Math.floor(i / 3 + j) % 5];
        k.post(x, y, 0.443, 0.122, 0.312, c, Fx.lacquer, 7, 0.129);
        k.post(x, y + 0.311, 0.443, 0.129, 0.09, c, Fx.paint, 7, 0.063);
        k.post(x, y + 0.391, 0.443, 0.069, 0.064, sun, Fx.paint, 7);
        k.box(x, y + 0.174, 0.571, 0.196, 0.138, 0.016, tone(c, 0.458));
        k.box(x, y + 0.189, 0.586, 0.099, 0.057, 0.01, cream);
      }
    }
    k.box(5.403 * d, 1.424, 2.741, 0.451, 0.648, 0.462, ink, Fx.woodgrain);
    k.post(5.379 * d, 1.711, 2.799, 0.127, 0.469, ink, Fx.lacquer, 10, 0.161);
    for (let j = 0; j < 18; j++) {
      const a = j * 2.4;
      k.rod(
        [5.379 * d, 2, 2.806],
        [5.379 * d + 0.198 * sin(a), 2.451 + 0.165 * r(), 2.802 + 0.193 * cos(a)],
        0.013,
        cream,
        Fx.woodgrain,
        4,
      );
    }
    k.box(3.357 * d, 0.731, 3.183, 3.774, 0.673, 0.041, cherry, Fx.lacquer);
    raisedLetters(k, d > 0 ? "RICE BOX" : "MAKI", 3.357 * d, 0.741, 3.221, 0.294, cream, 1.11);
  }
}
