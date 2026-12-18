import * as T from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { person } from "./citizens";
import { limb } from "./limb";
import { campStage } from "./coast-walk";
import { playingAt } from "./camp-song";
import type { Grounds } from "./grounds";
import { campColors } from "./camp-colors";

const { sin, cos, PI } = Math;
const { wood, steel, white, cedar, ochre, pine } = campColors;
const angle = 0.293,
  black = 0x251c22,
  brass = 0xd89741;
const at = (u: number, v: number, z: number): V => [
  0.083 - u * cos(angle) + v * sin(angle),
  1.13 + sin(angle) * u + v * cos(angle),
  z - 0.301,
];

function dreadnought(k: Kit) {
  const edge = (t: number, v: number, w: number): V => {
    const radius = sin(PI * t) ** 0.491 * (0.168 + 0.036 * cos(10.87 * (t - 0.229)) - 0.039 * t);
    return at((t - 0.532) * 0.524, radius * v, w);
  };
  k.sheet(
    36,
    13,
    (t, v) => edge(t, 2 * v - 1, -0.072 - 0.006 * sin(PI * v)),
    (u, v) => {
      const rim = 1 - Math.pow(sin(PI * u) * sin(PI * v), 0.43);
      return tone(0xffb743, 1.113 - 0.657 * rim);
    },
    Fx.lacquer,
  );
  k.sheet(
    25,
    3,
    (u, v) => edge(u, 2 * v - 1, 0.073),
    () => wood,
    Fx.woodgrain,
  );
  for (const d of [-1, 1]) {
    k.sheet(
      36,
      3,
      (u, v) => edge(u, d, 0.152 * (v - 0.5)),
      () => 0x9f421d,
      Fx.lacquer,
    );
    for (let i = 0; i < 36; i++) {
      k.rod(edge(i / 36, d, -0.076), edge((i + 1) / 36, d, -0.076), 0.0046, white, Fx.lacquer, 6, 0.0046, false);
    }
  }
  const [x, y, z] = at(0.049, 0, -0.082);
  k.rod([x, y, z + 0.006], [x, y, z - 0.006], 0.059, black, Fx.paint, 24);
  k.ring(x, y, z - 0.005, 0.069, 0.004, white, Fx.chrome, 26);
  k.ring(x, y, z - 0.005, 0.064, 0.002, wood, Fx.lacquer, 26);
  k.ring(x, y, z - 0.005, 0.071, 0.002, ochre, Fx.lacquer, 26);
  k.rod(at(0.147, 0, -0.028), at(0.652, 0, -0.044), 0.044, wood, Fx.woodgrain, 12, 0.027);
  k.box(...at(0.366, 0, -0.075), 0.516, 0.071, 0.024, black, Fx.lacquer, 0, 0, -angle);
  k.box(...at(-0.101, 0, -0.082), 0.037, 0.163, 0.019, 0x4b2c1a, Fx.lacquer, 0, 0, -angle);
  k.rod(at(-0.099, -0.053, -0.097), at(-0.099, 0.053, -0.097), 0.0054, white, Fx.paint, 7);
  for (let i = 0; i <= 21; i++) {
    const u = 0.629 - 0.726 * (1 - 2 ** (-i / 12));
    k.rod(
      at(u, -0.034, -0.086),
      at(u, 0.034, -0.086),
      i === 0 ? 0.0047 : 0.00171,
      i === 0 ? white : brass,
      Fx.chrome,
      6,
    );
    if ([3, 5, 7, 9, 12, 15].includes(i))
      k.oval(...at(u + 0.009, 0, -0.088), 0.009, 0.009, 0.008, white, Fx.lacquer, 6, 4);
  }
  k.box(...at(0.702, 0, -0.056), 0.169, 0.092, 0.051, cedar, Fx.woodgrain, 0, 0, -angle);
  k.box(...at(0.701, 0, -0.083), 0.164, 0.081, 0.014, black, Fx.lacquer, 0, 0, -angle);
  for (let i = 0; i < 6; i++) {
    const v = 0.009 * (2.5 - i),
      d = i < 3 ? 1 : -1,
      u = 0.661 + 0.043 * (i % 3);
    const pin = at(u, 0.029 * d, -0.091);
    k.rod(at(u, 0.021 * d, -0.056), at(u, 0.056 * d, -0.056), 0.005, brass, Fx.chrome, 6);
    k.oval(...at(u, 0.06 * d, -0.056), 0.027, 0.012, 0.022, white, Fx.chrome, 8, 5, 0, 0, -angle);
    k.oval(...pin, 0.011, 0.011, 0.011, 0xb7c3bd, Fx.chrome, 7, 4);
    const nut = at(0.628, v, -0.095);
    k.rod(pin, nut, 0.0009, white, Fx.chrome, 4);
    k.rod(nut, at(-0.103, v * 1.672, -0.102), 0.0014 - 0.00011 * i, i < 3 ? 0xffd07a : white, Fx.chrome, 4);
    k.oval(...at(-0.111, v * 1.684, -0.098), 0.007, 0.007, 0.009, white, Fx.paint, 6, 4);
  }
}

