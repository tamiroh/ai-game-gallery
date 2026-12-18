import { type Score } from "./east-audio";
import { shellTaps } from "./otter-point";
import { TAU } from "./map";

const { cos, exp, PI, sin } = Math;
export function otterSounds({ add, r, noise }: Score) {
  const surge = (t: number) => 0.16 + 0.073 * cos((t * TAU * 3) / 16) + 0.053 * sin((t * TAU * 7) / 16);
  noise(0.145, 0.032, surge);
  noise(0.674, 0.327, (t) => 0.421 * surge(t - 0.21));
  for (let j = 0; j < 2; j++) {
    for (const at of shellTaps) {
      const strength = 0.188 + 0.139 * r();
      const pitch = 599 + 77 * r(),
        pan = r() * 0.125 - 0.06;
      let tone = 0;
      add(at + 8 * j, 0.158, pan, (t) => {
        const a = t * TAU * pitch;
        tone += 0.713 * (r() - 0.5 - tone);
        const knock = sin(a) * exp(-56 * t) + 0.56 * sin(a * 2.614) * exp(-93 * t);
        const click = tone * exp(-156 * t) + 0.331 * sin(a * 4.846) * exp(-101 * t);
        return strength * (knock + click);
      });
      add(at + 8 * j + 0.039, 0.193, pan + 0.127, (t) => {
        const u = t * TAU * pitch;
        return 0.203 * strength * exp(-55 * t) * (sin(0.729 * u) - 0.418 * sin(4.683 * u));
      });
    }
  }
  for (const [start, pitch, length, pan] of [
    [2.821, 1160, 0.213, 0.465],
    [3.137, 1148, 0.189, 0.482],
    [7.222, 746, 0.361, -0.397],
    [10.997, 1276, 0.208, 0.454],
    [13.672, 924, 0.295, -0.541],
    [14.876, 778, 0.271, 0.133],
  ]) {
    const a = r() * TAU;
    add(start, length, pan, (t, q) => {
      const breath = sin(PI * q) ** 2;
      const voice = TAU * pitch * t * (1.094 - 0.231 * q + 0.037 * sin(4.82 * q)) + 0.774 * cos(219 * t + a);
      return (
        0.067 *
        breath *
        (0.78 + 0.22 * sin(112 * t)) *
        (sin(voice) + 0.311 * sin(2 * voice) + 0.131 * sin(3 * voice) + 0.25 * (r() - 0.5))
      );
    });
  }
  for (let j = 0; j < 39; j++) {
    const at = 16 * r(),
      pan = (r() - 0.5) * 1.577;
    let high = 0,
      low = 0;
    const roll = sin((TAU * at * 3) / 16);
    add(at, 0.184 + 0.411 * r(), pan, (t, q) => {
      const x = r() - 0.5;
      high += 0.544 * (x - high);
      low += 0.118 * (x - low);
      return (
        (0.124 + 0.071 * roll) * sin(PI * q) ** 2 * (high - low) * (0.67 + 0.247 * cos(63 * t) + 0.092 * sin(137 * t))
      );
    });
    for (let i = 0; i < 3; i++) {
      const f = 437 + r() * 1736;
      add(
        at + 0.071 + 0.263 * r(),
        0.024 + r() * 0.067,
        pan,
        (t, q) => 0.103 * sin(TAU * f * t * (0.74 + q * 0.391)) * sin(PI * q) * exp(-q * 3.488),
      );
    }
  }
}
