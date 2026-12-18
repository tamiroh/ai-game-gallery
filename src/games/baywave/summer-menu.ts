import { wharf } from "./map";

export const enum Menu {
  Corn,
  Ice,
  Fish,
  Tako,
  Taiyaki,
  Ramune,
  Soba,
  Candy,
}
export const dishes = [
  ["KON", "GRILLED CORN", "#fdb641", "#431534"],
  ["MELON", "SHAVED ICE", "#16719f", "#fff6c9"],
  ["KINGYO", "GOLDFISH", "#a91d4a", "#ffefc6"],
  ["TAKO", "TAKOYAKI", "#be2926", "#ffdb94"],
  ["TAIYAKI", "RED BEAN CAKES", "#b44e14", "#fff1b1"],
  ["RAMUNE", "MARBLE SODA", "#176e77", "#bbfcff"],
  ["YAKISOBA", "FRIED NOODLES", "#33305e", "#ffe291"],
  ["WATAME", "COTTON CANDY", "#ef6998", "#461846"],
] as const;
export const foodRows = [1299, 1309, 1318.964, 1328.928, 1361.516, 1371.42, 1381.371, 1393.308];
export const hot = (t: Menu) => t === Menu.Corn || t === Menu.Tako || t === Menu.Taiyaki || t === Menu.Soba;
export const booths = [-1, 1].flatMap((side) => {
  const line: Menu[] = side < 0 ? [3, 2, 1, 0, 5, 6, 7, 4] : [1, 4, 6, 7, 2, 0, 3, 5];
  const markets = foodRows.map((z, i) => ({
    x: wharf.x + side * 9.367,
    z,
    angle: (-side * Math.PI) / 2,
    seed: 4 + i * 3 + side,
    t: line[i],
  }));
  for (let i = 0; i < 6; i++) {
    const x = wharf.x + side * (36.15 + i * 12.845);
    markets.push({ x, z: 1412.139, angle: 0, seed: 68 + i * 5 + side, t: (i * 3 + 1 + side) % 8 });
    if (i % 2) markets.push({ x, z: 1432.776, angle: Math.PI, seed: 821 + i * 5 + side, t: (i + 2 + side) % 8 });
  }
  return markets;
});
export const stallFront = ({ x, z, angle }: { x: number; z: number; angle: number }) => ({
  x: x + Math.sin(angle) * 0.811,
  z: z + Math.cos(angle) * 0.811,
});