function fingers(g: Grounds, root: T.Group, skin: number) {
  const k = new Kit();
  const joints = Array.from({ length: 4 }, (_, i) => {
    k.post(0, 0, 0, 0.014, 1, skin, Fx.paint, 8, 0.013);
    k.oval(0, 1, 0, 0.026, 0.358, 0.026, skin, Fx.paint, 8, 5);
    const joint = g.s.view.mesh(k, root);
    k.post(0, 0, 0, 0.013, 1, skin, Fx.paint, 8, 0.011);
    k.oval(0, 1, 0, 0.022, 0.411, 0.023, skin, Fx.paint, 8, 5);
    const finger = g.s.view.mesh(k, root);
    const up = limb(joint, finger, 0.062, 0.5, 0.00056);
    const start = new T.Vector3(),
      end = new T.Vector3();
    return ({ a, b, fret, mix }: ReturnType<typeof playingAt>) => {
      const mid = 0.603 - 0.037 * fret;
      const point = (stops: typeof a.stops): V => {
        const stop = stops[i];
        if (!stop) return at(mid + 0.046 - 0.03 * i, -0.047, -0.112);
        const u = 0.629 - 0.726 * (1 - 2 ** (-(stop.fret - 0.241) / 12));
        return at(u, 0.009 * (2.5 - stop.string), -0.104);
      };
      const p = point(a.stops),
        q = point(b.stops);
      start.set(...at(mid + 0.046 - 0.03 * i, -0.068, -0.092));
      end.set(
        p[0] + (q[0] - p[0]) * mix,
        p[1] + (q[1] - p[1]) * mix,
        p[2] + (q[2] - p[2]) * mix - 0.026 * sin(PI * mix),
      );
      up(start, end, 0, 0, -1);
    };
  });
  return (motion: ReturnType<typeof playingAt>) => {
    for (const move of joints) move(motion);
  };
}

