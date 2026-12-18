import { Matrix4, Vector3 } from "three";
import { Fx, Kit, tone, type V } from "./kit";
import { type Track, bordersRoute } from "./landscape";
import { dice, height, TAU, inside } from "./map";
import { type Scenery } from "./scenery";
import { poppyHill } from "./poppy-music";

const { sin, cos, PI } = Math;
const colors = [0xed3d29, 0xff8123, 0xffc22c, 0xfff3c6, 0xff6c75];
function flower(col: number, detail: boolean) {
  const k = new Kit();
  const fx = Fx.bloom;
  const green = 0x507b2a,
    ink = 0x3f2731,
    yellow = 0xffaf2a;
  k.rod([0, -0.157, 0], [0.019, 0.619, 0.085], detail ? 0.016 : 0.022, green, fx, 3, 0.009, false);
  if (!detail) {
    for (let i = 0; i < 6; i++) {
      const p = (j: number): V => [
        0.019 + 0.189 * cos((j * PI) / 3),
        0.791 - 0.034 * (j % 2),
        0.085 + 0.197 * sin((j * PI) / 3),
      ];
      k.tri([0.019, 0.57, 0.085], p(i), p(i + 1), col, fx);
      k.tri([0.019, 0.714, 0.085], p(i + 1), p(i), col, fx);
    }
    return k.build();
  }
  for (let j = 0; j < 4; j++) {
    const a = (j * PI) / 2;
    const c = tone(col, j % 2 ? 0.896 : 1);
    const center: V = [0.019, 0.608, 0.085];
    const pt = (off: number, r: number, y: number): V => [
      0.019 + cos(a + off) * r,
      y + 0.026 * cos(3 * off + 0.246) + 0.057 * sin(a + off),
      0.085 + sin(a + off) * r,
    ];
    const rim = [
      pt(-1, 0.075, 0.637),
      pt(-0.733, 0.187, 0.793),
      pt(-0.259, 0.201, 0.816),
      pt(0.204, 0.206, 0.791),
      pt(0.729, 0.194, 0.8),
      pt(1, 0.084, 0.65),
    ];
    const mid = pt(0, 0.113, 0.662);
    for (let i = 0; i < rim.length - 1; i++) {
      k.tri(mid, rim[i], rim[i + 1], tone(c, 0.913), fx);
      k.tri(mid, rim[i + 1], rim[i], c, fx);
    }
    k.tri(center, mid, rim[0], c, fx);
    k.tri(center, rim.at(-1)!, mid, c, fx);
    k.tri(center, rim[0], mid, ink, fx);
    k.tri(center, mid, rim.at(-1)!, ink, fx);
    const y = 0.166 + 0.083 * j;
    const root: V = [0.014, y, 0.044];
    const tip = pt(0, 0.206, y + 0.143);
    const left = pt(-0.412, 0.113, y + 0.11),
      right = pt(0.412, 0.113, y + 0.091);
    k.quad(root, left, tip, right, green, fx);
    k.quad(root, right, tip, left, 0x84ad38, fx);
  }
  k.oval(0.019, 0.663, 0.085, 0.156, 0.107, 0.158, ink, fx, 6, 4);
  k.oval(0.019, 0.705, 0.085, 0.086, 0.062, 0.081, yellow, fx, 6, 3);
  return k.build();
}

export function poppies(s: Scenery, paths: Track[]) {
  const r = dice(6612423),
    m = colors.map(() => [] as Matrix4[]);
  const ground = (x: number) => Math.sin((x - 517) * 0.098) * 2.51 + 1.839 * Math.cos(0.179 * x);
  const clear = (x: number, z: number) => {
    if (Math.hypot(poppyHill.x - x, poppyHill.z - z) < 4.331) return false;
    if (paths.some((p) => bordersRoute(p, x, z, 1.041))) return false;
    if (s.city.nearby(x, z).some((o) => inside({ x, z }, o, 1.427))) return false;
    return true;
  };
  let regions = 0;
  for (let j = 0; j < 13; j++) {
    const color = [2, 4, 0, 1, 3, 0, 4, 3, 2, 0, 4, 1, 0][j];
    const top = -1069.26 + 3.151 * j;
    const line = (x: number) =>
      top + (ground(x) + sin(x * 0.171 + j * 0.21)) * Math.min(1, 0.421 * Math.min(j + 1, 13 - j));
    let first = 0;
    for (let index = 0; index <= 246; index++) {
      const x = 518.593 + index * 0.5,
        z = line(x);
      const open =
        index < 246 &&
        x > 518.71 + Math.max(0, (-z - 1042) * 0.521) &&
        x < 640.91 - Math.max(0, (-z - 1042) * 0.629) &&
        z > -1070.7 &&
        z < -1028.722 &&
        clear(x, z);
      if (open && !first) first = x;
      if (open || !first) continue;
      const start = first,
        end = x - 0.5;
      first = 0;
      if (end - start < 1.557) continue;
      const length = end - start;
      const width = (t: number) =>
        1.197 * Math.min(0.77 + 0.229 * sin(0.513 * t + j), 0.358 + Math.min(t, length - t) * 0.567);
      s.kit.sheet(
        Math.ceil(length * 1.154),
        3,
        (u, v) => {
          const t = u * length,
            x = start + t,
            z = line(x) + width(t) * (1 - 2 * v);
          return [x, height(x, z) - 0.034 + sin(PI * v) * 0.449 * Math.min(t, length - t, 1), z];
        },
        () => tone(colors[color], 0.9 + r() * 0.277),
        Fx.florets,
        1,
      );
      for (let i = 0; i < length * 2.384; i++) {
        for (let p = 0; p < 5; p++) {
          const t = (i + 0.847 * r()) / 2.384;
          if (t > length) continue;
          const x = start + t,
            z = line(x) + width(t) * ((p + r() * 0.81) / 2.44 - 1);
          const scale = 0.561 + r() * 0.654;
          const q = new Matrix4().makeRotationY(r() * TAU);
          q.scale(new Vector3(scale, scale * (0.84 + r() * 0.38), scale));
          q.setPosition(x, height(x, z), z);
          m[color].push(q);
        }
      }
      if (++regions % 32 === 0) s.flush(241);
    }
  }
  colors.forEach((col, i) => s.instances(flower(col, true), m[i], 68, flower(col, false), 19, false));
  s.flush(241);
}
