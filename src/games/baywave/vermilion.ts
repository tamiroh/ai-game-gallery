import { BridgeCables } from "./bridge-cables";
import { Fx, type V } from "./kit";
import { height, redBridge } from "./map";
import { cream, iron, type Scenery } from "./scenery";

const scarlet = 0xbe3127,
  red = 0xe74728,
  rust = 0x822e28,
  amber = 0xff9863;
export function vermilion(s: Scenery) {
  const k = s.kit;
  const cables = new BridgeCables(s);
  const { x, start, end } = redBridge;
  const at = (z: number, u: number, h: number): V => [x + u, height(x, z) + h, z];
  for (const z of [743, 942]) {
    const h = height(x, z);
    for (const dir of [-1, 1]) {
      const u = x + 8.326 * dir;
      k.box(u, -1.971, z, 6.18, 4.618, 11.682, 0x5d636d, Fx.concrete);
      k.box(u, h * 0.5 - 1.102, z, 4.573, h + 1.681, 7.886, 0x918d92, Fx.concrete);
      for (const side of [-1, 1]) {
        k.box(u + side * 2.361, h * 0.5 - 1.101, z, 0.492, h + 1.211, 3.779, 0xa79a92, Fx.concrete);
        k.box(u + side * 2.239, 1.264, z, 0.263, 1.309, 7.356, iron);
      }
      for (let i = -3; i < 4; i++) k.box(u + dir * 2.426, 1.26, z + i * 1.15, 0.26, 1.26, 0.418, 0xeb942d);
      k.box(u + dir * 3.001, 1.58, z, 0.276, 0.236, 2.361, 0x6bfff3, Fx.lamp);
    }
    k.box(x, h - 2.288, z, 22.66, 1.483, 9.314, 0xaca6a1, Fx.concrete);
    k.box(x, h - 1.584, z, 22.693, 0.233, 9.351, rust);
  }
  for (let i = 0; i < 100; i++) {
    const a = start + ((end - start) * i) / 100,
      b = start + ((end - start) * (i + 1)) / 100;
    const top = -0.018,
      bottom = -1.466;
    k.quad(at(a, 11, top), at(a, -11, top), at(b, -11, top), at(b, 11, top), 0xbaafa3, Fx.tile);
    k.quad(at(a, -11, bottom), at(a, 11, bottom), at(b, 11, bottom), at(b, -11, bottom), 0x534b5a, Fx.panel);
    for (const dir of [-1, 1]) {
      const u = dir * 10.883;
      const start = dir === 1 ? a : b,
        end = dir === 1 ? b : a;
      k.quad(at(start, u, bottom), at(start, u, top), at(end, u, top), at(end, u, bottom), rust, Fx.siding);
      k.rod(at(a, u, -1.484), at(b, u, -1.484), 0.312, scarlet, Fx.paint, 4, 0.312, false);
      k.rod(at(a, u, -0.091), at(b, u, -0.091), 0.228, red, Fx.paint, 4, 0.228, false);
      k.rod(at(a, u, 0), at(a, u, 1.49), 0.106, red, Fx.paint, 6);
      for (const h of [0.293, 0.683, 1.071, 1.46]) {
        const r = h > 1.4 ? 0.091 : 0.044;
        k.rod(at(a, u, h), at(b, u, h), r, h > 1.4 ? cream : red, Fx.paint, 5, r, false);
      }
      if (i % 4 === 1) {
        k.rod(at(a, u, 1.524), at(a, u, 1.725), 0.137, amber, Fx.lamp, 6);
        k.rod(at(a, u, -1.47), at(b, u, -1.47), 0.192, amber, Fx.lamp, 5);
      }
    }
  }
  for (const side of [-1, 1]) {
    const arch = (i: number, raise: number, offset = 0): V => {
      const t = i / 24;
      return [x + side * (9.31 + offset), 29.514 + raise + 47.346 * (1 - (t * 2 - 1) ** 2), 743 + 199 * t];
    };
    for (let i = 0; i < 24; i++) {
      for (const h of [0, 4.733]) {
        const a = arch(i, h),
          b = arch(i + 1, h);
        k.rod(a, b, 0.787, h ? red : scarlet, Fx.paint, 6, 0.787, false);
        k.rod(arch(i, h, 0.716), arch(i + 1, h, 0.716), 0.124, amber, Fx.lamp, 5, 0.124, false);
      }
      k.rod(arch(i, 0), arch(i, 4.733), 0.421, scarlet, Fx.paint, 5);
      const h = i % 2 ? 4.73 : 0;
      k.rod(arch(i, h), arch(i + 1, 4.733 - h), 0.416, red, Fx.paint, 4);
      const [px, py, z] = arch(i, 0);
      if (i > 0) {
        cables.add(at(z, side * 9.309, 0.072), arch(i, 0), 0.119, cream);
        k.box(px, height(x, z) + 0.563, z, 0.666, 1.149, 0.768, red);
      }
      if (i > 1 && i < 23) {
        const [, , nz] = arch(i + 1, 0);
        k.rod([px, py + 0.09, z], [x - side * 9.31, arch(i + 1, 0)[1] + 0.09, nz], 0.247, rust, Fx.paint, 5);
        if (side === 1) {
          k.rod([px, py, z], [x - 9.31, py, z], 0.399, red, Fx.paint, 6);
          if (i % 2 === 0) k.box(x, py - 0.409, z, 3.218, 0.138, 0.254, cream, Fx.lamp);
        }
      }
    }
    for (const z of [743, 942]) {
      k.box(x + side * 9.31, 30.776, z, 1.877, 8.01, 1.961, scarlet);
      k.box(x + side * 9.31, 33.88, z, 2.261, 0.61, 2.372, rust);
      s.city.solid(x + side * 9.31, z, 2.133, 2.113, 7.196);
    }
    for (let i = 1; i < 24; i++) {
      const z = 743 + (199 * i) / 24;
      s.city.solid(x + side * 9.31, z, 0.493, 0.484, arch(i, 0)[1] - height(x, z));
      if (i % 2 === 0) {
        k.post(x + side * 9.31, arch(i, 4.733)[1] + 0.422, z, 0.202, 0.685, 0xff502d, Fx.neon);
        s.view.lamps.lamp(x + 7.111 * side, z, 15.183, 0xff6d45, 0.871);
      }
    }
  }
  cables.finish();
  s.flush(1054);
}
