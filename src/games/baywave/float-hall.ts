import { paradeSquare } from "./parade-square";
import { pinwheelLane } from "./pinwheel-lane";
import { foxGate } from "./fox-gate";
import { luckyClock } from "./lucky-clock";
import { Fx, type Kit } from "./kit";
import { portHalls } from "./map";
import { cream, iron, lantern, type Scenery } from "./scenery";
import { Grounds } from "./grounds";
import { paperShop, drumLoft } from "./paper-lights";
import { phoenix } from "./phoenix";
import { seaBream } from "./bream-lantern";
import { raisedLetters } from "./raised-letters";

const { PI, sin, cos } = Math;
const black = 0x241d32,
  gold = 0xf1a432,
  red = 0xb72124,
  teal = 0x126263,
  cedar = 0x993e1b;
function cart(k: Kit, c: number, ink: number, title: string, detail: boolean) {
  for (const d of [-1, 1]) {
    if (detail) {
      for (const n of [-1, 1]) {
        k.local(3.487 * n, 0.651, d * 1.731, d > 0 ? 0 : PI, () => {
          k.ring(0, 0, 0, 0.548, 0.091, black, Fx.lacquer, 18);
          k.ring(0, 0, 0.085, 0.536, 0.041, gold, Fx.chrome, 18);
          for (let i = 0; i < 8; i++)
            k.rod([0, 0, 0], [0.511 * sin((i * PI) / 4), 0.511 * cos((i * PI) / 4), 0], 0.044, cedar, Fx.woodgrain, 6);
          k.rod([0, 0, -0.239], [0, 0, 0.163], 0.16, gold, Fx.chrome, 9);
        });
      }
      for (let j = -5; j <= 5; j++) {
        const x = j * 0.881;
        k.box(x, 1.116, d * 2.154, 0.797, 0.783, 0.089, j % 2 === 0 ? c : ink, Fx.ricePaper);
        k.rod([x, 1.116, d * 2.181], [x, 1.116, d * 2.246], 0.207, j % 2 === 0 ? gold : cream, Fx.ricePaper, 12);
        k.rod([x, 1.116, d * 2.221], [x, 1.116, d * 2.261], 0.104, c, Fx.paint, 9);
      }
      k.local(5.047 * d, 1.194, 0, (d * PI) / 2, () => {
        k.box(0, 0, 0, 3.742, 0.749, 0.112, black, Fx.panel);
        raisedLetters(k, title, 0, 0, 0.086, 0.308, cream, 0.912, Fx.lamp);
      });
    } else {
      k.rod([3.487 * d, 0.643, -1.833], [3.487 * d, 0.643, 1.833], 0.184, iron, Fx.chrome, 9);
      k.box(0, 1.036, 1.446 * d, 13.618, 0.262, 0.297, cedar, Fx.woodgrain);
      for (const n of [-1, 1]) {
        const x = 4.833 * n,
          z = d * 2.019;
        k.post(x, 0.577, z, 0.171, 2.383, red, Fx.lacquer, 8);
        k.post(x, 2.746, z, 0.212, 0.233, gold, Fx.chrome, 10);
        lantern(k, x, 3.391, z, c, 0.433);
        k.post(x, 3.834, z, 0.16, 0.129, gold, Fx.chrome, 9);
      }
    }
  }
  if (!detail) {
    k.box(0, 1.101, 0, 10.113, 0.819, 4.264, c, Fx.panel);
    k.box(0, 1.559, 0, 10.281, 0.177, 4.492, gold, Fx.chrome);
    k.box(0, 1.654, 0, 10.296, 0.09, 4.516, black, Fx.lacquer);
    k.box(0, 0.717, 0, 10.291, 0.113, 4.495, cedar, Fx.woodgrain);
  }
}
function float(g: Grounds, x: number, z: number, title: string, c: number, ink: number, show: (k: Kit) => void) {
  const angle = z > 0 ? PI / 2 : -PI / 2;
  g.draw((k) =>
    k.local(x, 0, z, angle, () => {
      cart(k, c, ink, title, false);
      k.flat(0, 0.029, 0, 14.717, 6.877, 0xa47246, Fx.deck);
      for (const d of [-1, 1]) k.flat(0, 0.033, d * 3.271, 14.662, 0.198, red);
    }),
  );
  g.detail(
    x,
    z,
    164,
    (k) => {
      cart(k, c, ink, title, true);
      show(k);
    },
    angle,
  );
  g.solid(x, z, 4.644, 10.342, 7.661);
  g.solid(x, z, 3.211, 13.738, 1.241);
  for (const d of [-1, 1]) g.lamp(x + 1.423 * d, z, 12.791, 0xff9e54, 0.811);
}
export function floatHall(s: Scenery) {
  const site = portHalls[3];
  const g = new Grounds(s, site.x, site.z);
  float(g, -11.914, 14.475, "SEA BREAM", 0xf43d17, teal, seaBream);
  float(g, 11.912, -14.475, "PHOENIX", 0xff9323, 0x244e83, phoenix);
  paperShop(g);
  drumLoft(g);
  g.guest(-5.867, 13.317, 1.387, 0.049, "camera");
  g.guest(-15.83, 18.979, -0.921, 0.038, "admire");
  g.guest(6.821, -10.581, -0.923, 0.044, "admire");
  g.guest(16.889, -17.772, 2.543, 0.047, "camera");
  g.s.flush(407);
  const cat = luckyClock(g, 39.541, -15.786);
  g.s.flush(446);
  foxGate(g, 29.315, 15.718);
  g.s.flush(387);
  const turn = pinwheelLane(g);
  g.s.flush(311);
  paradeSquare(g);
  g.finish(339);
  return (t: number, hour: number) => {
    cat(t, hour);
    turn(t);
  };
}
