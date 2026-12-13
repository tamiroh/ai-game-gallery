export const launchField = { x: 2576, z: 585 };
export const balloonViews = ["Basket", "Chase view", "Canopy"];
export const floats = [
  { x: -62, z: -63, height: 22.93, scale: 0.84, yaw: -0.833 },
  { x: 65, z: -46, height: 3.71, scale: 1.047, yaw: 0.319 },
  { x: 66, z: 58, height: 37.641, scale: 0.925, yaw: -2.481 },
  { x: -58, z: 58, height: 0.161, scale: 0.933, yaw: 2.844 },
];
const keys = [
  [0, 2576, 585, 0.117, -90, -6],
  [3, 2576, 585, 1.338, -90, -6],
  [10, 2562, 590, 35.133, -92, -9],
  [22, 2480, 613, 108.1, -83, -22],
  [34, 2335, 646, 119.451, -67, -27],
  [46, 2175, 593, 89.423, -66, -21],
  [62, 2071, 392, 115.246, -39, -15],
  [79, 2003, 172, 176.438, -37, -13],
  [95, 1940, -18, 219.34, -74, -7],
  [109, 1979, -191, 209.316, -121, -14],
  [123, 2167, -262, 165.442, -178, -18],
  [139, 2348, -241, 159.147, -245, -15],
  [154, 2531, -125, 177.733, -201, -22],
  [170, 2608, 67, 148.72, -148, -16],
  [188, 2573, 292, 139.877, -119, -24],
  [200, 2565, 453, 90.734, -105, -27],
  [213, 2571, 566, 31.239, -92, -18],
  [222, 2576, 585, 1.683, -90, -7],
  [226, 2576, 585, 0.117, -90, -6],
  [230, 2576, 585, 0.117, -90, -6],
];
export const flightSeconds = keys[keys.length - 1][0];
const ease = (t: number) => t * t * (3 - 2 * t);
export function balloonPose(time: number) {
  const t = time % flightSeconds;
  const i = keys.findLastIndex((p) => p[0] <= t);
  const a = keys[i],
    b = keys[i + 1];
  const step = b[0] - a[0],
    u = (t - a[0]) / step;
  const slope = (i: number, j: number) => {
    if (i === 0 || i === keys.length - 1) return 0;
    const a = keys[i - 1],
      b = keys[i],
      c = keys[i + 1];
    const m = (b[j] - a[j]) / (b[0] - a[0]),
      n = (c[j] - b[j]) / (c[0] - b[0]);
    return m * n <= 0 ? 0 : (2 * m * n) / (m + n);
  };
  const value = (j: number) =>
    a[j] + ease(u) * (b[j] - a[j]) + u * (1 - u) * step * ((1 - u) * slope(i, j) - u * slope(i + 1, j));
  const toRad = Math.PI / 180;
  const drift = ease(Math.min(1, value(3) / 32));
  const x = value(1) + drift * Math.sin(0.644 * t) * 0.41;
  const y = value(3) + drift * Math.cos(0.827 * t) * 0.376;
  const z = value(2) + drift * Math.cos(0.452 * t) * 0.631;
  const yaw = value(4) * toRad + 0.0191 * drift * Math.sin(0.564 * t);
  const pitch = value(5) * toRad + 0.0173 * drift * Math.cos(0.672 * t);
  return { x, y, z, yaw, pitch, drift };
}
export function burner(t: number) {
  const e = t % 8;
  const burst = (a: number, b: number) => ease(Math.max(0, Math.min(1, (e - a) * 8, (b - e) * 6)));
  return burst(0.576, 2.467) + burst(5.354, 6.124);
}
export function airTour(t: number, view: number) {
  const { x, y, z, yaw, pitch, drift } = balloonPose(t);
  if (view === 1) {
    const angle = yaw + 0.469 * Math.cos(t * 0.11);
    const dist = 55.182;
    return {
      x: x - dist * Math.sin(angle),
      y: y + 15.834 + 17.961 * drift,
      z: z + dist * Math.cos(angle),
      yaw: angle,
      pitch: -0.063 - 0.266 * drift,
      fov: 55.134,
    };
  }
  if (view === 2)
    return {
      x: x + 0.914 * Math.cos(yaw),
      y: y + 3.524,
      z: z + 0.914 * Math.sin(yaw),
      yaw: yaw - 1.571,
      pitch: 1.446,
      fov: 95,
    };
  const sway = 0.118 + 0.237 * drift;
  return {
    x: x + sway * Math.sin(yaw),
    y: y + 1.894 + 0.166 * drift,
    z: z - sway * Math.cos(yaw),
    yaw,
    pitch: pitch - 0.031 * drift,
    fov: 78.531,
  };
}
