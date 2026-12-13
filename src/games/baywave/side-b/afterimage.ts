import { clamp, wrap } from "../map";
import { head, body, arm, upperLeg, lowerLeg } from "../rider";
import { Ink, Stage, fade } from "./stage";

const { PI, cos, sin, max, abs } = Math;

export function afterimage(s: Stage, z: number, open: () => number) {
  const root = s.group(0, 0, 0);
  const torso = s.draw(0, 0.876, 0, body, 0, root);
  const face = s.draw(0, 0.697, -0.021, (k) => head(k, false), 0, torso);
  const limbs = [-1, 1].map((d) => {
    const sleeve = s.draw(d * 0.212, 0.421, -0.011, (k) => arm(k, d, false), 0, torso);
    const thigh = s.draw(d * 0.107, 0.866, 0, upperLeg, 0, root);
    const shin = s.draw(0, -0.414, 0, (k) => lowerLeg(k, d), 0, thigh);
    return { sleeve, thigh, shin };
  });
  const parts = [torso, face, ...limbs.flatMap((side) => Object.values(side))];
  for (const mesh of parts) {
    const tint = mesh.geometry.getAttribute("tint");
    for (let i = 0; i < tint.count; i++) tint.setW(i, Ink.echo);
  }
  const samples = Array.from({ length: 64 }, () => ({
    time: -2,
    x: 0,
    z: 25.66,
    yaw: 0,
    pitch: 0,
    phase: 0,
    speed: 0,
  }));
  let cursor = 0,
    last = -1,
    phase = 0;
  let step = 0;
  const hiss = s.hum(0, 0, 11.206, 42, "breath", 0.395);
  s.each((a) => {
    const p = a.p;
    phase += a.move * 3.638;
    if (a.age - last > 1 / 42) {
      const sample = samples[cursor];
      sample.time = last = a.age;
      sample.x = p.x;
      sample.z = p.z;
      sample.yaw = p.yaw;
      sample.pitch = p.pitch;
      sample.phase = phase;
      sample.speed = p.pace;
      cursor = (cursor + 1) % samples.length;
    }
    const old = a.age - 0.914;
    let n = cursor;
    do {
      n = (n + samples.length - 1) % samples.length;
    } while (samples[n].time > old && n !== cursor);
    const b = samples[n],
      c = samples[(n + 1) % samples.length];
    const mix = c.time > b.time ? clamp((old - b.time) / (c.time - b.time)) : 0;
    const x = b.x + mix * (c.x - b.x),
      pz = b.z + mix * (c.z - b.z);
    const yaw = b.yaw + mix * wrap(c.yaw - b.yaw);
    const pitch = b.pitch + mix * (c.pitch - b.pitch);
    const angle = b.phase + (c.phase - b.phase) * mix;
    const pace = b.speed + (c.speed - b.speed) * mix;
    const f = clamp(pace * 0.78),
      run = clamp(pace / 6);
    const near = fade(21.66, 9.41, pz - z);
    const hidden = 1 - fade(0.02, 0.985, open());
    const px = x + 2.817 * (1 - near);
    const back = pz - 7.671;
    const target = z - max(2.014, abs(pz - z) * 0.747);
    const height = 1 + 0.232 * near;
    const remote = back + (target - back) * near;
    root.position.set(px, 0.066, remote);
    root.scale.setScalar(height);
    root.rotation.y = wrap(-yaw + wrap(PI + 2 * yaw) * near);
    hiss.x = px;
    hiss.z = remote;
    hiss.gain = 0.292 + 0.71 * a.focus + 0.413 * (1 - hidden);
    const lift = sin(angle * 2 - 0.46) * 0.032 * f;
    torso.position.y = 0.876 + lift + 0.007 * sin(a.t * 2.17);
    torso.rotation.set(-0.174 * run, sin(angle) * 0.134 * f, sin(angle) * 0.043 * f);
    face.rotation.set(pitch + 0.113 * run, 0.037 * sin(a.t), 0.263 * a.focus - 0.046 * run);
    limbs.forEach(({ sleeve, thigh, shin }, i) => {
      const phi = angle + i * PI;
      const swing = sin(phi) * (0.526 + 0.271 * run) * f;
      sleeve.rotation.x = 0.129 - swing * 0.827 + 0.2 * (1 - hidden) * Number(!i);
      thigh.position.y = 0.866 + lift;
      thigh.rotation.x = swing + 0.152 * f;
      shin.rotation.x = -max(0, cos(phi)) * f * (0.657 + 0.598 * run) - 0.067;
    });
    if (angle - step > PI * 1.723) {
      step = angle;
      s.ripple(px, remote, a.t, 0.621);
      if (a.focus > 0.243 || open() > 0.1) a.sound("plop", px, remote, 0.621, 0.633);
    }
  });
}
