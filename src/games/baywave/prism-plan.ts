export const spoolTurns = [5, 6];
export const revolution = 1.8;
export const crossing = { x: -152, z: -584 };
export const cornerRadius = 11.367;
export const halfWidth = 19.213;
export const cornerCenter = halfWidth - cornerRadius;
export const unitWidth = (halfWidth + cornerCenter) / 4;
export const passageAxis = (cornerRadius - unitWidth) / 2;
export const inner = passageAxis - unitWidth / 2;
export const outerEdge = passageAxis + unitWidth / 2;

export const prismSites = [
  {
    dx: 1,
    dz: -1,
    high: 139,
    wall: 0x376c91,
    neon: 0xfd4379,
    ink: 0x2a214f,
    trim: 0xe89455,
    light: 0xffa6aa,
    name: "LUNA",
  },
  {
    dx: -1,
    dz: -1,
    high: 56,
    wall: 0x7697b6,
    neon: 0xff8332,
    ink: 0x3d2332,
    trim: 0xaf6748,
    light: 0xffc565,
    name: "RECORDS",
  },
  {
    dx: -1,
    dz: 1,
    high: 87,
    wall: 0xad8788,
    neon: 0x2cefe6,
    ink: 0x102f4b,
    trim: 0x3976ae,
    light: 0x5cdce3,
    name: "BAYWAVE",
  },
  {
    dx: 1,
    dz: 1,
    high: 51,
    wall: 0x546293,
    neon: 0x7d70ff,
    ink: 0x1a4041,
    trim: 0xc29749,
    light: 0xffdc85,
    name: "COAST",
  },
].map(({ dx, dz, ...site }, index) => {
  const x = crossing.x + dx * 34,
    z = crossing.z + dz * 34;
  const angle = (index * Math.PI) / 2,
    cos = Math.round(Math.cos(angle)),
    sin = Math.round(Math.sin(angle));
  return {
    ...site,
    dx,
    dz,
    index,
    x,
    z,
    angle,
    cos,
    sin,
    point: (u: number, v: number) => ({ x: x + u * cos + v * sin, z: z + v * cos - u * sin }),
  };
});
export const hotelDoor = { x: prismSites[3].x + passageAxis, z: prismSites[3].z + halfWidth };
export type PrismSite = (typeof prismSites)[number];
export function inPrism(x: number, z: number) {
  const u = Math.abs(x - crossing.x),
    v = Math.abs(z - crossing.z);
  if (u < 14.641 || v < 14.641 || u > 53.624 || v > 53.624) return false;
  return Math.hypot(Math.max(0, 34 - cornerCenter - u), Math.max(0, 34 - cornerCenter - v)) < cornerRadius + 0.21;
}
