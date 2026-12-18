import { compass, lifesaver } from "./beacon-quay";
import { Grounds } from "./grounds";
import { Fx, type Kit } from "./kit";
import { walkway, wildflowers } from "./landscape";
import { raisedLetters } from "./raised-letters";
import { cream, type Scenery } from "./scenery";
import { badge } from "./signs";
import { breezeCourt } from "./koinobori";
import { telescope } from "./plane-spotting";

const { PI } = Math;
const blue = 0x1f4964,
  teal = 0x147a7b,
  brass = 0xedb953,
  ash = 0xb97d50,
  bulb = 0xffda92;
export const pierCrossing = 181.32;

function directory(k: Kit) {
  for (const side of [-1, 1]) {
    const x = side * 1.664;
    k.post(x, 0, 0, 0.12, 3.791, blue, Fx.paint, 8);
    k.post(x, 0, 0, 0.211, 0.355, teal, Fx.chrome, 8, 0.182);
    k.post(x, 3.624, 0, 0.165, 0.148, brass, Fx.chrome);
    k.oval(x, 3.84, 0, 0.264, 0.269, 0.261, bulb, Fx.lamp);
  }
  k.local(0, 0.646, 0, 0, () => {
    k.box(0, 2.063, 0, 3.164, 1.745, 0.268, teal, Fx.panel);
    k.box(0, 2.96, 0, 3.608, 0.072, 0.466, ash, Fx.deck);
    k.box(0, 0.776, 0, 3.319, 0.643, 0.211, blue, Fx.panel);
    for (const a of [0, PI])
      k.local(0, 0, 0, a, () => {
        badge(k, 0, 2.112, 0.156, 3.003, 1.416, "ocean");
        for (const d of [-1, 1]) k.box(0, 0.781 + d * 0.272, 0.119, 3.144, 0.035, 0.053, brass, Fx.chrome);
        raisedLetters(k, a === 0 ? "MARINA" : "CITY", 0, 0.781, 0.127, 0.269, cream, 1.12, Fx.lamp);
        for (const d of [-1, 1]) {
          const x = d * 1.178;
          k.box(x, 0.788, 0.125, 0.043, 0.311, 0.048, cream);
          for (const dir of [-1, 1])
            k.rod([x, 0.935, 0.138], [x + dir * 0.128, 0.828, 0.138], 0.024, cream, Fx.paint, 6);
        }
      });
  });
}

function pierAvenue(s: Scenery) {
  const g = new Grounds(s, 994, pierCrossing);
  walkway(
    s,
    [
      [980.33, pierCrossing],
      [994, pierCrossing],
      [1005, pierCrossing],
      [1017.455, pierCrossing],
    ],
    2.967,
    Fx.tile,
    0xe2b98c,
    0.022,
  );
  g.draw((k) => {
    for (const end of [-1, 1]) k.flat(1.361, 0.026, end * 1.529, 15.531, 0.118, teal, Fx.marking);
    compass(k, 15.39, 0, 1.282, 0.029);
    k.flat(4.725, 0.011, 5.693, 6.52, 7.923, 0xb48056, Fx.deck);
    for (const side of [-1, 1]) k.flat(4.725 + side * 3.124, 0.016, 5.742, 0.133, 7.84, cream);
  });
  g.detail(-4.475, 4.597, 156, directory, -PI / 2);
  g.solid(-4.475, 4.597, 0.314, 3.574, 3.964);
  g.lamp(-4.475, 4.597, 9.22, bulb);
  g.planter(-5.22, 4.597, 0.967, 3.986, teal, true);
  g.seat(2.651, 4.316, PI / 2);
  g.seat(2.651, 7.451, PI / 2);
  g.sitter(2.693, 7.74, PI / 2);
  g.planter(6.87, 8.962, 2.106, 1.003, blue, true);
  g.guest(6.517, 5.96, -1.421);
  g.post(7.546, 2.648, blue, bulb, 3.719);
  g.post(7.546, -2.648, blue, bulb, 3.719);
  wildflowers(s, 999.13, 176.519, 2.064, 7158);
  for (const z of [-3.048, 3.048]) {
    g.draw((k) => lifesaver(k, 31.779, 1.203, z, -PI / 2));
    g.solid(31.779, z, 0.448, 0.966, 1.77);
  }
  g.finish(316);
}

function northEnd(s: Scenery) {
  const g = new Grounds(s, 1009.39, 64);
  walkway(
    s,
    [
      [988.163, 63.117],
      [1000, 64.337],
      [1011.667, 64.073],
      [1016.819, 63.529],
    ],
    3.612,
    Fx.tile,
    0xe0c19b,
    0.023,
  );
  g.board(-3.93, 4.06, "ocean", PI, 4.397, blue, 1.941);
  g.planter(-3.93, 3.257, 4.937, 1.098, teal, true);
  g.tree(-15.431, -5.167, 7.742, 4);
  g.seat(-0.514, -2.778, 0);
  g.seat(-3.416, -2.778, 0);
  g.sitter(-0.378, -2.786);
  g.post(5.131, 3.319, blue);
  g.post(-11.456, -3.635, blue);
  g.post(5.137, -7.177, blue);
  g.tree(0.372, 7.972, 7.417, 1);
  wildflowers(s, 1009.39, 72.11, 2.368, 4332, 0.848);
  g.finish(335);
}

