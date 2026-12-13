export const reels = [
  "shore",
  "platform",
  "coach",
  "orchard",
  "laundry",
  "apartment",
  "signal",
  "crossing",
  "atrium",
  "pool",
  "shoal",
  "theatre",
  "garden",
  "relay",
  "archive",
  "morning",
  "line",
] as const;
export type Reel = (typeof reels)[number];

export const titles: Record<Reel, string> = {
  shore: "Sunset, 25:61",
  platform: "The last stop",
  coach: "Window seat",
  orchard: "The singing field",
  laundry: "Spin cycle",
  apartment: "Someone is home",
  signal: "Color bars",
  crossing: "Walk, please",
  atrium: "The lost umbrellas",
  pool: "Low water",
  shoal: "The dry aquarium",
  theatre: "House lights",
  garden: "Night bloom",
  relay: "The exchange",
  archive: "The other takes",
  morning: "First call",
  line: "All lines are busy",
};

export type Memory = {
  nights: number;
  visits: number[];
  heard: number;
  changes: number;
  finished: number;
};
function count(n?: number) {
  return Number.isInteger(n) && n! > 0 ? Math.min(99999, n!) : 0;
}
export function memory(state?: Memory): Memory {
  return {
    nights: count(state?.nights),
    visits: reels.map((_, i) => count(state?.visits?.[i])),
    heard: count(state?.heard) & 63,
    changes: count(state?.changes),
    finished: count(state?.finished),
  };
}
export function spins(mem: Memory, reel: Reel) {
  return mem.visits[reels.indexOf(reel)];
}
export function enter(mem: Memory, reel: Reel) {
  return ++mem.visits[reels.indexOf(reel)];
}
export function heard(mem: Memory, index: number) {
  return !!(mem.heard & (1 << index));
}
export function voices(mem: Memory) {
  return [0, 1, 2, 3, 4, 5].filter((i) => heard(mem, i)).length;
}
