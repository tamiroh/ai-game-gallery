import * as T from "three";
import { Kit, Fx, type V } from "./kit";
import { pilotStation } from "./air-tour";
import { cabinWindow } from "./cabin-window";
import { flightPanel } from "./jet-panel";
import type { Scenery } from "./scenery";
import type { Flight } from "./airport";

const graphite = 0x20253a,
  slate = 0x3b5062,
  ice = 0x90a0aa,
  black = 0x0e131f,
  gold = 0xf7a433;

function instrumentDeck(k: Kit) {
  k.box(0, -0.886, -1.294, 3.384, 1.196, 0.402, slate, Fx.paint);
  k.box(0, -0.281, -1.222, 3.476, 0.102, 0.516, graphite, Fx.rubber);
  k.box(0, -0.242, -1.228, 3.422, 0.071, 0.511, black, Fx.rubber);
  k.box(0, -0.259, -0.966, 3.485, 0.076, 0.042, 0x243848);
  k.box(-0.217, -0.559, -1.087, 1.627, 0.468, 0.031, black);
  const dial = (x: number, y: number, r: number) => {
    for (let i = 0; i < 4; i++) {
      k.rod(
        [x, y, -1.1 + i * 0.021],
        [x, y, -1.079 + i * 0.021],
        r * (1 - i * 0.096),
        [black, ice, slate, black][i],
        i === 1 ? Fx.chrome : Fx.rubber,
        14,
      );
    }
    for (let j = 0; j < 16; j++) {
      const a = (j * Math.PI) / 8;
      k.box(
        x + r * 0.601 * Math.cos(a),
        y + r * 0.601 * Math.sin(a),
        -1.013,
        r * 0.124,
        r * 0.046,
        0.004,
        0xdeeee0,
        Fx.lamp,
        0,
        0,
        a,
      );
    }
    k.rod([x + r * 0.184, y - r * 0.157, -1.009], [x - r * 0.392, y + r * 0.37, -1.009], r * 0.038, gold, Fx.lamp, 6);
  };
  for (const sign of [-1, 1]) {
    const u = sign === -1 ? -1.16 : 0.726;
    dial(u, -0.468, 0.104);
    dial(u, -0.698, 0.104);
    for (let i = 0; i < 3; i++) {
      const x = u + sign * (0.143 + 0.067 * i);
      for (let j = 0; j < 4; j++) {
        const y = -0.37 - 0.071 * j;
        k.box(x, y, -1.082, 0.056, 0.059, 0.029, black);
        k.box(
          x,
          y,
          -1.06,
          0.042,
          0.034,
          0.02,
          [0x77e8e4, ice, 0xf4e3c7, 0xd6853c][(j + i) % 4],
          i === j ? Fx.neon : Fx.paint,
        );
        k.box(x, y, -1.047, 0.027, 0.006, 0.008, slate);
      }
      k.rod([x, -0.706, -1.093], [x, -0.706, -1.024], 0.027, 0xc9c9b6, Fx.paint, 10);
    }
    for (let j = 0; j < 13; j++) {
      const u = sign * (0.283 + j * 0.076);
      k.box(u, -0.29, -0.956, 0.059, 0.037, 0.025, black);
      k.box(
        u,
        -0.29,
        -0.943,
        0.039,
        0.008,
        0.005,
        j % 6 === 1 ? gold : j % 5 === 0 ? 0x7affbd : ice,
        j % 6 === 1 || j % 5 === 0 ? Fx.neon : Fx.paint,
      );
    }
  }
  for (const x of [-0.176, 0.176]) {
    k.box(x, -0.207, -1.218, 0.318, 0.074, 0.33, graphite);
    k.box(x, -0.195, -1.053, 0.243, 0.024, 0.014, black);
    for (let j = 0; j < 5; j++)
      k.box(x - 0.09 + j * 0.045, -0.193, -1.043, 0.023, 0.005, 0.005, j === 3 ? gold : 0x79e0fb, Fx.lamp);
  }
}
function windscreen(k: Kit) {
  const strut = (a: V, b: V, r: number, col: number) => k.rod(a, b, r, col, Fx.rubber, 8);
  for (const side of [-1, 1]) {
    k.box(side * 1.682, -1.106, -0.082, 0.212, 1.836, 2.262, slate);
    k.box(side * 1.498, -0.407, -0.059, 0.261, 0.374, 2.291, graphite, Fx.rubber);
    k.box(side * 1.398, -0.223, -0.14, 0.324, 0.067, 2.123, black, Fx.rubber);
    k.box(side * 1.315, -0.382, -0.018, 0.093, 0.064, 1.684, ice, Fx.paint);
    k.box(side * 1.56, 0.146, 0.811, 0.167, 2.323, 0.253, graphite);
    k.box(side * 1.428, 0.899, -0.201, 0.171, 0.356, 1.901, slate, Fx.rubber, 0.013, -side * 0.139, side * 0.366);
  }
  k.box(0, -1.805, 0.074, 3.541, 0.274, 3.824, black, Fx.rubber);
  k.box(0, -1.419, -1.245, 3.541, 0.978, 0.673, slate);
  k.box(0, -1.181, -0.233, 0.527, 0.724, 2.137, graphite, Fx.paint);
  for (let j = 0; j < 3; j++) k.box(0, -0.813, -0.871 + j * 0.081, 0.314, 0.021, 0.064, j === 1 ? black : slate);
  for (const d of [-1, 1]) {
    const x = d * 0.073;
    k.box(x, -0.81, -0.372, 0.097, 0.032, 0.431, black);
    k.box(x, -0.76, -0.361, 0.052, 0.283, 0.049, ice, Fx.chrome, 0.255);
    k.rod([x - 0.066, -0.606, -0.314], [x + 0.066, -0.606, -0.314], 0.059, black, Fx.rubber, 12);
    k.rod([x - 0.048, -0.606, -0.314], [x + 0.048, -0.606, -0.314], 0.062, ice, Fx.paint, 12);
    for (let i = 0; i < 11; i++)
      k.box(x * 2.2, -0.804, -0.563 + i * 0.041, i % 3 === 1 ? 0.044 : 0.022, 0.011, 0.007, ice, Fx.lamp);
    for (let j = 0; j < 6; j++) {
      k.box(x * 2.872, -0.811, -0.765 + j * 0.101, 0.056, 0.036, 0.069, slate);
      k.box(x * 2.872, -0.791, -0.765 + j * 0.101, 0.026, 0.019, 0.044, j === 2 ? gold : black);
    }
    const u = d * 0.594;
    k.rod([u, -1.647, -0.99], [u, -0.75, -0.724], 0.064, graphite, Fx.rubber, 12);
    k.box(u, -0.736, -0.71, 0.167, 0.12, 0.146, black, Fx.rubber);
    k.box(u, -0.722, -0.635, 0.109, 0.044, 0.011, slate);
    for (const h of [-1, 1]) {
      strut([u, -0.739, -0.704], [u + h * 0.196, -0.794, -0.692], 0.04, graphite);
      strut([u + h * 0.196, -0.794, -0.692], [u + h * 0.213, -0.586, -0.695], 0.041, black);
      k.box(u + h * 0.211, -0.606, -0.689, 0.083, 0.068, 0.083, graphite);
      k.box(u + h * 0.211, -0.571, -0.689, 0.042, 0.013, 0.031, h === -1 ? 0xc53320 : ice);
    }
  }

  strut([0, -0.373, -1.514], [0, 1.061, -1.237], 0.054, graphite);
  strut([0, -0.373, -1.482], [0, 1.061, -1.205], 0.032, ice);
  for (const d of [-1, 1]) {
    const bottom: V = [d * 1.51, -0.303, -1.413],
      top: V = [d * 1.186, 0.845, -0.921];
    strut([0, 0.838, -1.312], top, 0.097, black);
    strut([0, -0.267, -1.506], bottom, 0.077, graphite);
    strut(bottom, top, 0.105, black);
    strut([d * 1.46, -0.296, -1.38], [d * 1.126, 0.85, -0.884], 0.091, slate);
    strut([d * 1.431, -0.26, -1.351], [d * 1.116, 0.846, -0.871], 0.042, ice);
    strut(bottom, [d * 1.691, -0.26, 0.433], 0.087, black);
    strut(top, [d * 1.335, 0.82, 0.461], 0.089, graphite);
    strut([d * 1.28, -0.222, -1.367], [d * 0.314, -0.162, -1.442], 0.014, black);
    strut([d * 0.713, -0.191, -1.413], [d * 0.064, -0.193, -1.444], 0.012, graphite);
    for (let j = 0; j < 3; j++) {
      const f = 0.175 + 0.212 * j;
      k.oval(d * (1.457 - 0.33 * f), -0.294 + 1.144 * f, -1.282 + 0.477 * f, 0.043, 0.039, 0.032, graphite, Fx.chrome);
    }
    k.box(d * 0.684, 0.741, -1.021, 1.127, 0.152, 0.117, slate, Fx.paint, 0, -d * 0.247);
    k.box(d * 0.684, 0.698, -0.952, 1.093, 0.076, 0.051, graphite, Fx.rubber, 0, -d * 0.247);
  }
  k.box(0, 0.992, -0.468, 3.772, 0.242, 3.194, slate);
  k.box(0, 0.894, -0.412, 2.26, 0.213, 1.672, graphite);
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.143;
    k.box(x, 0.749, -0.978, 0.115, 0.123, 0.377, black);
    k.box(x, 0.681, -0.969, 0.062, 0.013, 0.077, i % 3 === 0 ? gold : ice, i % 4 === 0 ? Fx.neon : Fx.chrome);
  }
}
function panel(s: Scenery, root: T.Group, path: T.CatmullRomCurve3) {
  const deck = new T.Group();
  const k = new Kit();
  windscreen(k);
  instrumentDeck(k);
  s.view.mesh(k, deck);
  deck.position.set(0, 4.408, pilotStation - 0.391);
  root.add(deck);
  const screen = flightPanel(deck, path);
  return { deck, screen };
}
export function jetCabin(s: Scenery, root: T.Group, path: T.CatmullRomCurve3) {
  const windowSeat = cabinWindow(s, root);
  let cockpit: ReturnType<typeof panel> | undefined;
  return {
    seat(index: number, t: number, q: Flight) {
      windowSeat(index);
      if (index === 2) {
        cockpit ??= panel(s, root, path);
        cockpit.deck.visible = true;
        cockpit.screen.tick(t, q);
      } else if (cockpit) cockpit.deck.visible = false;
    },
    dispose() {
      cockpit?.screen.dispose();
    },
  };
}
