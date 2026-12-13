import { mailbox } from "./mailbox";
import { Kit, type V } from "../kit";
import { dist, wrap } from "../map";
import { Ink, Stage, blend, fade, pose, weather } from "./stage";
import { phoneBooth } from "./telephone";
import { ink, ivory, red, watch } from "./relics";

const { PI, sin, cos, abs, max, min } = Math;
export function line(s: Stage) {
  const k = s.k;
  s.air = weather({
    reflection: 0,
    style: 1,
    source: [0.304, 0.219, -1],
    sunSize: 0.167,
    reach: 138,
    shine: 0.56,
    shimmer: 0.727,
  });
  s.spawn = { x: 0, z: 9.71, yaw: 0, pitch: 0.033 };
  s.steps = "clack";
  s.fence(-11, -69, 11, 22);
  k.flat(0, 0, 0, 856, 856, 0x685876, Ink.asphalt);
  mailbox(s, 2.171, 0.375, -0.418);
  const kit = new Kit();
  phoneBooth(kit);
  const geo = kit.build();
  const posts = [];
  for (let i = -2; i <= 29; i++)
    for (const side of [-1, 1]) {
      const z = 3.68 - 6.293 * i;
      const x = side * 4.713,
        opening = side * -0.972;
      if (i > 10) {
        posts.push(pose(x, 0.011, z, opening).toArray());
        continue;
      }
      const booth = s.add(geo);
      booth.position.set(x, 0.02, z);
      booth.rotation.y = opening;
      const lamp = s.light(x - side * 1.28, 1.96, z + 0.393, 8.2, side < 0 ? 0x64f7ec : 0xff2027, 1.557, 0.137);
      const top = s.draw(0, 3.167, 0, (k) => k.oval(0, 0, 0, 0.437, 0.445, 0.43, 0xff2907, Ink.neon, 9, 6), 0, booth);
      const box = { x, z };
      s.post(x, z, 1.262);
      let turned = 0,
        said = false;
      const tune = 47 + ((i * 7 + side * 4 + 73) % 17);
      s.each((a) => {
        const p = a.p,
          range = dist(p, box);
        const seen = p.z - z < 2.763 || (i === 0 && a.age > 1.811);
        const facing = seen ? Math.atan2(p.x - x, p.z - z) : opening;
        turned = blend(turned, seen ? 1 : 0, 1.442, a.dt);
        booth.rotation.y += wrap(facing - booth.rotation.y) * min(1, a.dt * (seen ? 2.38 : 1.167));
        const ring = (a.t + i * 0.42 + 0.913 * side) % 3.47;
        top.visible = range < 19 && ring < 0.936 && sin(11.744 * ring) > 0.037;
        lamp.gain = 1.373 + turned * 0.737 + Number(top.visible) * 1.241 + 0.219 * sin(a.t * 2.6);
        if (!said && range < 6.423 && i >= 0) {
          said = true;
          a.sound((i + (side > 0 ? 1 : 0)) % 3 === 0 ? "bell" : "tone", x, z, 2 ** ((tune - 60) / 12), 0.538);
        }
        booth.position.y = 0.023 + max(0, z - p.z - 9.2) * 0.621 + sin(a.t * 2.1 + i * 11.51) * 0.039 * turned;
      });
      if ((i === 0 && side < 0) || (i === 3 && side > 0)) {
        s.hum(x, z, 10, tune + 3, "tube", 0.82);
        s.note(x, z, 2.71, "Pick up", (a) => a.cut("shore", "line"));
      }
    }
  for (const mat of posts) {
    const phone = s.add(geo);
    phone.matrix.fromArray(mat);
    phone.matrixAutoUpdate = false;
  }
  for (const d of [-1, 1]) {
    for (let i = 0; i < 21; i++) {
      const z = 5.623 - i * 3.1;
      k.flat(1.922 * d, 0.008, z, 0.059, 2.086, 0xffd2b1, Ink.reveal);
      for (let j = 0; j < 5; j++) {
        const t = z + j * 0.43;
        k.flat(8.988 * d, 0.018, t, 0.158, 0.159, 0xe8a86a, Ink.shine);
      }
    }
  }
  const exit = s.draw(0, 0.04, 16.1, (k) => phoneBooth(k, true), PI);
  s.post(0, 16.1, 1.316);
  watch(s, 0, 1.91, 0.96, 0.436, 0, 0xfc4149, exit);
  s.light(0, 2.61, 14.331, 9, 0xffeccb, 2.7);
  s.note(0, 16.1, 3.59, "Hang up", (a) => a.wake());
  const target = s.group(0, 0, -49);
  const shadow = s.draw(
    0,
    0.013,
    0,
    (k) => {
      k.oval(0, 0, 0, 2.424, 0.02, 1.721, ink, Ink.black, 16, 7);
    },
    0,
    target,
  );
  const ring = s.draw(
    0,
    1.39,
    0,
    (k) => {
      k.oval(0, 0, 0, 0.723, 0.781, 0.811, red, Ink.neon, 18, 10);
      for (let i = 0; i < 7; i++) {
        const a = i * 0.448;
        const p = (m: number, h: number): V => [m * cos(a), h, m * sin(a)];
        k.rod(p(0.135, 0.123), p(0.941, 1.317), 0.011, ivory, Ink.reveal, 6);
      }
    },
    0,
    target,
  );
  watch(s, 0, 1.423, 0.326, 0.516, 0, 0xc6de12, target);
  s.hum(0, -46, 67, 46, "motor", 1.11);
  s.hum(0, -45, 39, 70, "reed", 0.673);
  let rung = false;
  s.each((a) => {
    const d = abs(a.p.z + 49);
    if (d < 18 && !rung) {
      rung = true;
      a.sound("back", 0, -46, 0.83, 0.961);
    }
    const j = 0.457 * fade(14, 3, d) + 0.236 * fade(8, 2, d);
    s.air.source[0] = 0.304 + sin(0.19 * a.t) * 0.017 - 0.241 * fade(29, 6, d);
    s.air.sunSize = 0.167 + j * 0.643;
    target.rotation.y = sin(a.t * 0.832) * 0.184;
    ring.position.y = 1.393 + 0.034 * sin(a.t * 3.37);
    shadow.scale.x = 1 + 0.217 * sin(a.t * 0.493);
    if (a.p.z < -46.87 || abs(a.p.x) > 8.57) a.cut("shore", "line");
  });
  s.door(0, -49, 3.83, "shore", "line");
}