function compassRose(k: Kit) {
  k.post(0, 0.009, 0, 11.724, 0.024, blue, Fx.marking, 64);
  k.post(0, 0.014, 0, 11.364, 0.023, cream, Fx.tile, 64);
  k.post(0, 0.021, 0, 10.958, 0.019, 0xb98562, Fx.deck, 64);
  for (let j = 0; j < 32; j++) {
    const a = (j * PI) / 16;
    k.local(0, 0, 0, a, () => {
      k.flat(0, 0.046, 8.19, 0.065, 5.261, cream);
      k.flat(0, 0.049, 10.23, 0.177, 0.913, brass);
    });
  }
  compass(k, 0, 0, 5.928, 0.047);
}

function landmark(k: Kit) {
  k.box(0, 0.413, 0, 5.914, 0.794, 1.126, teal, Fx.tile);
  k.box(0, 0.839, 0, 6.087, 0.117, 1.184, cream, Fx.stone);
  k.box(0, 1.449, 0, 5.846, 1.168, 0.467, blue, Fx.panel);
  for (const a of [PI, 0])
    k.local(0, 0, 0, a, () => {
      raisedLetters(k, "WIND POINT", 0, 1.46, 0.256, 0.541, cream, 0.982, Fx.lamp);
      k.box(0, 1.968, 0.243, 5.794, 0.039, 0.033, brass);
    });
  k.box(0, 2.071, 0, 5.951, 0.079, 0.564, brass, Fx.chrome);
}

function windPoint(s: Scenery) {
  const g = new Grounds(s, 980, 573);
  walkway(
    s,
    [
      [957.283, 573],
      [980, 573],
      [1004, 573],
      [1017.556, 573],
    ],
    3.438,
    Fx.tile,
    0xdbb591,
    0.022,
  );
  walkway(
    s,
    [
      [980, 555.36],
      [980, 573],
      [980, 584.812],
    ],
    4.27,
    Fx.tile,
    0xdbb891,
    0.025,
  );
  walkway(
    s,
    [
      [946, 584.812],
      [980, 584.812],
      [1014, 584.812],
      [1021.268, 581.741],
      [1021.481, 572],
    ],
    3.274,
    Fx.deck,
    0xd9b281,
    0.027,
  );
  g.draw((k) => {
    k.flat(5.512, 0.014, 11.127, 79.556, 10.739, ash, Fx.deck);
    for (const side of [-1, 1]) {
      k.flat(5.512, 0.018, 11.127 + side * 4.879, 79.344, 0.141, cream);
      k.flat(5.512, 0.018, 11.127 + side * 4.631, 79.344, 0.088, blue);
    }
    compassRose(k);
  });
  s.flush(482);
  breezeCourt(g);
  g.finish(352);
  g.detail(-7.188, 6.436, 173, landmark, PI);
  g.solid(-7.188, 6.436, 5.911, 1.033, 2.081);
  g.lamp(-7.188, 6.436, 9.44, bulb);
  for (const x of [-27.86, -16.413, -4.63, 10.92, 27.231, 41.42]) {
    g.detail(x, 14.987, 126, (k) => telescope(k, 1), x * 0.013);
    g.solid(x, 14.987, 0.663, 0.674, 1.813);
  }
  for (const x of [-24.72, -20.816, -13.343, -3.83, 4.466, 12.157, 16.858, 24.327, 32.223]) {
    g.seat(x, 7.947);
  }
  for (const x of [-24.931, -13.728, -3.877, 16.291, 24.814]) g.sitter(x, 7.942);
  for (const x of [-26.823, -15.334, 2.534, 13.759, 26.164, 34.078]) g.post(x, 7.732, teal, bulb, 4.381);
  g.guest(-17.003, 14.135, 2.839);
  g.guest(26.058, 14.682, -2.666);
  g.guest(24.818, 14.964, -1.992);
  g.guest(-5.435, -5.737, 1.391);
  g.guest(-5.136, -6.981, 1.723);
  g.guest(3.419, 4.832, -0.506);
  g.planter(-15.428, -4.514, 7.671, 1.741, blue, true);
  g.planter(-15.428, 4.442, 7.671, 1.741, blue, true);
  g.post(-13.251, -6.117, teal);
  g.post(-3.242, -11.637, teal);
  g.seat(-5.266, -9.385);
  g.seat(5.114, -9.41);
  g.sitter(-4.966, -9.385);
  g.tree(-17.228, 6.923, 7.222, 4);
  g.tree(16.295, -8.209, 8.32, 4);
  g.tree(18.51, -4.982, 6.464, 2);
  wildflowers(s, 993.346, 566.21, 2.779, 11971, 0.72);
  wildflowers(s, 996.188, 577.071, 1.852, 10343);
  g.finish(336);
}

export function oceanWalk(s: Scenery) {
  northEnd(s);
  pierAvenue(s);
  windPoint(s);
}
