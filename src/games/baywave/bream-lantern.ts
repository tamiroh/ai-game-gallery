import { Fx, type Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream } from "./scenery";

const { sin, cos, PI } = Math;
const ink = 0x34182b,
  gilt = 0xffb126,
  red = 0xe72421,
  tangerine = 0xfe5a19,
  plum = 0x941730;
function ribbon(k: Kit, p: (t: number) => V, r: number, c: number, n = 18, fx = Fx.paint) {
  for (let i = 0; i < n; i++) k.rod(p(i / n), p((i + 1) / n), r, c, fx, 5, r, false);
}
function fin(k: Kit, p: (a: number, b: number) => V, pattern: number[]) {
  k.sheet(12, 16, p, (_, v) => pattern[Math.min(pattern.length - 1, Math.floor(v * pattern.length))], Fx.ricePaper);
  for (let j = 0; j <= 8; j++) ribbon(k, (t) => p(t, j / 8), j === 0 || j === 8 ? 0.032 : 0.017, j % 2 ? ink : plum, 7);
  ribbon(k, (v) => p(1, v), 0.037, ink);
  ribbon(k, (v) => p(0.897, v), 0.034, gilt, 16, Fx.ricePaper);
}
export function seaBream(k: Kit) {
  const fish = (t: number, u: number): V => {
    const a = -TAU * u;
    const r = sin(PI * t) ** 0.655;
    const x = 4.637 - 8.422 * t;
    return [x, 4.934 - 1.013 * t + (r * 2.097 + 0.348) * sin(a), (0.22 + 1.586 * r) * cos(a)];
  };
  k.sheet(45, 38, fish, () => 0xfd4535, Fx.seaBream);
  for (let i = 1; i < 19; i++) {
    const t = i / 19;
    ribbon(k, (u) => fish(t, u), 0.016, plum, 32);
  }
  for (let j = 0; j < 10; j++) ribbon(k, (t) => fish(t, j / 10), 0.011, plum, 29);
  for (const d of [-1, 1]) {
    const y = 5.317,
      z = 0.993 * d;
    k.local(3.234, y, z, d > 0 ? 0.381 : PI - 0.381, () => {
      k.rod([0, 0, -0.183], [0, 0, 0.19], 0.692, ink, Fx.paint, 24);
      k.rod([0, 0, 0.176], [0, 0, 0.233], 0.602, gilt, Fx.ricePaper, 24);
      k.rod([0, 0, 0.224], [0, 0, 0.277], 0.506, cream, Fx.ricePaper, 24);
      k.rod([d * 0.073, 0.019, 0.271], [d * 0.073, 0.019, 0.337], 0.357, ink, Fx.lacquer, 23);
      k.oval(d * 0.174, 0.129, 0.352, 0.178, 0.159, 0.112, cream, Fx.neon, 10, 6);
      ribbon(k, (t) => [d * (0.912 - 1.877 * t), 0.633 + 0.273 * sin(3.131 * t) + 0.254 * t, 0.068], 0.081, ink, 14);
    });
    const gill = (t: number): V => {
      const u = (t - 0.5) * 0.357;
      const p = fish(0.219 + 0.087 * sin(t * PI), d > 0 ? u : u + 0.5);
      return [p[0], p[1], p[2] + d * 0.043];
    };
    ribbon(k, gill, 0.044, gilt, 17, Fx.ricePaper);
    fin(
      k,
      (a, b) => [
        1.851 - a * (2.581 + 0.257 * sin(PI * b)),
        4.146 - 0.89 * a + 0.613 * (b - 0.5) * (1 + 2.721 * a),
        d * (1.446 + 0.713 * sin(PI * a) + a * 0.978 - 0.181 * cos(PI * b)),
      ],
      [red, tangerine, gilt, tangerine, plum, red],
    );
    const whisker = (t: number): V => [
      4.397 + 0.472 * sin(t * PI) - 1.144 * t * t,
      4.663 - 0.959 * sin(t * 2.8),
      d * (0.118 + 1.312 * t),
    ];
    ribbon(k, whisker, 0.056, gilt, 16, Fx.ricePaper);
    k.oval(...whisker(1), 0.253, 0.242, 0.287, tangerine, Fx.ricePaper, 9, 6);
  }
  k.local(4.586, 4.914, 0, PI / 2, () => {
    k.rod([0, 0, -0.114], [0, 0, 0.089], 0.428, ink, Fx.paint, 16);
    k.ring(0, 0, 0.094, 0.411, 0.119, tangerine, Fx.ricePaper, 20);
    k.ring(0, 0, 0.163, 0.43, 0.037, plum, Fx.lacquer, 21);
  });
  fin(
    k,
    (a, b) => {
      const r = 0.462 + 0.583 * Math.abs(2 * b - 1) ** 0.651;
      return [
        -3.333 - a * 3.161 * r,
        4.041 + (b - 0.5) * (0.626 + 4.114 * a) + 0.452 * a,
        0.162 * sin(PI * a * 2) + 0.067 * sin(b * PI * 4),
      ];
    },
    [plum, red, tangerine, gilt, gilt, tangerine, red, plum],
  );
  fin(
    k,
    (a, b) => {
      const t = 0.203 + 0.638 * b;
      const p = fish(t, 0.75);
      return [
        p[0] - 0.987 * a,
        p[1] - 0.044 + a * (0.337 + 1.491 * sin(PI * b) ** 0.687 + 0.162 * cos(39 * b)),
        0.064 * cos(b * 17) * a,
      ];
    },
    [tangerine, red, red, plum, red, gilt, tangerine, red],
  );
  for (const t of [0.196, 0.685]) {
    const p = fish(t, 0.25);
    k.post(p[0], 1.376, 0, 0.182, p[1] - 1.282, ink, Fx.panel, 7);
    k.post(p[0], 1.511, 0, 0.267, 0.437, gilt, Fx.chrome, 8);
  }
  for (const d of [-1, 1])
    for (let j = -2; j <= 2; j++) {
      const u = j * 1.683;
      const a = PI * 0.5 * (1 + d);
      const path = (t: number, r: number): V => {
        const s = (t * PI * 2.667 - 0.723) * d + a;
        return [u + cos(s) * r * (1 - t), 2.376 + sin(s) * r * (1 - t) - 0.464 * t, 1.448 * d];
      };
      ribbon(k, (t) => path(t, 1.121), 0.166, 0x156ea2, 24, Fx.ricePaper);
      ribbon(k, (t) => path(t, 0.981), 0.073, cream, 24, Fx.ricePaper);
    }
}
