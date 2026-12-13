export const bars = [
  { chord: [38, 45, 54, 57, 62, 66], theme: [78, 4, 76, 2, 74, 2, 69, 2, 66, 2] },
  { chord: [35, 42, 50, 54, 59, 66], theme: [71, 5, 73, 1, 74, 2, 78, 2, 81, 2] },
  { chord: [31, 38, 50, 55, 59, 67], theme: [83, 4, 81, 2, 79, 2, 78, 2, 74, 2] },
  { chord: [33, 40, 49, 55, 61, 64], theme: [76, 7, 69, 1, 73, 2, 76, 2] },
  { chord: [30, 37, 45, 54, 57, 62], theme: [78, 3, 76, 1, 74, 2, 69, 2, 66, 2, 64, 2] },
  { chord: [31, 38, 47, 55, 59, 62], theme: [67, 2, 71, 2, 74, 3, 76, 1, 78, 2, 79, 2] },
  { chord: [33, 40, 52, 55, 61, 69], theme: [81, 4, 85, 2, 83, 2, 81, 2, 76, 2] },
  { chord: [38, 45, 50, 54, 57, 62], theme: [78, 2, 76, 1, 73, 1, 74, 8] },
  { chord: [35, 42, 50, 54, 59, 62], theme: [66, 2, 71, 2, 74, 4, 73, 3, 71, 1] },
  { chord: [30, 37, 49, 58, 61, 66], theme: [70, 6, 66, 2, 73, 2, 76, 2] },
  { chord: [31, 38, 47, 55, 59, 62], theme: [74, 3, 76, 1, 78, 2, 79, 2, 83, 3, 81, 1] },
  { chord: [33, 40, 49, 55, 61, 64], theme: [81, 4, 79, 2, 76, 2, 73, 2, 69, 2] },
  { chord: [31, 38, 47, 55, 59, 62], theme: [79, 4, 78, 2, 76, 2, 74, 2, 71, 2] },
  { chord: [30, 37, 50, 54, 57, 62], theme: [69, 3, 73, 1, 74, 2, 78, 2, 81, 4] },
  { chord: [33, 40, 49, 55, 61, 64], theme: [85, 2, 88, 2, 86, 2, 85, 2, 83, 2, 81, 2] },
  { chord: [38, 45, 50, 54, 57, 62], theme: [86, 7, 81, 1, 78, 2, 74, 2] },
];
export const overtureDuration = 2 * bars.length;
export function orchestraBeat(t: number) {
  const time = t % overtureDuration,
    bar = Math.floor(time / 2);
  const tick = (time - 2 * bar) * 6;
  const { theme, chord } = bars[bar];
  let index = 0,
    end = theme[1];
  while (index + 2 < theme.length && tick > end) {
    index += 2;
    end += theme[index + 1];
  }
  const note = theme[index],
    duration = theme[index + 1];
  let count = index / 2;
  for (let i = 0; i < bar; i++) count += bars[i].theme.length / 2;
  return {
    bar,
    tick,
    chord,
    note,
    duration,
    stroke: count + 1 - (end - tick) / duration,
    beat: tick / 4,
    solo: bar >= 8 && bar < 12,
  };
}
