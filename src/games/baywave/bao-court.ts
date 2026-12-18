import { type Simulation } from "./simulation";
import { baoLane } from "./bao-lane";
import { yumCha } from "./yum-cha";
import { baoPavilion } from "./bao-pavilion";
import { Vapour } from "./steam";
import { baoKitchen } from "./bao-kitchen";
import { Grounds } from "./grounds";
import { squares, atBao } from "./square-sites";
import type { Scenery } from "./scenery";

export function baoCourt(s: Scenery) {
  const { x, z } = squares.bao;
  const g = new Grounds(s, x, z),
    steam = new Vapour();
  const kitchen = baoKitchen(g, steam);
  const dishes = baoPavilion(g);
  const tea = yumCha(g, steam);
  baoLane(g, steam);
  const clouds = steam.finish(s);
  g.finish(902);
  return (t: number, sim: Simulation) => {
    tea(sim.tripTime, sim.trip === "tea" && atBao(sim.p));
    clouds.visible = (s.view.camera.position.x - x) ** 2 + (s.view.camera.position.z - z) ** 2 < 121 ** 2;
    kitchen(t);
    dishes(t);
  };
}
