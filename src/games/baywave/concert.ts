import { ensemble } from "./musicians";
import * as T from "three";
import { stageCenter } from "./visits";
import type { Scenery } from "./scenery";
import { ConcertKit, concertMaterial } from "./concert-light";
import { hall } from "./auditorium";

export function recital(s: Scenery) {
  let root: T.Group | undefined;
  let play: ReturnType<typeof ensemble>;
  return (active: boolean, time: number) => {
    s.view.concert = active;
    if (!active) {
      if (root) root.visible = false;
      return;
    }
    if (!root) {
      root = new T.Group();
      const parts = new ConcertKit(concertMaterial(s.view.light));
      root.position.set(stageCenter.x, stageCenter.y, stageCenter.z);
      hall(root, parts);
      play = ensemble(root, parts);
      s.view.scene.add(root);
    }
    root.visible = true;
    play(time);
  };
}
