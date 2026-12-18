import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { TAU, type Point } from "./map";
import { cream, type Scenery } from "./scenery";
import { player } from "./street-ballers";
import { gameBall } from "./court-kit";
import { netDepth, rimX, rimY, hoopDrill, ballRadius, bounces, gameTime, period } from "./hoop-drill";

function net(k: Kit) {
  const p = (i: number, t: number): V => {
    const r = 0.263 - 0.061 * t;
    return [r * Math.cos((i * TAU) / 14), -netDepth * t, r * Math.sin((i * TAU) / 14)];
  };
  for (let i = 0; i < 14; i++) {
    for (const d of [-1, 1]) {
      k.rod(p(i, 0), p(i + d * 0.5, 0.543), 0.009, cream, Fx.satin, 4, 0.009, false);
      k.rod(p(i + d * 0.5, 0.543), p(i + d, 1), 0.009, cream, Fx.satin, 4, 0.008, false);
    }
    k.rod(p(i, 1), p(i + 1, 1), 0.009, cream, Fx.satin, 4);
  }
}
function game(s: Scenery) {
  const group = new T.Group(),
    players = new T.Group(),
    k = new Kit();
  group.name = "Street court";
  s.view.scene.add(group);
  net(k);
  const mesh = s.view.mesh(k, group);
  mesh.name = "Basket net";
  mesh.matrixAutoUpdate = false;
  const far = mesh.clone();
  far.matrix.makeTranslation(-rimX, rimY, 0);
  group.add(far, players);
  const shooter = player(s, players, false);
  const receiver = player(s, players, true);
  gameBall(k, ballRadius, 0xff7021, 24);
  const ball = s.view.mesh(k, players);
  ball.name = "Basketball";
  const sound = { x: 0, z: 0, strike: -1, visible: false };
  const tick = (t: number, wet: number, q?: Scenery["courts"][number]) => {
    group.visible = !!q;
    players.visible = sound.visible = !!q && wet < 0.773;
    if (!q) return;
    group.position.set(q.x, q.y, q.z);
    group.rotation.y = q.angle + (q.seed % 2) * Math.PI;
    if (!players.visible) {
      mesh.matrix.makeTranslation(rimX, rimY, 0);
      mesh.matrixWorldNeedsUpdate = true;
      return;
    }
    const elapsed = gameTime(t, q.seed);
    const f = hoopDrill(elapsed);
    mesh.matrix.set(1, -f.netX / netDepth, 0, rimX, 0, 1 + f.netY, 0, rimY, 0, -f.netZ / netDepth, 1, 0, 0, 0, 0, 1);
    mesh.matrixWorldNeedsUpdate = true;
    shooter(f);
    receiver(f);
    ball.position.set(f.x, f.y, f.z);
    ball.rotation.set(0.136, t * 2.176, t * -5.916);
    const { sin, cos } = Math;
    const a = group.rotation.y;
    sound.x = q.x + cos(a) * f.x + sin(a) * f.z;
    sound.z = q.z - sin(a) * f.x + cos(a) * f.z;
    const hit = bounces.findIndex((m) => f.v >= m && f.v < m + 0.126);
    sound.strike = hit < 0 ? -1 : Math.floor(elapsed / period) * 5 + hit;
  };
  return { sound, tick };
}

export function basketball(s: Scenery) {
  const pool = Array.from({ length: 4 }, () => game(s));
  const games: Scenery["courts"] = [];
  const distance = (a: Point, b: Point) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;
  return {
    sound: pool[0].sound,
    tick(time: number, p: Point, wet: number) {
      games.length = 0;
      for (const court of s.courts) if (distance(court, p) < 126 ** 2) games.push(court);
      if (games.length > 1) games.sort((a, b) => distance(a, p) - distance(b, p));
      pool.forEach((match, i) => match.tick(time, wet, games[i]));
    },
  };
}
