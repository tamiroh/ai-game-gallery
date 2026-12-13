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
  "post",
  "estate",
  "kettle",
  "tide",
  "sounder",
  "shop",
  "solstice",
  "globe",
  "press",
  "flight",
  "sender",
  "corridor",
  "pendulum",
  "market",
  "darkroom",
  "lowtide",
] as const;
export type Reel = (typeof reels)[number];
export type Entry = Extract<Reel, "line" | "post" | "market" | "darkroom" | "lowtide">;
export const entryNames: Record<Entry, string> = {
  line: "Side B",
  market: "Night Market",
  post: "Night Post",
  darkroom: "Darkroom",
  lowtide: "Low Tide",
};
export function reverseEntry(hash: string): Entry | undefined {
  if (hash === "#low-tide") return "lowtide";
  if (hash === "#side-b") return "line";
  if (hash === "#night-post") return "post";
  if (hash === "#darkroom") return "darkroom";
  if (hash === "#night-market") return "market";
}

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
  post: "The Night Post",
  estate: "Rain upstairs",
  kettle: "One more cup",
  tide: "The walking lights",
  sounder: "The whale exchange",
  shop: "Open 25 hours",
  solstice: "Summer on ice",
  globe: "A jar of August",
  press: "Out of register",
  flight: "Paper sky",
  sender: "Return to sender",
  corridor: "No such room",
  pendulum: "The hanging city",
  market: "The cat’s hour",
  darkroom: "The Darkroom",
  lowtide: "The town at low tide",
};

export type Memory = {
  nights: number;
  visits: number[];
  heard: number;
  changes: number;
  finished: number;
  postmarks: number[];
  returned: number;
  frequency: number;
  tolls: number;
  lantern: boolean;
  lit: boolean;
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
    postmarks: Array.isArray(state?.postmarks)
      ? [...new Set(state.postmarks.filter((i) => Number.isInteger(i) && i >= 0 && i < 4))]
      : [],
    returned: count(state?.returned),
    frequency: count(state?.frequency) & 3,
    tolls: count(state?.tolls) & 7,
    lantern: state?.lantern === true,
    lit: state?.lit !== false,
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
