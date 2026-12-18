export const tideBeat = 60 / 144;
export const tideBar = 4 * tideBeat;
export const brassDuration = tideBar * 24;
export const tideStage = { x: 1717.682, z: 894.498 };
export const musicShop = { x: 1690, z: tideStage.z };
export const pianola = { x: musicShop.x - 4.774, z: musicShop.z };
const bassWalk = [
  [34, 38, 41, 37],
  [39, 43, 46, 40],
  [41, 38, 34, 33],
  [32, 34, 36, 38],
  [39, 43, 46, 39],
  [40, 43, 46, 49],
  [46, 41, 38, 36],
  [31, 35, 38, 37],
  [36, 39, 43, 42],
  [41, 36, 33, 32],
  [34, 38, 31, 35],
  [36, 39, 41, 33],
  [34, 41, 38, 37],
  [39, 46, 43, 37],
  [38, 41, 46, 45],
  [44, 41, 38, 40],
  [39, 43, 46, 50],
  [52, 49, 46, 43],
  [41, 38, 34, 32],
  [31, 33, 35, 38],
  [36, 43, 39, 37],
  [41, 39, 36, 33],
  [34, 38, 43, 35],
  [36, 34, 29, 33],
];
const calls = [
  [
    [0, 58, 3],
    [5, 62, 1],
    [6, 65, 2],
    [8, 67, 1],
    [9, 68, 2],
  ],
  [
    [0, 67, 4],
    [5, 63, 1],
    [6, 58, 4],
  ],
  [
    [2, 53, 1],
    [3, 56, 2],
    [5, 57, 1],
    [6, 58, 4],
    [11, 62, 1],
  ],
  [
    [0, 65, 3],
    [5, 63, 1],
    [6, 62, 2],
    [8, 60, 1],
    [9, 58, 2],
  ],
  [
    [0, 55, 2],
    [3, 58, 2],
    [6, 60, 4],
    [11, 63, 1],
  ],
  [
    [0, 64, 4],
    [6, 61, 1],
    [8, 58, 1],
    [9, 55, 2],
  ],
  [
    [0, 53, 4],
    [5, 58, 1],
    [6, 62, 2],
    [8, 65, 1],
    [9, 67, 2],
  ],
  [
    [0, 65, 2],
    [3, 62, 1],
    [5, 59, 5],
  ],
  [
    [2, 55, 1],
    [3, 58, 1],
    [5, 60, 1],
    [6, 63, 3],
    [9, 67, 2],
  ],
  [
    [0, 69, 2],
    [3, 67, 1],
    [5, 65, 1],
    [6, 63, 2],
    [9, 60, 2],
  ],
  [
    [0, 62, 4],
    [5, 58, 1],
    [6, 59, 3],
    [9, 62, 2],
  ],
  [
    [0, 60, 2],
    [3, 55, 2],
    [8, 53, 1],
    [9, 57, 2],
  ],
  [
    [0, 58, 2],
    [3, 62, 1],
    [5, 65, 1],
    [6, 68, 1],
    [8, 69, 1],
    [9, 70, 2],
  ],
  [
    [0, 70, 1],
    [2, 67, 1],
    [3, 63, 2],
    [6, 65, 1],
    [8, 63, 1],
    [9, 60, 2],
  ],
  [
    [0, 62, 5],
    [6, 58, 4],
  ],
  [],
  [
    [0, 58, 2],
    [3, 60, 2],
    [6, 63, 2],
    [9, 67, 2],
  ],
  [
    [0, 64, 2],
    [3, 61, 2],
    [6, 58, 2],
    [9, 55, 2],
  ],
  [
    [2, 53, 1],
    [3, 58, 2],
    [6, 62, 4],
  ],
  [],
  [
    [0, 60, 2],
    [3, 63, 2],
    [6, 67, 2],
    [8, 70, 1],
    [9, 72, 2],
  ],
  [
    [0, 69, 4],
    [5, 67, 1],
    [6, 65, 4],
    [11, 63, 1],
  ],
  [
    [0, 62, 2],
    [3, 58, 1],
    [5, 55, 1],
    [6, 53, 2],
    [9, 59, 2],
  ],
  [
    [0, 60, 2],
    [3, 55, 2],
    [6, 53, 1],
    [8, 50, 1],
    [9, 53, 1],
    [11, 57, 1],
  ],
];
const tick = tideBeat / 3;
export const tromboneLine = calls.flatMap((line, i) =>
  line.map(([at, key, length]) => {
    const open = key === 60 && length >= 2 ? 65 : [53, 58, 62, 65, 70, 74].find((n) => n >= key)!;
    const extension = (2 ** ((open - key) / 12) - 1) * 3.123;
    return { at: (12 * i + at) * tick, key, length: (length - 0.099) * tick, extension };
  }),
);
export const bassNotes = bassWalk.flat().map((key, i) => ({ key, at: i * tideBeat }));
const measures = Array.from({ length: 24 }, (_, i) => i);
function bars(snare: boolean) {
  return measures.flatMap((i) => {
    const fill = i === 15 || i === 19;
    const off = i % 4 === 3;
    const beats = fill
      ? snare
        ? [1, 3, 4, 6, 8, 10]
        : [0, 2, 5, 7, 9, 11]
      : snare
        ? off
          ? [3, 8, 9, 11]
          : i % 2
            ? [3, 5, 9]
            : [3, 9]
        : [0, 3, 5, 6, 9, 11];
    return beats.map((j) => ({
      at: (i * 12 + j) * tick,
      level: j % 3 === 0 ? (j === 0 && i % 4 === 0 ? 1 : 0.818) : 0.477,
      fill,
    }));
  });
}
export const snareRoll = bars(true),
  rideBeat = bars(false);
