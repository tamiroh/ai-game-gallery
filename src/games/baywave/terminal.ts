import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { shaft, floorSlab } from "./skyscrapers";
import { rooftop } from "./roofs";
import { car } from "./vehicles";
import { TAU, auroraHall } from "./map";
import { clockFace, timepiece } from "./carillon";
import { arch, fanlight } from "./arcades";
import { badge } from "./signs";
import { Grounds } from "./grounds";
import { stationRow } from "./station-row";
import { railDiagram } from "./rail-diagram";
import { compassHall } from "./compass-hall";
import { stationAirship } from "./airship";
import { glazing } from "./glasshouse";
import { cream, type Scenery } from "./scenery";
import { eastTerminal, expressTrack, platforms, type Service } from "./transit";
import type { Simulation } from "./simulation";

const north = 0x186889,
  coal = 0x183653,
  bronze = 0x8f5429,
  gold = 0xedb451,
  light = 0xffd086;
const wall = 0xede0c2,
  stone = 0xc99975,
  peach = 0xd68e6c,
  roof = 0x29737b,
  steel = 0x436170;
const track = expressTrack(eastTerminal.d);
export const depot = { x: eastTerminal.x, z: track.z };
const dialHeight = 40.786;
const hallHeight = 28.176;

function canopy(g: Grounds) {
  const panes = new Kit(),
    m = 16,
    n = 22;
  const curve = (i: number, j: number): V => {
    const a = (TAU * 0.5 * j) / n;
    return [-76.1 + (i * 120.12) / m, hallHeight + 22.044 * Math.sin(a), 36.726 * Math.cos(a)];
  };
  g.draw((k) => {
    for (let i = 0; i <= m; i++) {
      for (let j = 0; j < n; j++) {
        const a = curve(i, j),
          b = curve(i, j + 1);
        const p: V = [a[0], a[1] - 1.28, a[2] * 0.931],
          q: V = [b[0], b[1] - 1.28, b[2] * 0.931];
        if (i !== m) {
          const c = curve(i + 1, j),
            d = curve(i + 1, j + 1);
          panes.quad(a, c, d, b, whiteGlass, Fx.glass, 4, 2);
          k.rod(a, c, 0.074, roof, Fx.panel, 6, 0.074, false);
        }
        const r = i % 2 ? 0.111 : 0.267;
        k.rod(a, b, r, north, Fx.panel, 6, r, false);
        if (i % 2 === 0) {
          k.rod(p, q, 0.161, coal, Fx.panel, 5, 0.161, false);
          k.rod(a, p, 0.118, steel, Fx.panel, 5);
          k.rod(b, p, 0.076, bronze, Fx.chrome, 5);
          if (j % 4 === 1) k.oval(...p, 0.587, 0.613, 0.587, light, Fx.lamp, 7, 5);
        }
      }
      if (i !== m) k.rod(curve(i, n), curve(i + 1, n), 0.086, roof, Fx.panel, 5, 0.086, false);
    }
    for (let j = 0; j < n; j++) {
      const a = curve(m, j),
        b = curve(m, j + 1);
      const low = (v: V): V => [v[0], hallHeight, v[2]];
      panes.quad(low(a), a, b, low(b), whiteGlass, Fx.glass, 2, 7);
      k.rod(low(a), a, 0.159, roof, Fx.panel, 6);
      if (j % 2 === 0) k.rod([44, hallHeight, 0], a, 0.112, coal, Fx.panel, 5);
    }
    for (const d of [-1, 1]) {
      k.box(-16.1, hallHeight - 1.114, d * 36.821, 122.517, 2.287, 2.903, coal, Fx.panel);
      k.box(-16.1, hallHeight + 0.039, d * 36.821, 123.413, 0.721, 3.261, stone, Fx.stone);
      for (let i = 0; i < 9; i++) {
        const x = -76 + i * 15;
        const z = d * 36.18;
        if (d === 1 && Math.abs(x) < 11) continue;
        k.box(x, 13.521, z, 1.447, 27.181, 1.556, coal, Fx.panel);
        k.rod([x, 18.362, z], [x, 27.513, z * 0.758], 0.457, steel, Fx.chrome, 8);
        k.box(x, 1.723, z, 2.411, 3.467, 2.52, stone, Fx.stone);
        k.box(x, 3.581, z, 2.457, 0.407, 2.476, gold, Fx.chrome);
      }
    }
    k.box(-16.074, 50.261, 0, 121.51, 1.127, 3.351, north, Fx.panel);
    k.box(-16.074, 50.81, 0, 121.829, 0.244, 3.61, light, Fx.lamp);
    k.box(-16.046, 27.261, 0, 122.813, 1.79, 6.331, coal, Fx.panel);
    for (let i = 0; i < 14; i++) {
      const x = -71.846 + 8.533 * i;
      k.box(x, 25.931, 0, 5.124, 0.391, 5.107, cream, Fx.lamp);
      k.rod([x, 26.176, 0], [x, 49.862, 0], 0.16, steel, Fx.chrome, 8);
    }
  });
  glazing(g, panes);
  g.s.flush(1188);
}

