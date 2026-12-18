import * as T from "three";
import { Kit, Fx, type V } from "./kit";
import { TAU } from "./map";
import { sightYaw, sideWindow, wingStation } from "./air-tour";
import type { Scenery } from "./scenery";

function surround(k: Kit) {
  const edge = (i: number, w: number, h: number, d: number): V => {
    const a = (i * TAU) / 84;
    const oval = (t: number) => Math.sign(t) * Math.pow(Math.abs(t), 0.664);
    return [w * oval(Math.cos(a)), h * oval(Math.sin(a)), -d];
  };
  const profile = [
    [0.294, 0.229, 0.367, 0x171725],
    [0.309, 0.242, 0.342, 0x121728],
    [0.316, 0.248, 0.338, 0x627688],
    [0.321, 0.251, 0.339, 0x34384a],
    [0.326, 0.255, 0.341, 0xadb7bc],
    [0.344, 0.268, 0.334, 0x8d9cab],
    [0.367, 0.287, 0.308, 0x708191],
    [0.386, 0.302, 0.287, 0x9fa9b2],
    [0.409, 0.319, 0.282, 0xd6d3c5],
    [0.411, 0.321, 0.283, 0x5a6372],
    [0.422, 0.329, 0.284, 0xd6cfbd],
    [0.913, 0.911, 0.287, 0xc5c0b3],
  ];
  for (let j = 1; j < profile.length; j++) {
    const [a, b, d] = profile[j - 1],
      [x, y, z, col] = profile[j];
    for (let i = 0; i < 84; i++)
      k.quad(
        edge(i, a, b, d),
        edge(i, x, y, z),
        edge(i + 1, x, y, z),
        edge(i + 1, a, b, d),
        col,
        j < 3 ? Fx.rubber : Fx.paint,
      );
  }
  for (const side of [-1, 1]) {
    const x = side * 0.443;
    k.box(x, 0, -0.284, 0.005, 1.36, 0.002, 0x524d59);
    k.box(x + side * 0.004, 0, -0.283, 0.003, 1.36, 0.002, 0xe0d8c9);
    for (const top of [-1, 1]) {
      const pin = edge(top * side * 7 + (side < 0 ? 42 : 0), 0.396, 0.311, 0.282);
      k.rod(pin, [pin[0], pin[1], -0.279], 0.0056, 0x394350, Fx.rubber, 12);
      k.rod([pin[0], pin[1], -0.281], [pin[0], pin[1], -0.278], 0.0042, 0xb4c2ca, Fx.chrome, 8);
    }
  }
  k.box(0, -0.349, -0.278, 1.47, 0.024, 0.044, 0x646971, Fx.rubber);
  k.box(0, -0.354, -0.247, 1.47, 0.019, 0.026, 0xbdbdaf);
  k.box(0, 0.242, -0.349, 0.304, 0.032, 0.014, 0x7d8b97);
  k.oval(0, 0.229, -0.346, 0.164, 0.031, 0.017, 0x596574, Fx.paint, 18, 8, 0, 0, 0, 0.612);
  k.oval(0, 0.231, -0.339, 0.131, 0.022, 0.021, 0xe4dbc0, Fx.paint, 16, 6, 0, 0, 0, 0.642);
  k.oval(0, -0.216, -0.364, 0.004, 0.004, 0.002, 0x545f6d, Fx.chrome);
}

export function cabinWindow(s: Scenery, root: T.Group) {
  let trim: T.Mesh | undefined;
  return (seat: number) => {
    if (!sideWindow(seat)) {
      if (trim) trim.visible = false;
      return;
    }
    if (!trim) {
      const k = new Kit();
      surround(k);
      trim = s.view.mesh(k, root);
    }
    const side = seat === 1 ? -1 : 1;
    trim.visible = true;
    trim.position.set(side * 2.012, 4.024, wingStation);
    trim.rotation.set(-0.217, sightYaw(seat) - side * 0.328, 0, "YXZ");
  };
}