export const kicks = measures.flatMap((i) =>
  (i % 4 === 3 ? [0, 5, 6, 10] : [0, 6]).map((j) => ({ at: (i * 12 + j) * tick })),
);
const limit = (u: number) => Math.max(0, Math.min(1, u));
function ease(v: number) {
  const u = limit(v);
  return u * u * (3 - 2 * u);
}
function beatAt<T extends { at: number }>(t: number, line: T[]) {
  let j = 0,
    b = line.length;
  while (j < b) {
    const k = (j + b) >> 1;
    if (t < line[k].at) b = k;
    else j = k + 1;
  }
  const current = line[(j + line.length - 1) % line.length];
  const next = line[j % line.length];
  return {
    current,
    next,
    after: t - current.at + (j === 0 ? brassDuration : 0),
    before: next.at - t + (j === line.length ? brassDuration : 0),
  };
}
export function trioPose(time: number) {
  const t = time % brassDuration;
  const { current, next, after, before } = beatAt(t, tromboneLine);
  const slide = current.extension + (next.extension - current.extension) * ease(1 - before / 0.112);
  const blow = ease(1 - before / 0.093) + ease(1 - (after - current.length) / 0.197) * (1 - ease(1 - before / 0.093));
  const pulse = Math.sin((2 * Math.PI * t) / tideBeat);
  const hit = (line: typeof rideBeat) => {
    const q = beatAt(t, line);
    const stroke = (gain: number) => 0.436 + 0.564 * gain;
    const speed = Math.min(0.131, (q.after + q.before) * 0.526);
    const u = ease(q.before / speed),
      v = ease(q.after / speed);
    return {
      swing: Math.min(u, v) * (0.516 + 0.484 * stroke(q.next.level)),
      shake: Math.sin(54 * q.after) * Math.exp(-13 * q.after) * stroke(q.current.level) * ease(q.before / 0.027),
    };
  };
  const beat = beatAt(t, kicks);
  const kick = ease(1 - beat.after / 0.122) + ease(1 - beat.before / 0.081);
  const bass = beatAt(t, bassNotes);
  const fret = bass.current.key + (bass.next.key - bass.current.key) * ease(1 - bass.before / 0.184);
  const pull = ease(1 - bass.after / 0.176) + ease(1 - bass.before / 0.091);
  return { pulse, slide, blow, kick, fret, pull, snare: hit(snareRoll), ride: hit(rideBeat) };
}
export type TrioPose = ReturnType<typeof trioPose>;