const whiteGlass = 0xc7e7ff;
function headhouse(g: Grounds) {
  g.draw((k) => {
    const z = 36.869;
    k.local(0, 0, z, 0, () => {
      arch(k, 9.661, 8.714, 9.47, 1.796, wall, north, Fx.panel, 24);
      k.box(0, 25.079, 0, 24.222, 9.612, 9.577, wall, Fx.stone);
      k.box(0, 20.358, 0, 24.714, 0.441, 10.318, stone, Fx.stone);
      k.box(0, 27.891, 0, 25.118, 0.483, 10.18, stone, Fx.stone);
      k.box(0, 29.727, 0, 27.3, 1.146, 10.479, north, Fx.panel);
      k.box(0, 23.869, 4.963, 20.719, 5.768, 0.507, gold, Fx.chrome);
      badge(k, 0, 23.864, 5.308, 20.173, 5.388, "east");
      for (const s of [-1, 1]) {
        k.box(s * 11.771, 12.893, 0, 0.991, 25.863, 9.61, stone, Fx.stone);
        k.post(s * 10.884, 0, 5.431, 1.062, 19.99, cream, Fx.stone, 12, 0.846);
        for (const y of [1.47, 2.13, 17.87, 18.66, 19.11])
          k.post(s * 10.884, y, 5.431, 1.166, 0.219, bronze, Fx.chrome, 12);
        k.box(s * 11.096, 2.134, 5.091, 2.63, 4.338, 2.73, peach, Fx.stone);
        k.oval(s * 10.718, 7.497, 6.481, 1.472, 2.179, 1.472, light, Fx.lamp, 10, 6);
        k.post(s * 10.718, 6.171, 6.481, 0.759, 0.669, bronze, Fx.chrome, 8);
      }
      k.box(0, 38.999, 0, 15.583, 18.47, 15.583, wall, Fx.stone);
      k.box(0, 30, 0, 16.712, 2.115, 16.712, north, Fx.panel);
      for (let i = 0; i < 4; i++)
        k.local(0, 0, 0, (i * TAU) / 4, () => {
          k.local(0, dialHeight, 7.961, 0, () => clockFace(k, 5.163));
          for (const d of [-1, 1]) {
            k.box(d * 7.361, 39.53, 7.361, 1.433, 18.237, 1.453, stone, Fx.stone);
            k.box(d * 6.479, 39.338, 7.894, 0.228, 13.743, 0.514, bronze, Fx.chrome);
          }
          for (let j = 0; j < 5; j++) k.box((j - 2) * 2.061, 33.342, 7.887, 1.084, 2.277, 0.167, north, Fx.glass);
        });
      k.box(0, 48.273, 0, 17.176, 1.583, 17.176, stone, Fx.stone);
      k.box(0, 49.017, 0, 18.053, 0.447, 18.053, gold, Fx.chrome);
      k.post(0, 49.231, 0, 8.864, 1.772, north, Fx.panel, 24);
      k.oval(0, 51.424, 0, 17.842, 16.287, 17.842, roof, Fx.roof, 32, 15, 0, 0, 0, 0.837);
      k.post(0, 57.17, 0, 5.111, 2.123, gold, Fx.chrome, 16, 2.187);
      k.post(0, 59.143, 0, 2.143, 3.142, light, Fx.lamp, 12);
      k.post(0, 62.17, 0, 3.169, 1.796, north, Fx.panel, 16, 0.531);
      k.post(0, 63.802, 0, 0.334, 5.16, bronze, Fx.chrome, 10, 0.086);
      k.oval(0, 68.918, 0, 0.943, 1.072, 0.949, gold, Fx.chrome, 10, 6);
    });
  });
  for (const d of [-1, 1]) g.structure(11.121 * d, 36.869, 2.94, 11.782, 29);
  g.s.flush(1176);
}

