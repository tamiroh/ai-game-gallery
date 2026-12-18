import { secondWind } from "./second-wind";
import { jazzCourt } from "./jazz-court";
import { crabKit } from "./crab-combo";
import { bassPuffin } from "./bass-puffin";
import { TrioRig } from "./trio-rig";
import { sealSolo } from "./brass-seal";
import { Group } from "three";
import { Grounds } from "./grounds";
import type { Scenery } from "./scenery";
import { tideStage, trioPose } from "./tide-swing";
import { bandstand, stageHeight } from "./blue-shell";

export function tideTrio(s: Scenery) {
  const g = new Grounds(s, 1704, tideStage.z);
  bandstand(g);
  const rig = new TrioRig(s.view);
  const clap = jazzCourt(g, rig);
  g.finish(593);
  const piano = secondWind(s);
  const root = new Group();
  root.name = "The Tide Trio";
  root.position.set(tideStage.x, stageHeight, tideStage.z);
  root.rotation.y = -Math.PI / 2;
  s.view.scene.add(root);
  const horn = sealSolo(rig, root);
  const bass = bassPuffin(rig, root);
  const drums = crabKit(rig, root);
  return (t: number) => {
    clap(t);
    piano(t);
    root.visible = s.view.camera.position.distanceToSquared(root.position) < 182 ** 2;
    if (!root.visible) return;
    const q = trioPose(t);
    horn(q, t);
    bass(q, t);
    drums(q, t);
  };
}
