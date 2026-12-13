import { Ink, Stage, pose } from "./stage";

export function shower(s: Stage, x: number, z: number, w: number, d: number, n: number, snow = false) {
  const spots = Array.from({ length: n }, () =>
    pose(
      x + (s.rng() - 0.5) * w,
      s.rng(),
      z + (s.rng() - 0.5) * d,
      0,
      snow ? 0.026 + s.rng() ** 3 * 0.186 : 0.551 + s.rng() * 0.639,
    ),
  );
  const drift = s.copies((k) => k.front(0, 0, 0, 1, 1, snow ? 0xfff4df : 0xafdeff, snow ? Ink.snow : Ink.rain), spots);
  drift.layers.set(1);
  drift.frustumCulled = false;
  if (!snow) {
    const crests = s.copies((k) => k.flat(0, 0, 0, 1, 1, 0x90edff, Ink.ringlet), spots);
    crests.layers.set(1);
    crests.frustumCulled = false;
  }
  s.each((a) => {
    s.air.drift += a.dt * (snow ? -0.193 : 1) * (1 - a.focus * 1.81);
  });
}