function flank(g: Grounds, x: number, z: number, n: number, angle: number, open = false) {
  const w = n * 15.76;
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      k.box(0, 19.971, 0, w, 15.143, 8.61, peach, Fx.brick);
      k.box(0, 12.437, 0, w + 0.613, 0.678, 9.337, stone, Fx.stone);
      k.box(0, 27.468, 0, w + 0.644, 0.671, 9.551, wall, Fx.stone);
      k.box(0, 28.13, 0, w + 1.239, 0.764, 10.331, roof, Fx.panel);
      for (let i = 0; i < n; i++) {
        const a = (i + 0.5 - n * 0.5) * 15.76;
        k.local(a, 0, 0, 0, () => {
          if (open) arch(k, 5.891, 5.441, 8.178, 1.047, wall, peach);
          else k.box(0, 6.33, 0, 15.763, 12.663, 8.561, peach, Fx.brick);
          for (const side of [-1, 1]) {
            k.box(side * 7.4, 13.419, 0, 1.046, 26.841, 8.762, wall, Fx.stone);
            k.box(side * 7.397, 2.471, 0, 1.674, 4.931, 9.362, stone, Fx.stone);
            k.box(side * 7.394, 11.55, 0, 1.847, 1.007, 9.39, stone, Fx.stone);
            k.box(side * 7.397, 22.44, 0, 1.462, 0.619, 9.4, wall, Fx.stone);
            k.local(0, 0, 4.321 * side, side < 0 ? Math.PI : 0, () => {
              for (const d of [-1, 1])
                fanlight(k, d * 3.13, 14.316, 0, 4.977, 10.827, north, wall, 0x377c94, side === -1 || i % 3 === 0);
              if (!open) {
                k.front(0, 7.322, 0, 12.857, 6.444, 0x2d6386, Fx.window + 18, 4, 1);
                k.box(0, 7.242, 0.262, 0.318, 6.48, 0.431, wall, Fx.stone);
              }
            });
          }
        });
      }
    }),
  );
  const side = Math.abs(Math.sin(angle)) > 0.5;
  const solid = (p: number, w: number) =>
    g.structure(x + Math.cos(angle) * p, z - Math.sin(angle) * p, side ? 9.16 : w, side ? w : 9.16, 27.466);
  if (!open) solid(0, w);
  else for (let i = 0; i <= n; i++) solid((i - n * 0.5) * 15.76, 3.812);
  g.s.flush(886);
}

