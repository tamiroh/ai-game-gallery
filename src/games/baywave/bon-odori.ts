import { smooth, TAU } from "./map";

export function drumAccent(beat: number) {
  const i = ((beat % 32) + 32) % 32;
  if (i % 8 === 5 && i < 24) return 0;
  return i % 8 === 0 || i % 8 === 3 || i % 8 === 6 ? 2 : 1;
}

export function bachiLift(t: number, side: number) {
  const offset = side < 0 ? 1 : 0;
  const beat = 2 * Math.round((4 * t - offset) / 2) + offset;
  const delta = t - beat * 0.25;
  const accent = drumAccent(beat);
  const arc = 1.217 + 0.224 * Math.sin(t * TAU);
  const pose = accent === 2 ? 1.724 : arc;
  if (delta < -0.125 && accent === 2) return arc + (pose - arc) * smooth(-0.25, -0.125, delta);
  if (!accent) return arc;
  const contact = delta < 0 ? smooth(-0.125, 0, delta) : smooth(0.201, 0, delta);
  const lift = delta < 0 ? pose : arc;
  return lift + (0.023 - lift) * contact;
}

export function odoriStep(index: number, offset: number, lag: number, scale: number) {
  const inner = index < 20;
  const start = TAU * (inner ? index / 20 : (index - 20) / 28);
  const ring = inner ? 9.48 : 14.32;
  const spin = 0.463 / ring;
  const pose = { x: 0, z: 0, y: 0, turn: 0 };
  const place = (t: number, side = 0) => {
    let lift = 0;
    if (side) {
      const beat = t + lag / TAU + (side === 1 ? 0.5 : 0);
      const f = beat - Math.floor(beat);
      const step = smooth(0.5, 1, f);
      lift = 0.089 * Math.sin(Math.PI * step);
      t += 0.25 - f + step;
    }
    const phase = TAU * t + lag;
    const radius = ring + offset + 0.076 * Math.sin(phase * 0.5);
    const angle = start - t * spin;
    const turn = angle + 1.166 + 0.371 * Math.sin(phase * 0.25);
    const step = side * 0.112 * scale;
    pose.x = radius * Math.sin(angle) + step * Math.cos(turn);
    pose.z = radius * Math.cos(angle) - step * Math.sin(turn);
    pose.turn = turn + 0.123 * side;
    pose.y = side ? lift : 0.041 + 0.027 * Math.cos(phase * 2);
    return pose;
  };
  return place;
}
