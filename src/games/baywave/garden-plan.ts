export const parks = [
  {
    name: "Castle",
    x: 1592,
    z: -1114,
    curve: 0.419,
    sectors: 4,
    wave: 0.053,
    palette: [0x8c3946, 0x226988, 0xe6d0ac, 0xffb47b, 0x68bef4],
    trees: [0, 1, 1, 3, 4, 4],
  },
  {
    name: "Windrose",
    x: 1592,
    z: 8.5,
    curve: 0.074,
    sectors: 3,
    wave: 0.036,
    palette: [0x1f4d6b, 0x278a99, 0xecd1a2, 0x6adcf8, 0xffcf68],
    trees: [1, 6, 2, 3, 5],
  },
  {
    name: "Swing",
    x: 1928,
    z: 1055,
    curve: 0.303,
    sectors: 2,
    wave: 0.092,
    palette: [0x442849, 0x984132, 0xc18a64, 0xffc157, 0xf18bbe],
    trees: [0, 1, 1, 3, 5],
  },
  {
    name: "Hummingbird",
    x: 2744,
    z: 8.5,
    curve: 0.189,
    sectors: 4,
    wave: -0.071,
    palette: [0x17665c, 0x6361a4, 0xe7c7a2, 0x68fbc8, 0xff97a9],
    trees: [2, 4, 4, 6, 6],
  },
  {
    name: "Sun",
    x: 2298,
    z: 388,
    curve: 0.079,
    sectors: 6,
    wave: 0.042,
    palette: [0xa2422d, 0xd27635, 0xe1c08d, 0xffb469, 0xffe178],
    trees: [0, 0, 2, 3, 5],
  },
  {
    name: "Moon",
    x: 2408,
    z: 388,
    curve: 0.057,
    sectors: 2,
    wave: -0.075,
    palette: [0x223267, 0x36748d, 0xbbbaaf, 0x91cbff, 0xdd94fd],
    trees: [1, 4, 4, 6],
  },
  {
    name: "Sky",
    x: 2520,
    z: 782.5,
    curve: 0.274,
    sectors: 4,
    wave: 0.064,
    palette: [0x315376, 0xa7493c, 0xedd1ac, 0xffce73, 0x76eaff],
    trees: [2, 3, 4, 5, 6],
  },
] as const;

export type Park = (typeof parks)[number];
export type GardenName = Park["name"];
export const promenadeRadius = 9.876;
export const rim = 5.714;

export const blooms: Record<GardenName, readonly number[]> = {
  Castle: [0xe14752, 0xf692ad, 0xffedcd, 0xde2847],
  Windrose: [0x6590e9, 0xe0cafb, 0x397bec, 0xffeece],
  Swing: [0xe75c46, 0xeba639, 0xe32454, 0xffbe46],
  Hummingbird: [0xf472ab, 0xbf60dd, 0xff386c, 0xff9667],
  Sun: [0xffae19, 0xffdc42, 0xff7b27, 0xffc228],
  Moon: [0xaf6df9, 0x729cee, 0xe9ceff, 0x7f6eee],
  Sky: [0xe93745, 0xf4eac9, 0x60b5ed, 0x4c6acf],
};
export const bedRadius = 14.04;
export const bedAngle = 0.303;