function interior(g: Grounds) {
  g.draw((k) => {
    k.flat(-16, 0.014, 0, 116.877, 79.962, 0xe8ccb0, Fx.tile);
    for (const d of [-1, 1]) {
      for (let i = 0; i < 5; i++) k.flat((7.78 + i * 0.53) * d, 0.027, 9.1, 0.171, 65.644, north, Fx.tile);
      for (let j = 0; j < 16; j++) k.flat(-72.1 + 7.4 * j, 0.02, d * 17, 3.59, 1.834, stone, Fx.stone);
    }
    k.box(1, 19.424, 0, 77.972, 1.766, 9.067, steel, Fx.panel);
    k.box(1, 18.681, 0, 78.148, 0.578, 11.228, gold, Fx.chrome);
    k.box(1, 21.006, 10.33, 78.144, 1.589, 9.841, 0xc2b49a, Fx.stone);
    k.box(1, 21.856, 10.913, 78.246, 0.116, 9.639, 0xbf996b, Fx.tile);
    k.box(1, 22.28, 15.713, 78.193, 1.237, 0.312, ironPanel, Fx.panel);
    for (const d of [-1, 1]) {
      const x = d * 17.427;
      k.box(x, 11.05, 10.719, 3.844, 22.1, 6.164, stone, Fx.stone);
      k.box(x, 6.978, 12.771, 4.11, 0.961, 3.384, roof, Fx.panel);
      k.box(x, 3.411, 13.817, 3, 6.822, 0.214, blueSteel, Fx.glass);
      k.box(x, 9.442, 13.772, 0.34, 18.886, 0.421, north, Fx.panel);
      for (let j = 0; j < 4; j++) {
        k.box(x, 3.911 + j * 3.741, 13.817, 3.851, 0.318, 0.397, light, Fx.lamp);
      }
      for (let j = 0; j < 5; j++) {
        const a = -32.415 + j * 16.948;
        if (Math.abs(a) < 10 && d === 1) continue;
        k.post(a, 0, 4.041 * d, 1.181, 20.418, cream, Fx.stone, 12, 0.819);
        k.post(a, 17.404, 4.041 * d, 0.838, 2.711, north, Fx.panel, 12, 2.481);
        k.post(a, 0, 4.041 * d, 1.418, 3.267, stone, Fx.stone, 12);
        k.post(a, 3.241, 4.041 * d, 1.419, 0.357, gold, Fx.chrome, 12);
        g.solid(a, 4.041 * d, 2.706, 2.707, 21.043);
      }
      k.box(1, 19.187, d * 4.29, 78.21, 0.73, 0.18, nightBlue, Fx.panel);
      const toe = x + d * 9.317;
      k.box(toe, 1.764, 17.443, 9.61, 3.517, 9.674, north, Fx.panel);
      k.box(toe, 3.291, 17.445, 10.36, 0.272, 9.78, wall, Fx.stone);
      k.box(toe, 11.361, 17.442, 8.967, 15.779, 7.664, steel, Fx.glass);
      for (let j = 0; j < 4; j++) {
        const p = j % 2 ? 4.413 : -4.413,
          q = j < 2 ? 3.732 : -3.732;
        k.post(toe + p, 0, 17.443 + q, 0.221, 22.113, bronze, Fx.chrome);
      }
      k.box(toe, 20.54, 17.551, 10.631, 2.485, 10.321, navyRail);
      k.box(toe, 22.112, 17.467, 10.919, 0.633, 10.163, cream, Fx.stone);
      k.box(toe, 24.744, 17.491, 8.918, 4.716, 7.643, blueSteel, Fx.glass);
      k.box(toe, 27.004, 17.312, 10.654, 0.582, 9.731, roof, Fx.roof);
      k.box(toe, 5.964, 21.473, 8.114, 4.287, 0.419, navyRail);
      badge(k, toe, 5.964, 21.733, 7.949, 4.017, "tickets");
      k.box(toe, 1.642, 22.392, 3.872, 3.279, 0.269, 0x8491aa, Fx.chrome);
      k.box(toe, 1.651, 22.539, 0.062, 3.361, 0.119, coal);
      g.structure(toe, 17.5, 9.92, 10.31, 26);
      g.structure(x, 10.7, 4.069, 6.322, 22);
      for (let j = 0; j < 4; j++) {
        const u = d * (4.429 + 3.041 * j);
        k.oval(u, 0.637, 16.87, 0.617, 1.274, 2.361, steel, Fx.chrome, 10, 7, 0, 0, 0, 0.352);
        k.box(u, 1.282, 17.659, 0.591, 0.16, 0.531, coal, Fx.panel, 0.19);
        k.box(u, 1.383, 17.678, 0.311, 0.061, 0.311, 0x3feca7, Fx.neon, 0.19);
        g.solid(u, 16.887, 0.627, 2.199, 1.321);
      }
    }
    k.box(0, 15.087, 11.741, 19.382, 2.964, 0.643, gold, Fx.chrome);
    badge(k, 0, 15.07, 12.139, 18.991, 2.781, "express");
    k.local(0, 15.07, 11.354, Math.PI, () => badge(k, 0, 0, 0, 18.991, 2.781, "express"));
    k.box(0, 10.316, 11.774, 19.382, 6.317, 0.716, coal, Fx.panel);
    for (const d of [-1, 1]) k.post(8.83 * d, 12.947, 11.621, 0.146, 7.41, bronze, Fx.chrome);
  });
  for (const d of [-1, 1]) {
    g.seat(24 * d, 26.716, Math.PI);
    g.guest(19.421 * d, 27.11, d * 2.564);
    g.guest(6.461 * d, 19.27, d * 2.844);
    g.guest(8.54 * d, 24.516, d * 2.746);
    g.guest(14.87 * d, 20.23, Math.PI);
    g.lamp(6.77 * d, 26.461, 19.117, 0xffca67, 0.528);
    g.lamp(11.54 * d, 8.887, 14.617, 0xffefc6, 0.622);
  }
  g.s.flush(697);
}
const ironPanel = 0x274359,
  navyRail = 0x174663,
  nightBlue = 0x16263f,
  blueSteel = 0x598aaa;

