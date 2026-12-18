import type { Score } from "./east-audio";
import { calls, cast, drop, grab, runAt } from "./disc-run";
import { clamp, TAU } from "./map";

const { PI, exp, sin, cos, tanh } = Math;
export function fetchSounds({ add, r, bell }: Score) {
  for (const [i, at] of calls.entries()) {
    let phase = 0,
      hiss = 0,
      grain = 0;
    const f = [331, 375, 347][i];
    add(at, 0.261 + 0.063 * r(), 0.028, (_, q) => {
      const n = 2 * r() - 1;
      hiss += 0.569 * (n - hiss);
      grain += 0.129 * (n - grain);
      const pitch = f * (0.492 + 0.527 * exp(-3.774 * q) + 0.101 * sin(q * PI * 2.644) + 0.036 * sin(q * 46));
      phase += ((TAU * pitch) / 24000) * (1 + grain * 0.378);
      const a = phase + 0.27 * sin(0.311 * phase);
      const harmonics =
        sin(a) * 0.599 + sin(2.011 * a) + 0.338 * sin(3 * a) + 0.176 * cos(5 * a) + 0.129 * sin(6.03 * a);
      const breath = clamp(57 * q) * exp(-7.633 * q) + 1.84 * sin(PI * q) ** 0.697 * exp(-3.16 * q);
      return 0.187 * breath * (tanh(1.533 * harmonics + grain) + 0.315 * (hiss - grain));
    });
  }
  const step = (at: number, v: number) => {
    let warm = 0,
      top = 0;
    const base = TAU * (127 + 45 * r());
    add(at, 0.118, (r() - 0.5) * 0.229, (t, q) => {
      const n = r() - 0.5;
      warm += 0.146 * (n - warm);
      top += 0.678 * (n - top);
      const air = (top - warm) * sin(q * PI) ** 0.678;
      const hit = sin(t * base + 2.56 * (1 - exp(-64 * t))) * exp(-68 * t);
      return v * (0.582 * hit + (1.537 * air + 0.311 * warm) * exp(-3.543 * q));
    });
  };
  let last = 0;
  for (let i = 0; i <= 16 * 120; i++) {
    const q = runAt(i / 120);
    const foot = Math.floor((q.phase * 2) / TAU + 0.452);
    if (foot !== last && q.running > 0.179 && q.height < 0.067) {
      const power = (0.097 + 0.061 * r()) * q.running;
      step(q.t, power);
      step(q.t + 0.046, 0.514 * power);
      if (!(foot % 3)) {
        bell(q.t + 0.097, 2179 + r() * 54, 0.013, 24, 0.046);
        bell(q.t + 0.113, 3852, 0.007, 46, -0.051);
      }
    }
    last = foot;
  }
  step(grab + 0.434, 0.223);
  step(grab + 0.474, 0.124);
  for (const [at, v] of [
    [cast - 0.04, 0.061],
    [grab, 0.197],
    [drop, 0.089],
  ]) {
    add(at, 0.119, 0, (t) => {
      const p = TAU * t * 287;
      return v * (sin(p) + 0.52 * cos(2.734 * p) + 0.294 * sin(p * 5.12) + 0.588 * (r() - 0.5)) * exp(-46 * t);
    });
  }
  let mid = 0,
    bottom = 0;
  add(cast - 0.151, 0.519, 0.044, (t, q) => {
    const n = r() - 0.5;
    mid += 0.241 * (n - mid);
    bottom += 0.093 * (n - bottom);
    return 0.711 * (mid - bottom) * sin(PI * q) ** 2 * (0.727 + 0.273 * sin(t * 68));
  });
  for (let i = 0; i < 9; i++) {
    const t = grab + 0.476 + 0.051 * i + r() * 0.147;
    let airy = 0;
    add(t, 0.154, 0.74 * (r() - 0.5), (u, q) => {
      airy += 0.379 * (r() - 0.5 - airy);
      return 0.156 * exp(-5.873 * q) * (airy + sin(TAU * u * (780 + 189 * exp(-37 * u))) * 0.177);
    });
  }
}
