import { bassNotes, tideBeat } from "./tide-swing";

const tonic = [53, 56, 62, 67];
const sub = [55, 61, 65, 70];
const minor = [51, 58, 62, 67];
const diminished = [52, 58, 61, 67];
const dominant = [51, 57, 62, 67];
const borrowed = [53, 59, 64, 69];
const changes = [
  [tonic, tonic],
  [sub, sub],
  [[50, 56, 60, 65], tonic],
  [tonic, [50, 56, 63, 65]],
  [sub, sub],
  [diminished, diminished],
  [tonic, [56, 60, 65, 70]],
  [borrowed, [53, 59, 62, 68]],
  [minor, minor],
  [dominant, [51, 57, 60, 65]],
  [tonic, borrowed],
  [minor, dominant],
];
const rhythm = [
  [
    [3, 2],
    [8, 3],
  ],
  [
    [2, 2],
    [5, 1],
    [9, 2],
  ],
  [
    [0, 3],
    [8, 2],
  ],
  [
    [3, 1],
    [6, 2],
    [11, 1],
  ],
  [
    [0, 4],
    [6, 2],
  ],
  [
    [2, 3],
    [8, 2],
  ],
  [
    [3, 3],
    [9, 1],
  ],
  [
    [2, 2],
    [6, 2],
    [9, 2],
  ],
  [
    [0, 3],
    [5, 1],
    [8, 3],
  ],
  [
    [3, 2],
    [6, 1],
    [9, 3],
  ],
  [
    [3, 2],
    [8, 3],
  ],
  [
    [0, 2],
    [5, 1],
    [9, 2],
  ],
];
const turns = [
  [72, 70, 67],
  [65, 67, 70],
  [68, 67, 65],
  [65, 68, 70, 74],
  [72, 70, 67],
  [67, 64, 61],
  [70, 74, 77],
  [77, 76, 74],
  [75, 74, 72],
  [72, 69, 65],
  [67, 69, 70],
  [72, 69, 65, 69],
];
const tick = tideBeat / 3;
export const lowest = 24;
export const keyCount = 61;
function cutRoll() {
  const notes: { at: number; key: number; length: number; power: number }[] = [];
  for (let bar = 0; bar < 24; bar++) {
    const verse = bar >= 12;
    const j = bar % 12;
    const play = (beat: number, key: number, beats: number, power: number) => {
      notes.push({ at: (bar * 12 + beat) * tick, key, length: beats * tick, power });
    };
    for (const n of [0, 2]) {
      const bass = bassNotes[bar * 4 + n].key;
      play(3 * n, bass, 1.846, n === 0 ? 0.991 : 0.882);
      if (n === 0 && bar % 2 === 0) play(3 * n, bass + 12, 1.739, 0.458);
    }
    const answer = bar === 15 || bar === 19;
    const chords = answer
      ? [
          [0, 2],
          [6, 2],
        ]
      : rhythm[verse ? (j + 7) % 12 : j];
    for (const [beat, hold] of chords) {
      const notes = changes[j][beat < 6 ? 0 : 1];
      notes.forEach((key, i) => {
        if (i === 3 && verse) return;
        play(beat + 0.037 * i, key, hold - 0.248, (i === 1 ? 0.677 : 0.628) * (beat % 3 === 0 ? 1 : 0.747));
      });
    }
    if (verse) {
      const phrase = turns[j];
      const sequence = answer ? [0, 2, 3, 5, 6, 8, 9, 11] : j % 2 ? [3, 8, 9] : [2, 5, 8];
      for (const [i, beat] of sequence.entries()) {
        const key = phrase[i % phrase.length];
        play(
          beat,
          key,
          i + 1 === sequence.length ? 0.788 : Math.min(1.866, sequence[i + 1] - beat - 0.239),
          beat % 3 ? 0.713 : 0.864,
        );
      }
    }
  }
  notes.sort((a, b) => a.at - b.at);
  const last = new Map<number, (typeof notes)[number]>();
  for (const n of notes) {
    const q = last.get(n.key);
    if (q) q.length = Math.min(q.length, n.at - q.at - 0.061);
    last.set(n.key, n);
  }
  return notes;
}
export const paperRoll = cutRoll();