function departures(g: Grounds) {
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 302;
  const ctx = canvas.getContext("2d")!,
    display = new T.CanvasTexture(canvas);
  display.anisotropy = 4;
  const panel = new T.Mesh(new T.PlaneGeometry(18.831, 5.916), new T.MeshBasicMaterial({ map: display }));
  panel.position.set(g.x, 10.316, g.z + 12.222);
  panel.material.addEventListener("dispose", () => display.dispose());
  const back = panel.clone();
  back.position.z = g.z + 11.334;
  back.rotation.y = Math.PI;
  g.s.view.scene.add(panel, back);
  const id = platforms.indexOf(eastTerminal);
  const label = (str: string, x: number, y: number, size: number, w: number, c: string) => {
    ctx.font = "900 " + size + "px Arial, sans-serif";
    ctx.fillStyle = c;
    ctx.fillText(str, x, y, w);
  };
  let last = -1;
  return (service: Service) => {
    const p = g.s.view.camera.position;
    back.visible = panel.visible = Math.abs(p.x - g.x) < 125 && Math.abs(p.z - g.z) < 137;
    if (!panel.visible) return;
    const eta = Math.ceil(service.until(id));
    if (eta === last) return;
    last = eta;
    const blue = "#6becff",
      white = "#fff4cf",
      mint = "#66ffa8",
      yellow = "#ffc539";
    ctx.fillStyle = "#0e182b";
    ctx.fillRect(0, 0, 960, 302);
    label("PLATFORM", 26, 51, 32, 183, blue);
    label("DESTINATION", 236, 51, 32, 336, blue);
    label("TRAIN DUE", 725, 51, 32, 189, blue);
    ctx.fillStyle = "#1c3648";
    ctx.fillRect(21, 68, 918, 103);
    label("01", 67, 151, 86, 117, white);
    label("Skyport Shore", 235, 141, 67, 446, white);
    const remaining = Math.floor(eta / 60) + ":" + String(eta % 60).padStart(2, "0");
    label(eta ? remaining : "NOW", 719, 148, 74, 206, eta ? yellow : mint);
    label("VIA", 61, 237, 38, 105, blue);
    label("Canal St.   •   Crown   •   Sailfront", 224, 236, 42, 694, mint);
    ctx.fillStyle = "#1621316b";
    for (let i = 0; i < 71; i++) ctx.fillRect(0, 4.112 * i, 960, 0.91);
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 2 ? "#fdbe46" : "#d85835";
      ctx.fillRect(24 + i * 77, 268, 54, 14);
    }
    display.needsUpdate = true;
  };
}

