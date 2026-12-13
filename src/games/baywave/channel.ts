import { grid } from "./map";
import { navigable, southSea } from "./water";

export const spacing = 2;
export const side = grid.width / spacing;
export const size = (side * grid.depth) / spacing;
const x0 = -grid.west / spacing,
  z0 = -grid.north / spacing;
export const index = (x: number, z: number) => Math.round(x / spacing) + x0 + side * (Math.round(z / spacing) + z0);
export const point = (n: number) => ({ x: ((n % side) - x0) * spacing, z: (Math.floor(n / side) - z0) * spacing });

export function waterways() {
  const cost = new Uint8Array(size);
  for (let x = southSea.west; x <= southSea.east; x += spacing) {
    for (let z = x > 984 ? southSea.north : x > 14 && x < 554 ? -752 : 460; z <= southSea.limit; z += spacing) {
      if (
        navigable(x, z) &&
        navigable(x + 0.57, z + 0.57) &&
        navigable(x - 0.57, z - 0.57) &&
        navigable(x + 0.57, z - 0.57) &&
        navigable(x - 0.57, z + 0.57)
      )
        cost[index(x, z)] = 10;
    }
  }
  return cost;
}
