import { type Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { letter } from "./postcard";
import { raisedLetters } from "./raised-letters";

const { PI, sin } = Math;
const cherry = 0xd12e2a,
  orange = 0xe65c3d,
  pearl = 0xffecb5,
  navy = 0x223563;
const iron = 0x113b3d,
  gold = 0xd5902f,
  teal = 0x268880;
const ropes = 5.084,
  span = 7.673;
function mailBox(k: Kit) {
  k.post(0, 0.041, 0, 0.477, 0.187, iron, Fx.lacquer, 16, 0.462);
  k.post(0, 0.216, 0, 0.425, 0.801, cherry, Fx.lacquer, 18, 0.388);
  k.post(0, 0.929, 0, 0.404, 0.074, orange, Fx.paint, 16);
  k.post(0, 0.991, 0, 0.387, 0.657, cherry, Fx.lacquer, 18, 0.43);
  k.post(0, 1.637, 0, 0.495, 0.089, cherry, Fx.lacquer, 20);
  k.post(0, 1.712, 0, 0.483, 0.052, gold, Fx.chrome, 18);
  k.post(0, 1.762, 0, 0.476, 0.174, cherry, Fx.lacquer, 20, 0.113);
  k.oval(0, 1.959, 0, 0.192, 0.161, 0.19, gold, Fx.chrome, 10, 6);
  for (const d of [-1, 1])
    k.local(0, 0, 0, d > 0 ? 0 : PI, () => {
      k.box(0, 1.307, 0.377, 0.576, 0.533, 0.129, cherry, Fx.lacquer);
      k.box(0, 1.496, 0.446, 0.607, 0.074, 0.177, gold, Fx.chrome, 0.162);
      k.box(0, 1.398, 0.443, 0.514, 0.083, 0.026, iron);
      raisedLetters(k, "MAIL", 0, 1.213, 0.451, 0.106, pearl, 1.017, Fx.chrome);
      k.box(0, 0.679, 0.382, 0.356, 0.41, 0.071, gold, Fx.chrome);
      k.front(0, 0.677, 0.421, 0.311, 0.367, pearl, Fx.washi);
      for (let j = 0; j < 6; j++) k.front(0, 0.803 - 0.051 * j, 0.424, 0.212, 0.029, j === 0 ? cherry : iron, Fx.washi);
    });
}
function letters(k: Kit) {
  function y(u: number) {
    return 4.056 + 1.013 * u * u;
  }
  for (let j = -12; j < 12; j++) {
    const a = j / 12,
      b = (j + 1) / 12;
    k.rod([a * ropes, y(a), 0], [b * ropes, y(b), 0], 0.022, iron, Fx.paint, 5);
    if (Math.abs(j) > 10) continue;
    k.post(a * ropes, y(a) - 0.139, 0, 0.031, 0.141, iron, Fx.chrome, 6);
    if (j % 2 === 0) {
      k.oval(a * ropes, y(a) - 0.212, 0, 0.16, 0.244, 0.164, j % 4 ? pearl : 0xffcb64, Fx.lamp, 8, 5);
    } else {
      k.local(a * ropes, y(a) - 0.324, 0, 0.17 * sin(3.456 * j), () => {
        k.pitch(0.189, 0.089 * sin(j * 2.141), () => {
          letter(k, 0.636, j % 3 ? 0xffe9bf : 0xbbe6e1);

          k.local(0, 0, 0, PI, () => {
            k.front(0.209, 0.111, 0.024, 0.123, 0.109, j % 3 ? teal : orange);
            k.front(-0.101, -0.009, 0.024, 0.281, 0.028, iron);
            k.front(-0.121, -0.074, 0.024, 0.251, 0.028, iron);
            k.front(-0.109, -0.134, 0.024, 0.316, 0.028, iron);
          });
        });
      });
    }
  }
}
function plaza(k: Kit) {
  for (const d of [-1, 1]) {
    k.flat(d * 3.961, 0.019, 0, 4.629, 3.562, iron, Fx.tile);
    k.flat(d * 3.953, 0.026, 0, 4.604, 3.286, 0xe3c397, Fx.tile);
    for (let i = -1; i <= 1; i++) {
      k.local(d * (4.067 + 0.914 * i), 0.033, 0, PI / 4, () =>
        k.flat(0, 0, 0, 0.413, 0.413, i === 0 ? cherry : teal, Fx.tile),
      );
    }
    for (let j = -5; j <= 5; j++) {
      k.local(d * 2.647, 0.024, 2.142 * j, PI / 4, () => k.flat(0, 0, 0, 0.46, 0.46, j % 2 ? navy : iron, Fx.tile));
    }
  }
  k.flat(12.731, 0.024, 0, 13.328, 14.53, navy, Fx.tile);
  k.flat(12.731, 0.031, 0, 13.125, 14.224, 0xffbf6a, Fx.tile);
  k.flat(12.731, 0.038, 0, 12.714, 13.92, 0x885550, Fx.tile);
  for (let j = -6; j <= 6; j++) {
    for (const f of [-1, 1])
      k.local(12.731 + f * 5.873, 0.045, j * 1.006, PI / 4, () => {
        k.flat(0, 0, 0, 0.337, 0.337, j % 2 ? pearl : orange, Fx.porcelain);
      });
  }
}
export function mailSquare(g: Grounds) {
  g.draw(plaza);
  for (const d of [-1, 1]) {
    for (const f of [-1, 1]) {
      g.post(ropes * f, span * d, iron, 0xffc061, 5.387);
      g.tree(f * 22.184, d * 6.993, f > 0 ? 8.449 : 7.393, d > 0 ? 4 : 2);
      g.tree(f * 16.436, d * 11.968, 6.842, d > 0 ? 1 : 3);
    }
    g.detail(0, d * span, 103, letters, d > 0 ? PI : 0);
    g.seat(21.561, d * 3.523, -PI / 2);
    g.seat(-22.801, d * 4.866, PI / 2);
    g.planter(22.598, d * 3.548, 1.127, 4.789, teal, true);
    g.planter(-23.87, d * 4.872, 1.146, 3.733, iron, true);
    g.tree(9.392, d * 11.937, 7.241, 4);
    g.tree(-7.561, d * 11.937, 6.419, 1);
    g.post(-21.871, d * 2.237, iron, 0xffdfa9, 4.391);
    g.post(21.491, d * 5.519, iron, 0xffdfa9, 4.391);
    g.guest(4.817, d * 3.141, d > 0 ? -1.162 : -1.996, 0.033, d > 0 ? "camera" : "admire");
    g.guest(-6.669, d * 4.465, 1.426, 0.022);
  }
  g.sitter(-22.799, 4.629, PI / 2);
  g.sitter(21.561, -3.012, -PI / 2);
  g.solid(-5.911, 2.316, 0.871, 0.913, 1.983);
  g.detail(-5.911, 2.316, 92, mailBox, -0.346);
}