export function grandCentral(s: Scenery) {
  const g = new Grounds(s, depot.x, depot.z);
  g.draw((k) => k.flat(-56, -0.007, 1, 204, 231, 0xa49b8c, Fx.tile));
  canopy(g);
  headhouse(g);
  flank(g, -16, -36.838, 8, Math.PI);
  flank(g, 42.081, 0, 4, Math.PI / 2);
  flank(g, 27.447, 36.941, 2, 0);
  flank(g, -43.24, 36.941, 4, 0, true);
  interior(g);
  hotel(g);
  arcade(g);
  forecourt(g);
  g.finish(1174);
  const west = new Grounds(s, auroraHall.x, auroraHall.z);
  const airship = stationAirship(west);
  compassHall(west);
  stationRow(west);
  const trains = railDiagram(west);
  west.finish(387);
  const schedule = departures(g);
  const hands = timepiece(s, dialHeight, 5.163, 7.961, { x: depot.x, z: depot.z + 36.869 });
  return (sim: Simulation, t: number) => {
    airship(sim.clockHour, t);
    trains(sim.transit.lines);
    schedule(sim.transit.lines[1]);
    hands(sim.clockHour);
  };
}

function hotel(g: Grounds) {
  const x = -15,
    z = -86;
  const base = { w: 93.166, d: 30.13, radius: 6 };
  const tower = { w: 82.112, d: 25.891, radius: 9.52 };
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      floorSlab(k, { ...base, y: 5.321 }, 5.32, coal, 5, Fx.panel);
      shaft(k, { ...base, y: 5.391 }, { ...base, y: 18.498 }, 5, 3, Fx.window + 22, steel, north, 6.116);
      for (let i = 1; i <= 3; i++) floorSlab(k, { ...base, y: 5.398 + i * 4.368 }, 0.41, gold, 5, Fx.chrome, 0.41);
      shaft(
        k,
        { ...tower, y: 18.437 },
        { ...tower, y: 74.532 },
        7,
        15,
        Fx.window + 18,
        0x3e92a7,
        north,
        6.331,
        false,
        0x86eefa,
      );
      for (let i = 0; i <= 15; i++) {
        floorSlab(
          k,
          { ...tower, y: 18.437 + ((74.532 - 18.437) * i) / 15 },
          i % 5 === 0 ? 0.836 : 0.24,
          i % 5 === 0 ? blueSteel : wall,
          7,
          Fx.panel,
          0.354,
        );
        if (i % 5 === 0)
          floorSlab(k, { ...tower, y: 18.544 + ((74.532 - 18.437) * i) / 15 }, 0.096, cream, 7, Fx.lamp, 0.415);
      }
      floorSlab(k, { ...tower, y: 75.316 }, 0.932, north, 7, Fx.panel, 1.041);
      k.box(0, 77.931, 0, 41.71, 5.21, 14.432, 0x2d7891, Fx.panel);
      for (const sign of [-1, 1]) {
        k.local(0, 78.573, 7.248 * sign, sign > 0 ? 0 : Math.PI, () => badge(k, 0, 0, 0, 19.111, 4.418, 5));
        k.post(sign * 12.66, 80.53, 0, 0.189, 13, gold, Fx.chrome);
        k.oval(sign * 12.66, 93.385, 0, 0.571, 0.742, 0.571, 0xff4739, Fx.neon, 6, 4);
      }
    }),
  );
  g.detail(x, z, 186, (k) => {
    shaft(k, { ...tower, y: 18.437 }, { ...tower, y: 74.532 }, 7, 15, Fx.window + 18, 0x3e92a7, north, 6.331, true);
    rooftop(k, 40, 14, 80.55, 19, 4379);
  });
  for (let i = 0; i < 7; i++) {
    const p = x + (i - 3) * 11.515;
    g.shop(p, z + 15.073, 11.389, [2, 6, 10, 5, 13, 4, 8][i], 0, coal);
    g.shop(p, z - 15.073, 11.476, [18, 19, 15, 22, 12, 17, 21][i], Math.PI, north);
    g.tree(p, z + 21.45, 6 + (i % 3), 3);
    g.post(p + 3, z - 18.441, north, light);
    g.guest(p + 0.832, z + 18.713, i * 1.53);
  }
  g.structure(x, z, 92.11, 29.79, 75.377);
  g.s.flush(1091);
}

