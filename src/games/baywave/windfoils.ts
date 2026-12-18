import * as T from "three";
import { Kit } from "./kit";
import type { Scenery } from "./scenery";
import { foil, windward, type Foil } from "./wind-line";
import { foilWake } from "./foil-wake";
import { surfer } from "./foil-rider";
import { glassSkin } from "./glasshouse";
import { clearSail, foilBoard, foilSail, rigs, stepZ } from "./foil-kit";
import { swell, waterLevel } from "./water";
import { smooth } from "./map";

export function trimSail(m: T.Object3D, q: Foil) {
  const { tack, flight, flutter, side } = q;
  const wind = tack * (0.183 + 0.024 * flutter + 0.064 * flight - 0.061 * side);
  const swing = Math.PI * (tack - 1) - wind;
  m.rotation.set(0.117 + 0.038 * flutter - 0.084 * flight, swing, -0.017 * tack - 0.047 * q.rotation, "ZXY");
}
function rider(s: Scenery, parent: T.Group, id: number, film: T.Mesh) {
  const gear = rigs[id];
  const k = new Kit();
  const board = new T.Group();
  parent.add(board);
  foilBoard(k, gear);
  s.view.mesh(k, board);
  foilSail(k, gear);
  const sail = s.view.mesh(k, board);
  sail.add(film.clone());
  sail.position.set(0, 0.184, stepZ);
  const body = new T.Group();
  board.add(body);
  const balance = surfer(s, body, gear, id);
  const trail = foilWake(s, parent, id);
  return (t: number) => {
    const q = foil(t, id);
    const eye = s.view.camera.position;
    const d = Math.hypot(q.x - eye.x, q.z - eye.z, eye.y);
    board.visible = d < (s.view.low ? 211 : 314);
    trail(t, q, d);
    if (!board.visible) return;
    const wave = swell(q.x, q.z, t) * (1 - 0.839 * smooth(0, 1.74, q.height)) * smooth(81, 31, d);
    board.position.set(q.x, waterLevel + q.lifted + q.height + wave, q.z);
    board.rotation.set(q.pitch, -q.yaw, q.roll, "YXZ");
    trimSail(sail, q);
    body.visible = d < (s.view.low ? 91 : 146);
    if (body.visible) balance(q, sail);
  };
}
export function windfoils(s: Scenery) {
  const fleet = new T.Group();
  s.view.scene.add(fleet);
  const window = new Kit();
  clearSail(window);
  const film = glassSkin(s, window);
  const racers = rigs.map((_, id) => rider(s, fleet, id, film));
  return (t: number) => {
    const eye = s.view.camera.position;
    fleet.visible = Math.abs(windward.x - eye.x) < 351 && Math.abs(windward.z - eye.z) < 421;
    if (fleet.visible) for (const run of racers) run(t);
  };
}
