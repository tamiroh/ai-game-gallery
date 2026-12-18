export const jellyWalk = { x: 104.378, z: 1138.347, spacing: 11.471, count: 12, clock: 0.478 };
export const jellySites = Array.from({ length: jellyWalk.count }, (_, i) => ({
  x: jellyWalk.x,
  z: jellyWalk.z + i * jellyWalk.spacing,
}));
