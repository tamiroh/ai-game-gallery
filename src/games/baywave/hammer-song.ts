import { type Score } from "./east-audio";
import { paperRoll } from "./piano-roll";
import { clamp, TAU } from "./map";
import { hz } from "./studio";
const { sin, exp } = Math;

export function playerPiano({ add, r, noise }: Score) {
  for (const { at, key, length, power } of paperRoll) {
    const f = hz(key);
    const detune = 1.0014 + 0.0018 * r();
    const stiffness = 0.00017 + 0.00039 * ((key - 45) / 23) ** 2;
    const partial = (n: number) => TAU * f * n * Math.sqrt(1 + stiffness * n * n);
    const a = partial(1),
      b = partial(2),
      c = partial(3),
      d = partial(4),
      e = partial(5),
      g = partial(7);
    const pan = clamp((key - 55) / 56, -0.52, 0.52);
    const drop = 1.649 + f * 0.0033;
    let head = 0,
      wood = 0;
    add(at, length + 0.26, pan, (t) => {
      const tick = r() - 0.5;
      head += 0.44 * (tick - head);
      wood += 0.078 * (head - wood);
      const force = power * (1 - exp(-t * 884)) * exp(-drop * t - 16.117 * Math.max(t - length, 0));
      const j = 0.582 * sin(t * a) + 0.418 * sin(t * a * detune);
      const pair = (0.412 * sin(b * t + 0.414) + 0.319 * sin(b * t * detune + 0.367)) * exp(-2.539 * t);
      const octave =
        (0.333 * sin(t * c + 1.24) + 0.167 * sin(t * d) + 0.299 * sin(t * e + 0.713) + 0.129 * sin(t * g)) *
        exp(-8.713 * t);
      const body = 0.117 * wood * exp(-17.422 * t) + 0.022 * sin(1315 * t) * exp(-7.531 * t);
      const hammer = (0.492 * head + 0.257 * tick + 0.32 * sin(1599 * t)) * exp(-75 * t);
      return 0.317 * force * (j + pair + power * octave + body + hammer);
    });
    add(at + length, 0.115, pan, (t) => 0.018 * power * (sin(t * 537) + (r() - 0.5)) * exp(-t * 47));
  }
  noise(0.21, 0.042, (t) => 0.017 + 0.004 * sin(18.85 * t));
}