function arcade(g: Grounds) {
  const x = -120.243,
    z = 11.583;
  g.structure(x, z, 52.481, 73.441, 37.4);
  g.draw((k) =>
    k.local(x, 0, z, 0, () => {
      k.box(0, 6.091, 0, 52.438, 12.182, 73.42, peach, Fx.brick);
      k.box(0, 20.676, 0, 50.594, 17.117, 71.812, north, Fx.panel);
      for (let i = 0; i < 4; i++) {
        const n = i % 2 ? 71.824 : 50.613;
        k.local(0, 0, 0, (i * TAU) / 4, () => {
          const d = i % 2 ? 25.33 : 35.94;
          k.front(0, 20.612, d, n, 16.372, stone, Fx.window + 11, Math.round(n / 5.04), 5);
          k.front(0, 8.394, d + 1.01, n - 0.182, 5.75, steel, Fx.window + 21, Math.round(n / 5.31), 1);
          for (const y of [5.44, 12.122, 15.651, 19.02, 22.419, 25.699, 29.131]) {
            k.box(0, y, d + 0.531, n + 2.13, 0.381, 1.817, cream, Fx.stone);
          }
          for (let j = 0; j < 9; j++)
            k.box(n * 0.11 * (j - 4), 21.027, d + 0.286, 0.626, 17.532, 1.24, peach, Fx.brick);
        });
      }
      k.box(0, 30.731, 0, 50.877, 3.184, 72.288, stone, Fx.stone);
      k.box(0, 32.682, 0, 52.23, 0.751, 73.431, roof, Fx.panel);
      k.box(0, 35.371, 0, 38.863, 5.072, 57.336, coal, Fx.panel);
      badge(k, 0, 35.411, 28.691, 21, 4.372, "parade");
      rooftop(k, 38, 57, 37.841, 10, 872);
    }),
  );
  for (let i = 0; i < 5; i++) {
    const a = x + (i - 2) * 10.494;
    g.shop(a, z + 36.739, 10.317, [4, 16, 22, 11, 1][i], 0, coal);
    g.shop(a, z - 36.739, 10.317, [8, 17, 13, 15, 19][i], Math.PI, north);
  }
  for (const d of [-1, 1])
    for (let j = 0; j < 6; j++) {
      const b = z + (j - 2.5) * 12.232;
      const a = x + d * 26.232;
      g.shop(a, b, 12.138, [7, 20, 2, 3, 9, 6][d > 0 ? j : 5 - j], (d * Math.PI) / 2, d > 0 ? coal : roof);
      g.post(a + d * 4.62, b + 4.63, navyRail, cream);
      g.guest(a + d * 3.611, b - 1.37, d === 1 ? -1 : 1.37);
    }
  g.s.flush(911);
}

