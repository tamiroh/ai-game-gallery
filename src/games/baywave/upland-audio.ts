import { TAU, clamp } from "./map";
import { hz } from "./studio";

type Tone = (t: number, q: number) => number;
type Layer = (start: number, length: number, pan: number, signal: Tone) => void;
type Ambience = (low: number, high: number, volume: Tone) => void;
type Chime = (start: number, pitch: number, volume: number, decay: number, pan: number) => void;
const { sin, exp } = Math;
export function mountainSounds(id: number, r: () => number, add: Layer, noise: Ambience, bell: Chime) {
  const droplet = (t: number, f: number, pan: number, power: number) => {
    const tail = 0.038 + 44 / f;
    add(t, tail, pan, (s, q) => {
      const bubble = TAU * f * s * (1 + 0.19 * q) + 0.2 * sin(1033 * s);
      return power * (sin(bubble) + 0.21 * sin(bubble * 2.029)) * exp(-q * 6.73) * clamp(s * 1421);
    });
  };
  if (id === 26) {
    noise(0.127, 0.031, (t) => 0.374 + 0.166 * sin(t * 1.571) + 0.129 * sin(t * TAU * 1.125));
    noise(0.456, 0.129, (t) => 0.068 + 0.047 * sin(t * TAU * 0.5));
    for (let i = 0; i < 165; i++) droplet(8 * r(), 448 + r() ** 2 * 1782, r() * 1.9 - 0.95, 0.029 + 0.111 * r());
    const call = (at: number, base: number, length: number, strength: number, pan: number) => {
      for (const [delay, depth, side] of [
        [0, 1, pan],
        [0.179, 0.113, -pan],
        [0.41, 0.067, 0.21],
      ]) {
        const f = base + r() * 3;
        let phase = 0,
          rasp = 0;
        add(at + delay, length, side, (t, q) => {
          const chirp = 0.61 + 0.53 * sin((0.14 + 0.87 * q) * Math.PI);
          phase += (TAU * f * (chirp + 0.031 * sin(t * 146) + 0.044 * (r() - 0.5))) / 24000;
          const reed = sin(phase + 0.185 * sin(phase * 2.1));
          const body = 0.092 * reed + 0.167 * sin(phase * 2) + 0.461 * sin(phase * 3) + 0.349 * sin(phase * 4);
          const bill =
            0.283 * sin(phase * 5) + 0.192 * sin(phase * 6) + 0.134 * sin(phase * 7) + 0.051 * sin(phase * 9);
          rasp += (r() - 0.5 - rasp) * 0.41;
          const contour = clamp(q * 12) * (0.492 + 0.826 * sin(Math.PI * q)) * clamp(2.543 - 2.57 * q);
          return depth * strength * (body + 0.764 * bill + 0.32 * rasp) * contour * (1 + 0.141 * sin(phase * 0.53));
        });
      }
    };
    for (const [at, count, key, side] of [
      [0.454, 4, 299, -0.423],
      [2.484, 2, 344, 0.793],
      [4.083, 5, 284, -0.349],
      [6.923, 2, 354, 0.33],
    ]) {
      for (let i = 0; i < count; i++) {
        const couple = i === 0 ? 1 : 0.71;
        call(
          at + 0.31 * i + r() * 0.031,
          key * (1 - i * 0.034),
          (0.214 + r() * 0.047) * couple,
          0.418 * couple * (1 - 0.093 * i),
          side + i * 0.054,
        );
      }
    }
    for (let i = 0; i < 12; i++) {
      const f = 1397 + 477 * r();
      add(
        5.82 + i * 0.074,
        0.067,
        r() - 0.6,
        (t, q) => sin(TAU * f * t * (1 + 0.11 * sin(Math.PI * q))) * sin(Math.PI * q) * 0.047,
      );
    }
    return;
  }
  if (id === 27) {
    noise(0.219, 0.023, (t) => 0.218 + 0.041 * sin(TAU * 0.5 * t));
    noise(0.644, 0.176, (t) => 0.073 + 0.033 * sin(TAU * 0.25 * t));
    for (let i = 0; i < 394; i++) droplet(8 * r(), 436 + 2127 * r(), -0.767 + r() * 0.712, 0.053 + 0.079 * r());
    const knock = (at: number, base: number, power: number, side: number) => {
      for (const [delay, level, pan] of [
        [0, 1, side],
        [0.057, 0.263, -0.737],
        [0.159, 0.12, 0.149],
        [0.291, 0.061, -0.846],
      ]) {
        add(at + delay, 0.567, pan, (t) => {
          const a = base * TAU * t;
          const wood =
            sin(a) * 0.72 * exp(-23.6 * t) +
            0.436 * sin(2.476 * a) * exp(-31.7 * t) +
            0.128 * sin(4.012 * a) * exp(-82 * t);
          const grain = (r() - 0.5) * exp(-147 * t) * 0.445;
          return level * power * (wood + grain + 0.143 * sin(a * 0.51) * exp(-13.72 * t));
        });
      }
    };
    for (const at of [2.942, 6.942]) {
      for (let i = 0; i < 151; i++) {
        const f = r();
        droplet(
          at - 0.558 + 0.841 * f,
          238 + 1484 * r() ** 1.7,
          0.348 + r() * 0.534,
          0.031 + 0.231 * sin(f * Math.PI) ** 2,
        );
      }
      knock(at, 581, 0.898, 0.318);
      knock(at + 0.118, 719, 0.249, 0.311);
      knock(at + 0.176, 753, 0.093, 0.32);
      bell(at + 0.213, 1736, 0.027, 2.947, -0.718);
    }
    return;
  }
  if (id === 28) {
    noise(0.156, 0.029, (t) => 0.282 + 0.14 * sin(t * TAU * 0.25) + 0.041 * sin(t * TAU * 0.875));
    for (let j = 0; j < 3; j++) {
      const f = 2982 + 622 * r(),
        at = 2.41 * j + 0.363 * r();
      add(at, 2.171, j % 2 ? 0.617 : -0.708, (t, q) => {
        const envelope = sin(q * Math.PI) ** 1.216;
        const click = Math.max(0, sin(t * (147 + j * 5) + 3 * sin(t * 10)));
        return 0.043 * sin(t * TAU * f + 3.48 * sin(t * 93)) * envelope * (0.436 + click * 0.564);
      });
    }
    for (let j = 0; j < 16; j++) {
      const at = 0.144 + j * 0.459 + 0.058 * r() + 0.426 * Math.floor(j / 8);
      const pan = 0.634 * sin((j * TAU) / 16);
      const pitch = 1244 + 299 * r();
      const power = 0.39 + r() * 0.35;
      let hi = 0,
        lo = 0;
      add(at - 0.107, 0.44, pan, (t, q) => {
        const air = r() - 0.5;
        hi += 0.747 * (air - hi);
        lo += 0.312 * (air - lo);
        return (
          (hi - lo) *
          power *
          (0.73 + 0.343 * sin(291 * t)) *
          (0.347 + 1.71 * exp(-Math.abs(t - 0.133) * 23.21)) *
          sin(Math.PI * q)
        );
      });
      for (const [delay, f, v] of [
        [0, 0.572, 0.414],
        [0.074, 1, 1],
        [0.092, 1.312, 0.543],
      ]) {
        add(at + delay, 0.162, pan, (t) => {
          const a = TAU * pitch * f * t;
          return (
            v *
            power *
            (0.29 * sin(a) + 0.3 * sin(a * 2.27) + 0.179 * sin(a * 0.274) + (r() - 0.5) * 0.88) *
            exp(-t * 61)
          );
        });
      }
      if (j % 4 === 3) {
        let rub = 0;
        add(at + 0.142, 0.486, -pan, (t, q) => {
          rub += 0.275 * (r() - 0.5 - rub);
          return rub * sin(Math.PI * q) * (0.74 + 0.49 * sin(126 * t) + 0.169 * sin(457 * t));
        });
      }
    }
    return;
  }
  if (id === 29) {
    const chords = [
      [45, 52, 59, 64],
      [42, 49, 57, 61],
      [38, 45, 54, 61],
      [40, 47, 56, 62],
    ];
    const theme = [76, 83, 85, 0, 83, 81, 80, 76, 73, 0, 71, 69, 69, 73, 76, 78, 81, 85, 83, 0, 80, 76, 71, 74];
    for (const [bar, chord] of chords.entries()) {
      chord.forEach((key, i) => {
        const f = hz(key),
          side = i % 2 ? 0.58 : -0.58;
        add(bar * 2 + i * 0.047, 3.961, side, (t, q) => {
          const z = t * f * TAU + 0.031 * sin(t * 3.41);
          return (
            (sin(z) + 0.513 * sin(z * 1.003) + 0.316 * sin(z * 2.01)) *
            clamp(t * 3.2) *
            exp(-t * 0.71) *
            clamp((1 - q) * 6) *
            (i ? 0.044 : 0.087)
          );
        });
        bell(bar * 2 + i * 0.132, hz(key + 12), 0.063, 1.814, side);
      });
    }
    theme.forEach((key, i) => {
      if (!key) return;
      const f = hz(key),
        at = i / 3;
      const pan = 0.465 * sin(i * 2.372);
      bell(at, f, 0.23 + (i % 6 === 0 ? 0.08 : 0), 1.87, pan);
      bell(at + 0.4, f * 1.002, 0.061, 2.41, -pan);
      bell(at + 1.09, f * 2, 0.019, 2.86, -0.59 * pan);
      add(at, 0.117, pan, (t) => 0.053 * (r() - 0.5) * exp(-137 * t));
    });
    noise(0.141, 0.02, (t) => 0.021 + 0.014 * sin(t * TAU * 0.125));
  }
}
