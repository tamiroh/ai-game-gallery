import { shelteredRocks } from "./headlands";
import { expressColumns } from "./transit";
import { strait, supportPositions, canals, river, foothills } from "./eastbank";
import { breakwater, festival, inside, clamp, canalBridges, dice, dist, smooth, TAU, type Point } from "./map";

export const waterLevel = -1.85;
export function swell(x: number, z: number, time: number) {
  const deep = smooth(455, 632, z);
  const tide =
    0.11 * Math.sin(0.171 * x + 0.482 * z + time * 1.73) +
    0.061 * Math.sin(-0.71 * x + 0.338 * z + time * 2.24) +
    0.037 * Math.cos(0.916 * z + 0.215 * x + time * 3.11);
  return tide * deep;
}
export const southSea = { west: -844, east: 3560, limit: 2236, north: -1496 };
export const turbines = [
  { x: 679, z: 708 },
  { x: 855, z: 748 },
  { x: 967, z: 692 },
];
export const fleetPiers = [2844.718, 2897.637, 3011.593, 3074.739, 3132.267];
export const marinas = [
  { name: "Sunset Marina", x: 8, z: 130, heading: Math.PI / 2, berth: { x: 22, z: 130 } },
  { name: "Carnival Wharf", x: 213, z: 131, heading: Math.PI, berth: { x: 213, z: 146 } },
  { name: "East Harbor", x: 369, z: 101, heading: Math.PI, berth: { x: 369, z: 116 } },
  { name: "Beacon Landing", x: 86, z: 324, heading: 0, berth: { x: 86, z: 308 } },
  { name: "North Marina", x: 66, z: -209, heading: -Math.PI / 2, berth: { x: 52, z: -209 } },
  { name: "Park Pier", x: 560, z: 183, heading: -Math.PI / 2, berth: { x: 546, z: 183 } },
  { name: "Riverwalk", x: 66, z: -610, heading: -Math.PI / 2, berth: { x: 52, z: -610 } },
  { name: "Fisher Pier", x: -563, z: 774, heading: Math.PI, berth: { x: -563, z: 790 } },
  { name: "Wind Coast", x: 799, z: 654, heading: Math.PI, berth: { x: 799, z: 670 } },
  { name: "Dome Landing", x: -17, z: 998, heading: 0, berth: { x: -17, z: 982 } },
  { name: "Festival Pier", x: 249, z: 1445, heading: Math.PI, berth: { x: 249, z: 1461 } },
  { name: "Ocean Walk Pier", x: 1022, z: 181, heading: Math.PI / 2, berth: { x: 1038, z: 181 } },
  { name: "Castle Pier", x: 1476, z: -1108, heading: -Math.PI / 2, berth: { x: 1460, z: -1108 } },
  { name: "Sailfront Pier", x: 1476, z: 97, heading: -Math.PI / 2, berth: { x: 1460, z: 97 } },
  { name: "Golden Marina", x: 1476, z: 1236, heading: -Math.PI / 2, berth: { x: 1460, z: 1236 } },
  { name: "College Marina", x: 2200, z: -947, heading: -Math.PI / 2, berth: { x: 2184, z: -947 } },
  { name: "Jade Quay", x: 2124, z: 506, heading: Math.PI / 2, berth: { x: 2140, z: 506 } },
  { name: "Opera Landing", x: 2200, z: 643, heading: -Math.PI / 2, berth: { x: 2184, z: 643 } },
  { name: "Mariner Wharf", x: 2421, z: 1372, heading: Math.PI, berth: { x: 2421, z: 1388 } },
  { name: "Circuit Pier", x: 3484, z: 49, heading: Math.PI / 2, berth: { x: 3500, z: 49 } },
  { name: "College Pier", x: 2536, z: -1276, heading: 0, berth: { x: 2536, z: -1292 } },
  { name: "Alba Marina", x: 2944, z: 1372, heading: Math.PI, berth: { x: 2944, z: 1388 } },
];
export function nearestMarina(p: Point, water: boolean) {
  let nearest = 0;
  let length = Infinity;
  marinas.forEach((m, id) => {
    const d = dist(p, water ? m.berth : m);
    if (d < length) {
      nearest = id;
      length = d;
    }
  });
  return { id: nearest, distance: length };
}
export function bridge(x: number, z: number) {
  if (x > river.left && x < river.right) {
    for (const q of canals) {
      if (Math.abs(z - q) < 32) return 0.66 * (1 - smooth(12, 31, Math.abs(z - q)));
    }
    return 0;
  }
  if (z > 371) return 0;
  if (x < 12 || x > 62) return 0;
  const d = Math.min(...canalBridges.map((p) => Math.abs(p - z)));
  return 1 - smooth(12, 31, d);
}
function eastChannel(x: number, z: number) {
  if (shelteredRocks(x, z)) return false;
  if (x < 1469) {
    if ((z < 53.5 && x < 1054) || (z < 594 && x < 1030) || (z < -823 && x < 1168)) return false;
    if (z < -760 && x < 1170) return false;
    if (Math.abs(z + 179) < 9.712 && expressColumns.some((px) => Math.abs(x - px) < 7.371)) return false;
    for (let i = 0; i < strait.length; i++) {
      const q = strait[i];
      const dist = Math.abs(z - q.z);
      if (dist > 21) continue;
      if (x < q.left + 77 || x > q.right - 77) return false;
      const pillars = supportPositions[i];
      for (let j = 0; j < pillars.length; j++) if (Math.abs(x - pillars[j]) < 8.5) return false;
    }
    return true;
  }
  if (z > 1376 && z < 1405.431 && fleetPiers.some((u) => Math.abs(u - x) < 7.367)) return false;
  if (z > 1376 && z < 1419 && x > 2240 && x < 2326) return false;
  if (z < river.north - 3 || z > river.south + 3) return true;
  if (x < 2947) {
    if (x < river.left + 4 || x > river.right - 4) return false;
    for (const b of canals) if (Math.abs(z - b) < 14 && Math.abs(x - 2162) > 25) return false;
    return true;
  }
  for (const f of foothills) {
    if (Math.abs(z - f.z) < f.d / 2 + 3 && x < f.x + f.w / 2 + 4) return false;
  }
  return true;
}
function westChannel(x: number, z: number) {
  if (z < -746) return false;
  if (z > 728) {
    if (inside({ x, z }, breakwater, 3.84) || inside({ x, z }, festival, 3.184)) return false;
    if (Math.abs(x + 152) < 13 && (z < 766 || (z > 928 && z < 995))) return false;
    if (x < -336 && x > -392 && z > 1082 && z < 1336) return false;
  }
  if (z <= 315) {
    if (x < 15 || x > 553) return false;
  } else if (z < 460) {
    if (x < 163 || x > 553 || (Math.abs(x - 373) < 13 && Math.abs(z - 443) < 19)) return false;
  } else {
    if ((x < -99 && z < 652) || (x > 553 && z < 594)) return false;
    if (Math.abs(x + 152) < 13 && z < 766) return false;
    if ((z < 463 && x < 164) || (Math.abs(x - 373) < 13 && z < 462)) return false;
    if (x < -262 && x > -800 && z < 709) return false;
    if (x > 648 && x < 945 && z < 662) return false;
    if ((Math.abs(x + 563) < 10 && z < 756) || (Math.abs(x + 563) < 34 && z > 749 && z < 781)) return false;
    if (z > 679 && x > 667 && turbines.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < 8 ** 2)) return false;
  }
  if (z < 54) {
    const d = Math.min(Math.abs(z - 34), Math.abs(z + 114), Math.abs(z + 262), Math.abs(z + 482), Math.abs(z + 686));
    return Math.abs(x - 37) <= 10 + clamp(d - 12, 0, 12);
  }
  if (x > 531 && z > 204 && z < 290) return false;
  if (z < 139 && x > 128 && x < 256) return false;
  if (z < 109 && x > 273 && x < 393) return false;
  return true;
}
export function navigable(x: number, z: number) {
  if (z < southSea.north || z > southSea.limit || x < southSea.west || x > southSea.east) return false;
  if (!(x > 984 ? eastChannel(x, z) : westChannel(x, z))) return false;
  for (const { x: px, z: pz, berth } of marinas) {
    if (Math.abs(x - px) > 18 || Math.abs(z - pz) > 18) continue;
    if (berth.x === px) {
      if (Math.abs(x - px) < 5 && Math.abs(z - pz) < Math.abs(berth.z - pz) - 1.001) return false;
    } else if (Math.abs(z - pz) < 5 && Math.abs(x - px) < Math.abs(berth.x - px) - 1.001) return false;
  }
  return true;
}
export function sail(p: Point, dx: number, dz: number) {
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.25));
  for (let i = 0; i < n; i++) {
    const x = p.x + dx / n,
      z = p.z + dz / n;
    if (navigable(x, z)) {
      p.x = x;
      p.z = z;
    } else if (navigable(x, p.z)) p.x = x;
    else if (navigable(p.x, z)) p.z = z;
    else if (p.z < 54 && p.x < 62) {
      const forward = Math.sign(37 - p.x) * Math.abs(dz / n);
      if (navigable(p.x + forward, z)) p.x += forward;
    }
  }
}
export function createFleet() {
  const rng = dice(19324);
  const ships = Array.from({ length: 25 }, (_, i) => {
    const index = Math.floor(i / 5);
    const left = 49 + index * 3;
    return {
      x: 0,
      z: 0,
      yaw: 0,
      alongZ: false,
      size: 7.7 + rng() * 10.7,
      lane: 164 + index * 32,
      left,
      right: 514,
      cargo: false,
      speed: index % 3 === 0 ? 3.317 : 0.936,
      sails: index % 3 !== 0,
      offset: ((i % 5) + rng() * 0.632) / 5,
    };
  });
  for (let j = 0; j < 12; j++) {
    const cargo = j < 3;
    const offshore = j < 6;
    ships.push({
      x: 0,
      z: 0,
      yaw: 0,
      alongZ: false,
      cargo,
      offset: ((j % 3) + 0.735 * rng()) / 3,
      size: cargo ? 62 : 11 + 8 * rng(),
      sails: !cargo && j % 3 !== 1,
      lane: cargo ? 855 : offshore ? 806 : 514 + (j % 2) * 77,
      left: offshore ? -789 : -65,
      right: offshore ? 954 : 493,
      speed: cargo ? 5.47 : offshore ? 4.914 : j % 2 ? 0.987 : 3.432,
    });
  }
  for (const [lane, left, right, n] of [
    [1172.3, -682, 994, 7],
    [1283, -694, 1067, 8],
    [1352, -729, 976, 7],
    [2162, -1372, 1429, 14],
    [1217, -720, 1333, 4],
    [3296, 1138, 1378, 3],
  ]) {
    const canal = lane === 2162;
    for (let j = 0; j < n; j++) {
      const ferry = lane === 1217;
      ships.push({
        x: 0,
        z: 0,
        yaw: 0,
        alongZ: true,
        cargo: ferry,
        offset: (j + 0.316 * rng()) / n,
        size: ferry ? 62 : canal ? 7.392 : 9.941 + rng() * 8.188,
        sails: !ferry && !canal && j % 2 === 0,
        lane,
        left,
        right,
        speed: ferry ? 6.742 : canal ? 4.453 : lane === 1283 ? 6.77 : 5.542,
      });
    }
  }
  for (const [lane, left, right, n, speed] of [
    [1442, 2375, 2725, 5, 3.52],
    [1503, 2375, 2725, 4, 2.89],
    [-1367, 2220, 3131, 9, 4.28],
  ]) {
    for (let j = 0; j < n; j++)
      ships.push({
        x: 0,
        z: 0,
        yaw: 0,
        alongZ: false,
        cargo: false,
        offset: (j + 0.368 * rng()) / n,
        size: 9.32 + 6.991 * rng(),
        sails: lane === 1503 || j % 3 !== 1,
        lane,
        left,
        right,
        speed,
      });
  }
  return ships;
}
export type Fleet = ReturnType<typeof createFleet>;
export function moveFleet(fleet: Fleet, time: number) {
  for (const ship of fleet) {
    const { left, right, lane, offset, speed } = ship;
    const radius = ship.cargo ? 16.183 : 9.3;
    const length = right - left;
    const curve = radius * TAU * 0.5;
    const cycle = 2 * (length + curve);
    const d = (time * speed + offset * cycle) % cycle;
    if (d < length) {
      ship.x = left + d;
      ship.z = lane - radius;
      ship.yaw = 0;
    } else if (d < length + curve) {
      const a = (d - length) / radius;
      ship.x = right + radius * Math.sin(a);
      ship.z = lane - radius * Math.cos(a);
      ship.yaw = -a;
    } else if (d < cycle - curve) {
      ship.x = right - (d - length - curve);
      ship.z = lane + radius;
      ship.yaw = -Math.PI;
    } else {
      const a = (d - cycle) / radius;
      ship.x = left + radius * Math.sin(a);
      ship.z = lane - radius * Math.cos(a);
      ship.yaw = -a;
    }
    if (ship.alongZ) {
      const x = ship.x;
      ship.x = ship.z;
      ship.z = x;
      ship.yaw = -Math.PI * 0.5 - ship.yaw;
    }
  }
}
export function avoidShips(p: Point, fleet: Fleet) {
  for (const boat of fleet) {
    if (dist(p, boat) > boat.size * 0.546 + 2) continue;
    const u = Math.cos(boat.yaw),
      v = -Math.sin(boat.yaw);
    const r = boat.cargo ? 7.901 : boat.size * 0.161 + 1.07;
    const half = boat.size * (boat.cargo ? 0.393 : 0.35);
    const dx = p.x - boat.x,
      dz = p.z - boat.z;
    const along = clamp(dx * u + dz * v, -half, half);
    const a = dx - u * along,
      b = dz - v * along;
    const d = Math.hypot(a, b);
    if (d < r && d > 0.001) sail(p, a * (r / d - 1), b * (r / d - 1));
  }
}
