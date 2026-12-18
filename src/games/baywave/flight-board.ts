import * as T from "three";
import { planeViews } from "./plane-spotting";
import type { Grounds } from "./grounds";
import { Fx } from "./kit";
import { cream, iron } from "./scenery";
import { raisedLetters } from "./raised-letters";

const hue = 0x172938;
const white = "#f2f4e9",
  amber = "#ffd369",
  mint = "#66ead7",
  pale = "#a6bdd4";

function screen(c: CanvasRenderingContext2D, time: string, state: string, untilUp: string, untilDown: string) {
  const fill = (x: number, y: number, w: number, h: number, color: string) => {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  };
  const type = (text: string, x: number, y: number, size: number, color: string, max: number, center = false) => {
    c.fillStyle = color;
    c.textAlign = center ? "center" : "left";
    c.font = "bold " + size + "px Arial, sans-serif";
    c.fillText(text, x, y, max);
  };
  const flaps = (word: string, x: number, y: number, n: number, width: number, color: string) => {
    for (let j = 0; j < n; j++) {
      const u = x + j * width;
      fill(u, y, width - 2, 69, "#203146");
      fill(u, y, width - 2, 34, "#263b51");
      type(word[j] ?? "", u + width / 2 - 1, y + 53, 52, color, width - 6, true);
      fill(u, y + 34, width - 2, 2, "#0d1929b4");
    }
  };
  fill(0, 0, 1024, 384, "#0c1a2a");
  fill(0, 0, 1024, 84, "#153653");
  fill(0, 0, 94, 84, amber);
  c.fillStyle = "#142642";
  c.fill(
    new Path2D(
      "M17 37 L40 32 L43 14 L49 9 L53 14 L55 32 L79 43 L79 49 L54 44 L53 61 L61 65 L61 70 L48 68 L35 70 L35 65 L43 61 L42 44 L17 47 Z",
    ),
  );
  type("SEABIRD", 119, 57, 47, white, 237);
  type("SB 36", 379, 56, 39, amber, 134);
  type("HIBIKI BAY", 569, 55, 36, pale, 228);
  type(time, 862, 57, 44, mint, 141);
  fill(0, 84, 1024, 3, "#417992");
  type("LIVE FLIGHT STATUS", 28, 130, 30, pale, 537);
  type("RUNWAY 36", 694, 130, 30, pale, 299);
  flaps(state, 26, 149, 13, 47, white);
  const up = untilUp < untilDown;
  flaps(up ? untilUp : untilDown, 693, 149, 5, 61, up ? amber : mint);
  type(up ? "TO TAKEOFF" : "TO LANDING", 694, 260, 32, up ? amber : mint, 309);
  type(up ? "DEPARTURE" : "ARRIVAL", 28, 260, 32, up ? amber : mint, 359);
  fill(0, 287, 1024, 97, "#0a4a58");
  type("NORTH", 27, 323, 23, "#9ecac8", 263);
  type("CHECK IN", 26, 368, 41, white, 361);
  type("SOUTH", 636, 323, 23, "#9ecac8", 308);
  type("BAG CLAIM", 634, 368, 41, white, 358);
  type("T1", 503, 361, 55, amber, 119, true);
  fill(416, 308, 2, 59, "#3a8990");
  fill(588, 308, 2, 59, "#3a8990");
}

const pair = (n: number) => String(n).padStart(2, "0");
const digital = (time: number) => pair(Math.floor(time / 60)) + ":" + pair(Math.floor(time) % 60);

export function flightBoard(g: Grounds) {
  const paper = document.createElement("canvas");
  paper.width = 1024;
  paper.height = 384;
  const c = paper.getContext("2d")!;
  const map = new T.CanvasTexture(paper);
  map.anisotropy = 4;
  const material = new T.MeshBasicMaterial({ map });
  const scene = new T.Group();
  scene.position.set(g.x, g.base, g.z);
  g.s.view.scene.add(scene);
  const geometry = new T.PlaneGeometry(11.664, 4.374);
  for (const side of [-1, 1]) {
    const z = side * 16.848;
    const a = side === -1 ? 0 : Math.PI;
    const panel = new T.Mesh(geometry, material);
    panel.rotation.y = a;
    panel.position.set(0, 6.523, z - side * 0.491);
    scene.add(panel);
    g.draw((k) =>
      k.local(0, 0, z, a, () => {
        k.box(0, 6.523, 0, 12.256, 4.936, 0.914, hue, Fx.panel);
        for (const d of [-1, 1]) {
          k.post(4.644 * d, 8.706, 0, 0.073, 5.992, iron, Fx.chrome, 6);
          k.box(0, 6.523 + d * 2.319, 0.462, 11.944, 0.057, 0.055, d === side ? 0x51d4cd : 0xffc33a, Fx.lamp);
          k.box(6.067 * d, 6.522, 0, 0.119, 4.852, 1.011, cream);
        }
        k.box(0, 4.047, 0, 11.893, 0.097, 0.72, 0xffebbc, Fx.lamp);
        k.local(0, 6.426, -0.476, Math.PI, () => {
          k.front(0, 0.777, 0.021, 10.777, 1.996, 0xffffff, Fx.directory + 2);
          k.box(0, -0.319, 0.035, 10.994, 0.073, 0.091, cream);
          raisedLetters(k, "MAIN HALL", 0, -1.247, 0.112, 0.798, 0xffd277, 1.161, Fx.lamp);
        });
      }),
    );
  }
  const gatePanel = new T.Mesh(new T.PlaneGeometry(5.09, 1.909), material);
  gatePanel.position.set(834.177, 2.218, -202.937);
  g.s.view.scene.add(gatePanel);
  const displays: T.Object3D[] = [scene, gatePanel];
  const mini = new T.PlaneGeometry(5.106, 1.436);
  const uv = mini.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, 0.25 + 0.75 * uv.getY(i));
  for (const { x, z, side } of planeViews) {
    const root = new T.Group();
    root.position.set(x - 3.937, 2.187, z + side * (side === 1 ? 1.89 : 5.379));
    g.s.view.scene.add(root);
    displays.push(root);
    for (const sign of [-1, 1]) {
      const panel = new T.Mesh(mini, material);
      panel.rotation.y = sign === 1 ? 0 : Math.PI;
      panel.position.z = 0.353 * sign;
      root.add(panel);
    }
  }
  let previous = "";
  return {
    tick(untilUp: number, untilDown: number, status: string, hour: number) {
      let active = false;
      for (const display of displays) {
        display.visible = display.position.distanceToSquared(g.s.view.camera.position) < 117 ** 2;
        active ||= display.visible;
      }
      if (!active) return;
      const up = digital(Math.ceil(untilUp)),
        down = digital(Math.ceil(untilDown)),
        time = digital(Math.floor(hour * 60) % 1440);
      const key = status + time + up + down;
      if (key === previous) return;
      previous = key;
      screen(c, time, status, up, down);
      map.needsUpdate = true;
    },
    dispose() {
      map.dispose();
    },
  };
}
