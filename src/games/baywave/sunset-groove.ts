import type { Score } from "./east-audio";
import { TAU, clamp } from "./map";
import { hz } from "./studio";

const { sin, exp } = Math;
const harmony = [
  [38, 53, 60, 64, 69],
  [43, 53, 59, 64, 69],
  [36, 52, 59, 62, 67],
  [33, 55, 61, 64, 70],
  [38, 53, 60, 64, 69],
  [43, 53, 59, 62, 69],
  [41, 57, 60, 64, 67],
  [40, 56, 62, 65, 71],
  [33, 55, 60, 64, 71],
  [36, 52, 55, 58, 62],
  [41, 57, 60, 64, 67],
  [42, 57, 60, 63, 69],
  [43, 53, 58, 62, 69],
  [36, 52, 58, 62, 67],
  [41, 52, 57, 60, 67],
  [33, 55, 61, 65, 70],
];
const tune = [
  [2, 72, 2],
  [5, 74, 3],
  [8, 76, 2],
  [11, 77, 5],
  [18, 76, 4],
  [23, 74, 1],
  [25, 72, 2],
  [28, 71, 2],
  [32, 67, 6],
  [41, 64, 2],
  [44, 67, 2],
  [46, 71, 1],
  [49, 70, 3],
  [53, 69, 4],
  [59, 67, 2],
  [61, 64, 3],
  [66, 72, 2],
  [69, 74, 3],
  [72, 76, 2],
  [75, 77, 5],
  [82, 81, 2],
  [85, 79, 3],
  [91, 76, 4],
  [98, 72, 3],
  [102, 69, 5],
  [107, 67, 2],
  [109, 65, 2],
  [115, 64, 5],
  [121, 68, 2],
  [124, 71, 3],
  [128, 72, 5],
  [134, 71, 2],
  [139, 69, 3],
  [144, 67, 4],
  [151, 64, 1],
  [153, 65, 2],
  [156, 67, 1],
  [158, 70, 1],
  [161, 69, 7],
  [169, 72, 1],
  [171, 76, 4],
  [178, 75, 3],
  [183, 72, 1],
  [185, 69, 5],
  [194, 70, 2],
  [197, 74, 4],
  [203, 81, 3],
  [208, 79, 3],
  [213, 76, 2],
  [216, 74, 1],
  [218, 72, 4],
  [225, 69, 6],
  [232, 64, 2],
  [235, 67, 4],
  [242, 70, 2],
  [245, 69, 4],
  [251, 67, 2],
  [253, 64, 2],
];
function beat({ add, r }: Score) {
  for (let i = 0; i < 64; i++) {
    const at = i * 0.5;
    add(at, 0.344, 0, (t, q) => {
      const a = TAU * 53 * t + 11.873 * (1 - exp(-t * 51));
      return (
        (0.332 * sin(a) + 0.098 * sin(1.991 * a) * exp(-21 * t) + 0.1 * (r() - 0.5) * exp(-t * 173)) * exp(-4.717 * q)
      );
    });
    if (i % 2)
      for (const [j, dt] of [0.009, 0.022, 0.037, 0.069].entries()) {
        let low = 0,
          mid = 0;
        add(at + dt, j === 3 ? 0.284 : 0.057, (j - 1.5) * 0.196, (t, q) => {
          const x = r() - 0.5;
          low += 0.114 * (x - low);
          mid += 0.592 * (x - mid);
          return (0.447 * (mid - low) + 0.136 * sin(207 * TAU * t)) * (j === 3 ? 0.46 : 1) * exp(-q * 4.48);
        });
      }
    for (const [j, p] of [0.195, -0.631, 0.467].entries()) {
      const bright = j === 1;
      let air = 0;
      add(at + 0.128 + 0.125 * j, bright ? 0.213 : 0.081, p, (t, q) => {
        const x = r() - 0.5;
        air += 0.42 * (x - air);
        return (
          (bright ? 0.179 : 0.074) *
          (x - air + 0.134 * sin(4219 * TAU * t) * sin(1439 * TAU * t)) *
          exp(-q * (bright ? 4.15 : 6.832))
        );
      });
    }
    if (i % 8 === 7)
      for (let j = 0; j < 3; j++) {
        add(
          at + 0.125 * (j + 1),
          0.177,
          0.31 - j * 0.229,
          (t, q) => 0.121 * sin(TAU * (214 - 32 * j) * t + 1.74 * (1 - exp(-81 * t))) * exp(-5 * q),
        );
      }
  }
}
export function sunsetGroove(score: Score) {
  const { add } = score;
  beat(score);
  harmony.forEach(([root, ...chord], bar) => {
    const next = harmony[(bar + 1) % 16][0];
    const up = bar % 4 === 3;
    const bass = up ? [0, 3, 4, 7, 10, 13, 14, 15] : [0, 3, 6, 8, 11, 14];
    const keys = up
      ? [root, root + 12, root, root + 7, root + 12, root + 7, next + 2, next + 1]
      : [root, root + 12, root + 7, root, root + 12, next - 1];
    bass.forEach((beat, index) => {
      const f = hz(keys[index]);
      const hold = Math.min(0.331, 0.125 * ((bass[index + 1] ?? 16) - beat));
      add(bar * 2 + beat * 0.125 + 0.013, hold, -0.096, (t, q) => {
        const phase = f * TAU * t + 0.347 * sin(t * 42) * exp(-28 * t);
        const tone = sin(phase + 0.266 * sin(2 * phase) * exp(-12 * t));
        return (
          0.157 *
          clamp(t * 377) *
          exp(-1.91 * q) *
          (tone + 0.507 * sin(phase * 1.999) + 0.371 * sin(phase * 3) * exp(-14 * t))
        );
      });
    });
    for (const pos of [2, 5, 10, 13])
      chord.forEach((key, i) => {
        const f = hz(key);
        const pad = pos === 2 || pos === 10;
        add(bar * 2 + 0.125 * pos + i * 0.004, pad ? 0.631 : 0.188, pad ? 0.416 : -0.386, (t, q) => {
          const a = f * t * TAU + 0.037 * sin(t * 33);
          return (
            0.035 *
            clamp(t * 217) *
            exp(-3.6 * q) *
            (sin(a + 0.519 * sin(a * 2) * exp(-t * 13)) + 0.66 * sin(1.005 * a) + 0.27 * sin(3.01 * a))
          );
        });
      });
  });
  for (const [step, key, len] of tune) {
    const f = hz(key);
    for (const [delay, gain, pan] of [
      [0, 1, 0.08],
      [0.379, 0.261, -0.49],
      [0.756, 0.128, 0.553],
    ]) {
      add(step * 0.125 + delay, 0.125 * len + 0.133, pan, (t, q) => {
        const a = f * t * TAU + 0.066 * sin(t * 33.163) * clamp(t * 7) - 0.771 * (1 - exp(-57 * t));
        return (
          0.069 *
          gain *
          clamp(t * 49) *
          clamp((1 - q) * 4) *
          (sin(a + 0.46 * sin(a * 2.001)) + 0.424 * sin(0.501 * a)) *
          exp(-1.087 * q)
        );
      });
    }
  }
}
