import { type Kit, Fx } from "./kit";
import { brassWind, winds } from "./luthier";
import { piano, speaker } from "./venues";
import { espressoMachine, cup } from "./tram-cafe";
import { gear } from "./wind-up";
import { chick, feathers } from "./tin-canary";
import { raisedLetters } from "./raised-letters";

const oak = 0x844025,
  ink = 0x1d2e4a,
  brass = 0xe79531,
  cream = 0xffe9b8,
  teal = 0x088987;
const y = 1.496;
function jazz(k: Kit) {
  for (const d of [-1, 1]) {
    k.local(2.928 * d, y, 1.412, 0, () => k.scale(0.713, () => speaker(k, 0, 0.671, 0)));
    for (let i = 0; i < 2; i++) {
      const x = (1.896 - i * 0.881) * d;
      const horn = i === 0;
      k.post(x, y, 1.31, 0.184, 0.057, ink, Fx.chrome, 9);
      k.post(x, y + 0.041, 1.31, 0.027, horn ? 0.554 : 0.376, brass, Fx.chrome, 8);
      k.local(x, y + (horn ? 0.58 : 0.324), 1.323, 1.114 * d, () => k.scale(1.25, () => brassWind(k, horn)));
      k.box(x, y + 0.038, 1.752, 0.622, 0.104, 0.18, ink, Fx.lacquer, -0.13);
      k.box(x, y + 0.092, 1.737, 0.536, 0.017, 0.136, cream, Fx.porcelain, -0.13);
    }
  }
  k.local(0, y + 0.079, 1.712, 0, () => winds(k, true));
}
function music(k: Kit) {
  k.local(-1.699, y + 0.033, 1.428, 0.076, () => k.scale(0.461, () => piano(k, 1)));
  k.local(1.713, y + 0.037, 1.421, -0.047, () => k.scale(0.446, () => piano(k, 2)));
  for (const d of [-1, 1]) k.box(1.701 * d, y + 0.027, 1.386, 2.171, 0.053, 0.787, ink, Fx.panel);
  for (let i = 0; i < 6; i++) {
    const x = i * 0.341 - 0.929;
    k.box(x, 2.301, -0.821, 0.247, 1.542, 0.483, i % 2 ? 0xb55356 : 0x294464, Fx.lacquer);
    k.box(x, 2.694, -0.573, 0.111, 0.131, 0.026, i % 2 ? cream : brass, Fx.lamp);
  }
}
function beans(k: Kit) {
  k.local(2.46, 0.238, 2.346, 0, () => espressoMachine(k));
  for (let i = 0; i < 6; i++) cup(k, -1.398 + i * 0.675, 1.497, 1.657);
  for (let j = 0; j < 3; j++) {
    const x = -1.514 + j * 0.489;
    for (let i = 0; i < 3; i++) {
      k.post(x, 1.525 + i * 0.054, 1.18, 0.199, 0.054, cream, Fx.porcelain, 12);
    }
  }
}
function workshop(k: Kit) {
  for (let j = 0; j < 3; j++) {
    k.local(-2.684 + j * 0.806, y, 1.372, 0.214 - j * 0.077, () =>
      k.scale(0.316, () => {
        chick(k, j);
        for (const d of [-1, 1]) k.local(0.792 * d, 1.08, 0.147, 0, () => feathers(k, j, d));
      }),
    );
    k.local(0.989 + j * 0.827, y + (0.353 - j * 0.044), 1.433, -0.087, () =>
      gear(k, 0.32 - j * 0.04, 16, j % 2 ? teal : brass),
    );
  }
}
export function podium(k: Kit, i: number) {
  k.box(0, 2.367, -1.051, 7.114, 2.164, 0.329, oak, Fx.woodgrain);
  for (let j = 0; j < 3; j++) {
    const h = 1.461 + j * 0.537;
    k.box(0, h, -0.721, 6.914, 0.079, 0.477, ink, Fx.panel);
    for (const d of [-1, 1])
      for (let n = 0; n < 4; n++) {
        const x = d * (1.124 + 0.636 * n),
          c = [0xc34f33, teal, 0xe89743, ink][(j + i + n) % 4];
        k.box(x, h + 0.263, -0.716, 0.586, 0.404, 0.361, c, Fx.lacquer);
        k.box(x, h + 0.286, -0.53, 0.341, 0.128, 0.037, cream);
        k.box(x, h + 0.279, -0.512, 0.151, 0.031, 0.044, ink);
      }
  }
  const name = ["BRASS", "SOUND", "ROAST", "TOYS"][i];
  if (i !== 1) raisedLetters(k, name, 0, 2.892, -0.844, 0.235, cream, 1.114, Fx.lamp);
  const display = [jazz, music, beans, workshop][i];
  display(k);
}