function forecourt(g: Grounds) {
  g.draw((k) => {
    for (const d of [-1, 1]) {
      k.flat(7.96 * d, 0.028, 79, 0.837, 78.564, bronze, Fx.tile);
      k.flat(d * 8.827, 0.029, 79, 0.874, 78.564, gold, Fx.dots);
      for (let i = 0; i < 16; i++) k.flat(d * 6.217, 0.031, 45 + i * 4.581, 2.495, 0.934, wall, Fx.stone);
    }
    for (let j = 0; j < 6; j++) {
      const z = 52.86 + 9.618 * j;
      k.flat(-76, 0.012, z, 138.61, 0.342, north, Fx.tile);
    }
    k.flat(-56.33, 0.036, 103.41, 199, 11.21, 0x5f5b61, Fx.road);
    for (let i = 0; i < 30; i++) k.flat(-151 + i * 6.193, 0.041, 103.41, 3.33, 0.173, whiteGlass, Fx.marking);
    for (let i = 0; i < 11; i++) k.flat(5.481 - i * 1.085, 0.043, 103.41, 0.581, 10.631, cream, Fx.marking);
    for (const d of [-1, 1]) {
      k.box(-32.87 * d, 5.213, 93.86, 31.338, 0.407, 6.647, north, Fx.panel);
      k.box(-32.87 * d, 4.943, 96.86, 31.321, 0.147, 0.517, light, Fx.lamp);
      for (let j = 0; j < 4; j++) {
        const a = -32.871 * d + 7.19 * (j - 1.5);
        k.post(a, 0, 92.777, 0.173, 5.261, steel, Fx.chrome);
        k.post(a, 0, 92.777, 0.306, 0.691, bronze, Fx.chrome);
        k.rod([a, 3.417, 92.754], [a, 5.173, 96.277], 0.136, north, Fx.panel);
        g.solid(a, 92.777, 0.578, 0.578, 5.716);
      }
    }
  });
  for (const sign of [-1, 1]) {
    const count = sign === 1 ? 3 : 7;
    for (let i = 0; i < count; i++) {
      const x = (17.833 + i * 10.311) * sign;
      const c = [0xffbb28, 0xf08634, 0xffbd25, 0x1e4854][i % 4];
      g.detail(x, 99.837, 163, (k) => car(k, c, false, true, true, 3), -Math.PI / 2);
      g.solid(x, 99.837, 4.37, 1.967, 1.99);
      g.guest(x + 0.612, 97.173, i * 2.41);
      if (i < 4) {
        g.seat(x, 92.337);
        g.lamp(x, 95.163, 14.66, 0xf8cf91, 0.62);
      }
      if (x < -53) g.guest(x + 1.437, 111.832, -0.42);
      for (const z of [56.327, 84.611, 112.677]) g.tree(x, z, 6.337 + 1.048 * (i % 3), i % 2 === 0 ? 4 : 0);
    }
    g.board(13.12 * sign, 113.81, "east", 0, 8.311, north, 2.681);
    g.planter(23.6 * sign, 70.343, 16.282, 4.216, stone, true);
    g.post(11.543 * sign, 51.411, navyRail, light, 6.42);
    g.post(11.543 * sign, 68.632, navyRail, light, 6.42);
    g.post(11.543 * sign, 88.951, navyRail, light, 6.42);
    g.guest(6.422 * sign, 58.248, 1.411 * sign);
    g.guest(7.933 * sign, 58.517, 1.411 * sign + Math.PI);
    g.guest(15.26 * sign, 74.372, -1.451 * sign);
  }
  for (let i = 0; i < 6; i++) {
    const x = -144.81 + i * 11.647;
    g.tree(x, 66.142, 8.15 + (i % 2), 5);
    g.tree(x, 85.641, 9.73 + (i % 2), 0);
    if (i % 2 === 0) g.seat(x, 88.001);
    g.post(x - 2.1, 51.271, navyRail);
  }
  g.planter(-115.612, 77.133, 57.392, 6.172, stone, true);
  g.board(-111.131, 57.671, "parade", 0, 11.187, coal, 3.198);
  g.draw((k) => {
    k.flat(-120.624, 0.019, -76, 62, 53, 0x74a456, Fx.grass);
    k.flat(-115, 0.036, -72, 93.611, 7.742, stone, Fx.tile);
    k.flat(-146, 0.034, -76, 5.651, 72.163, stone, Fx.tile);
  });
  for (let i = 0; i < 7; i++) {
    const x = -139 + i * 10.357;
    for (const z of [-94.346, -58]) {
      if (i > 1 && i < 6 && z < -72) continue;
      g.tree(x, z, 6.218 + (i % 2), 4);
      g.guest(x + 3.04, z > -72 ? -69.557 : -75.134, 1.53 * i);
    }
    g.seat(x, -67.15, Math.PI);
    g.post(x + 2.113, -76.742, north);
  }
  g.planter(-118.773, -84, 34.14, 7.11, bronze, true);
}