function sleeves(g: Grounds, root: T.Group, coat: number, skin: number, d: number) {
  const k = new Kit(),
    { s } = g;
  k.oval(0, 0.042, 0, 0.183, 0.421, 0.188, coat, Fx.paint, 12, 6);
  k.post(0, 0, 0, 0.091, 0.916, coat, Fx.paint, 11, 0.073);
  k.oval(0, 0.938, 0, 0.153, 0.387, 0.148, coat, Fx.paint, 12, 7);
  const upper = s.view.mesh(k, root);
  k.post(0, 0, 0, 0.071, 0.824, coat, Fx.paint, 9, 0.061);
  k.post(0, 0.794, 0, 0.069, 0.111, tone(coat, 0.711), Fx.paint, 9, 0.067);
  k.post(0, 0.872, 0, 0.052, 0.13, skin, Fx.paint, 9, 0.047);
  const lower = s.view.mesh(k, root);
  k.oval(0, 0, 0, 0.131, 0.121, 0.089, skin, Fx.paint, 10, 7);
  k.oval(-0.061 * d, 0.018, 0.011, 0.041, 0.092, 0.047, skin, Fx.paint, 9, 5, 0, 0, 0.616 * d);
  if (d === 1)
    for (let j = 0; j < 4; j++) {
      k.oval((j - 1.5) * 0.026, -0.052, 0.017, 0.032, 0.087, 0.043, skin, Fx.paint, 7, 4, -0.451 * d, 0, 0.311 * d);
    }
  if (d === 1) k.tri([-0.061, 0.009, 0.013], [-0.076, 0.004, 0.043], [-0.063, -0.03, 0.028], pine);
  const hand = s.view.mesh(k, root);
  const update = d > 0 ? limb(upper, lower, 0.409, 0.568, 0.067) : limb(upper, lower, 0.327, 0.498, 0.0086);
  const shoulder = new T.Vector3(0.202 * d, 1.307, 0.01);
  return ({ touch, fret, strum, string }: ReturnType<typeof playingAt>) => {
    const stop = d > 0 ? 0.034 + 0.018 * touch : 0.603 - 0.037 * fret;
    const y = d > 0 ? strum + 0.047 - string * 0.012 : -0.083 + 0.003 * touch;
    hand.position.set(...at(stop, y, d === 1 ? -0.175 + 0.013 * touch : -0.058));
    hand.rotation.set(d > 0 ? 0.286 + strum : 0.032, d * 0.137, d === 1 ? -0.837 - 1.641 * strum : -0.327);
    if (d > 0) update(shoulder, hand.position, 0.933, 0.712, -0.883);
    else update(shoulder, hand.position, -0.981, -0.331, 0.221);
  };
}
export function guitarist(g: Grounds) {
  const { s } = g;
  const { x, z, yaw } = campStage;
  const root = new T.Group(),
    k = new Kit();
  s.view.scene.add(root);
  root.position.set(x, -0.223, z);
  root.rotation.y = yaw;
  const { skin, coat } = person(k, 4691, "seated", false, undefined, new Kit());
  dreadnought(k);
  s.view.mesh(k, root);
  const press = fingers(g, root, skin);
  const pluck = sleeves(g, root, coat, skin, 1),
    hold = sleeves(g, root, coat, skin, -1);
  const u = x - g.x,
    v = z - g.z;
  g.detail(
    u,
    v,
    121,
    (k) => {
      k.post(0, 0.061, 0, 0.274, 0.524, cedar, Fx.bark, 13, 0.231);
      k.post(0, 0.522, 0, 0.283, 0.091, ochre, Fx.woodgrain, 16);
      for (let j = 0; j < 6; j++)
        k.post(0.213 * cos(j * 1.047), 0.117, 0.213 * sin(j * 1.047), 0.026, 0.364, steel, Fx.chrome, 6);
    },
    yaw,
  );
  g.solid(u, v + 0.177, 1.254, 1.044, 1.703);
  g.lamp(u - 0.171, v + 0.788, 4.233, 0xffb469, 0.442);
  return (t: number) => {
    const eye = s.view.camera.position;
    root.visible = Math.hypot(eye.x - x, eye.z - z, eye.y) < 84.533;
    if (!root.visible) return;
    const beat = t * 1.5 * 2 * PI;
    root.rotation.y = yaw + 0.063 * sin(beat * 0.125);
    root.rotation.x = 0.033 + 0.021 * cos(beat);
    root.position.y = -0.223 + 0.008 * sin(beat);
    const motion = playingAt(t);
    pluck(motion);
    hold(motion);
    press(motion);
  };
}
