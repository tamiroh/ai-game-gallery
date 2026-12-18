import type { Score } from "./east-audio";

export const bower = { x: 681.732, z: -837.319 };
const { PI, sin, cos, exp, min } = Math;
const rhythm = [
  [0.832, 2.012, 3.192, 7.918, 9.098, 10.278, 11.458, 17.36, 18.54, 19.72, 20.9, 22.08, 26.803, 27.983],
  [1.421, 2.601, 3.781, 8.509, 9.689, 10.869, 17.95, 19.13, 20.31, 21.49, 27.393, 28.573, 29.753],
];

export function swayOfBell(t: number, id: number) {
  let angle = 0,
    tongue = 0;
  const period = 1.18;
  t = t % 32;
  for (const beat of rhythm[id]) {
    const dt = t - beat;
    if (dt < -period * 0.5 || dt > period * 0.5) continue;
    const a = (dt * 2 * PI) / period;
    const scale = (1 + cos(a)) * 0.5;
    const d = id ? 1 : -1;
    angle = d * (0.488 + 0.026 * id) * scale * cos(a + 0.596);
    tongue = d * scale * (0.476 * cos(a) - 0.118 * Math.abs(sin(a * 2)));
  }
  return { angle, tongue };
}
export function weddingPeal({ add }: Score) {
  const modes = [
    [0.5, 0.283, 0.776],
    [0.50127, 0.159, 0.927],
    [1, 0.63, 1.178],
    [1.0046, 0.19, 1.693],
    [1.1957, 0.138, 1.746],
    [1.509, 0.181, 2.51],
    [2.0067, 0.312, 2.674],
    [2.54, 0.11, 4.25],
    [2.98, 0.161, 3.714],
    [4.117, 0.083, 5.93],
    [5.44, 0.074, 14.47],
  ];
  rhythm.forEach((beats, id) => {
    const f = (id ? 440 : 293.665) * 2 * PI;
    beats.forEach((beat, i) => {
      const pan = id ? 0.274 : -0.261;
      const volume = (id ? 0.516 : 0.731) * (0.793 + 0.229 * cos(i * 1.391));
      for (const [multiple, gain, decay] of modes) {
        add(
          beat,
          min(5.38, 6.417 / decay),
          pan,
          (t) => sin(f * multiple * t) * exp(-t * decay) * volume * gain * min(1, 361 * t),
        );
      }
      for (const [delay, gain] of [
        [0.094, 0.149],
        [0.171, 0.088],
        [0.283, 0.061],
      ]) {
        add(
          beat + delay,
          3.871,
          -pan * 2,
          (t) =>
            volume * gain * exp(-1.716 * t) * (sin(f * t) + 0.461 * sin(f * 0.501 * t) + 0.118 * sin(f * t * 2.009)),
        );
      }
    });
  });
}
