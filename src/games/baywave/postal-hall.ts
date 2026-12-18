import { airMail } from "./air-mail";
import * as T from "three";
import type { Grounds } from "./grounds";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { person } from "./citizens";
import { envelope } from "./mail-plane";
import { raisedLetters } from "./raised-letters";
import { cream, iron, railColor } from "./scenery";
import { pallet } from "./loading-yard";

const { cos, sin, PI } = Math;
const gold = 0xffb644,
  fire = 0xe74738,
  cherry = 0xad2637,
  ink = 0x18335c,
  teal = 0x178686,
  ivory = 0xffefcf;
const turntable = 8.177;

function canopy(k: Kit, c: number) {
  const p = (i: number, j: number): V => {
    const a = (i * TAU) / 24,
      t = (j * PI) / 10;
    const r = sin(t) * (i % 2 ? 1.04 : 0.937);
    return [r * sin(a), 1.767 + 0.753 * cos(t), r * cos(a)];
  };
  for (let i = 0; i < 24; i++) {
    const col = Math.floor(i / 2) % 2 ? c : ivory;
    for (let j = 0; j < 5; j++) {
      const a = p(i, j),
        b = p(i, j + 1),
        u = p(i + 1, j + 1),
        d = p(i + 1, j);
      if (j === 0) {
        k.tri(a, b, u, col, Fx.white);
        k.tri(a, u, b, col, Fx.white);
      } else {
        k.quad(a, b, u, d, col, Fx.white);
        k.quad(d, u, b, a, col, Fx.white);
      }
    }
    if (i % 2) continue;
    const side = sin((i * TAU) / 24);
    k.rod([side * 0.473, 0.316, cos((i * TAU) / 24) * 0.051], p(i, 5), 0.013, cream, Fx.wire, 4);
    k.rod(p(i, 5), p(i + 1, 5), 0.019, gold, Fx.chrome, 5, 0.019, false);
    k.rod(p(i + 1, 5), p(i + 2, 5), 0.019, gold, Fx.chrome, 5, 0.019, false);
  }
  k.post(0, 2.504, 0, 0.083, 0.131, ink, Fx.chrome, 8);

  envelope(k, 0, 0, 0, 1.275);
}

function mailbox(g: Grounds) {
  g.draw((k) => {
    k.post(0, 0.061, turntable, 2.825, 0.512, ink, Fx.panel, 36);
    k.post(0, 0.527, turntable, 2.877, 0.133, gold, Fx.lamp, 36);
    k.post(0, 0.611, turntable, 2.536, 0.411, teal, Fx.siding, 28, 2.382);
    k.post(0, 0.993, turntable, 2.39, 2.994, fire, Fx.panel, 32);
    k.post(0, 1.209, turntable, 2.406, 0.163, cherry, Fx.panel, 32);
    k.post(0, 3.927, turntable, 2.521, 0.247, gold, Fx.chrome, 32);
    k.post(0, 4.101, turntable, 2.564, 0.422, fire, Fx.white, 32, 2.25);
    k.oval(0, 4.401, turntable, 4.471, 1.178, 4.471, fire, Fx.white, 32, 6);
    k.post(0, 4.887, turntable, 0.179, 6.97, gold, Fx.chrome, 12);
    k.post(0, 5.222, turntable, 0.266, 0.827, ink, Fx.panel, 12);
    k.post(0, 6.007, turntable, 0.294, 0.193, ivory, Fx.lamp, 12);
    k.post(0, 9.738, turntable, 0.314, 1.981, ink, Fx.panel, 12, 1.213);
    for (let j = 0; j < 4; j++)
      k.local(0, 0, turntable, j * PI * 0.5, () => {
        k.box(0, 2.773, 2.244, 2.147, 1.935, 0.414, cherry, Fx.panel);
        k.box(0, 3.31, 2.489, 2.095, 0.379, 0.137, ink);
        k.box(0, 3.573, 2.518, 2.329, 0.146, 0.473, gold, Fx.chrome);
        k.box(0, 3.453, 2.568, 1.994, 0.115, 0.137, 0xfab874, Fx.lamp);
        raisedLetters(k, "MAIL", 0, 2.569, 2.523, 0.47, ivory, 0.993, Fx.lamp);
        k.box(0, 1.879, 2.468, 2.126, 0.161, 0.144, gold, Fx.chrome);
      });
    for (let j = 0; j < 32; j++) {
      const p = (i: number, r: number, h: number): V => [
        r * sin((i * TAU) / 32),
        h,
        turntable + r * cos((i * TAU) / 32),
      ];
      k.rod(p(j, 3.954, 9.692), p(j + 1, 3.954, 9.692), 0.132, teal, Fx.panel, 6);
      k.rod(p(j, 3.952, 9.523), p(j + 1, 3.952, 9.523), 0.051, ivory, Fx.lamp, 5, 0.051, false);
      if (j % 4 === 0) k.rod([0, 9.913, turntable], p(j, 3.954, 9.697), 0.097, gold, Fx.chrome, 7);
      k.quad(
        p(j, 2.955, 0.081),
        p(j, 3.256, 0.081),
        p(j + 1, 3.256, 0.081),
        p(j + 1, 2.955, 0.081),
        j % 2 ? fire : ivory,
      );
    }
  });
  for (const [w, d] of [
    [5.372, 2.604],
    [2.604, 5.372],
    [4.103, 4.103],
  ])
    g.solid(0, turntable, w, d, 4.517);
  for (const d of [-1, 1]) g.lamp(3.58 * d, turntable, 12.77, 0xffbc64, 0.862);
  const root = new T.Group();
  root.position.set(g.x, 0, g.z + turntable);
  g.s.view.scene.add(root);
  const drops = [] as { item: T.Mesh; wire: T.Mesh; frame: T.Group }[];
  for (let i = 0; i < 6; i++) {
    const k = new Kit();
    canopy(k, [fire, teal, 0xee9935][i % 3]);
    const frame = new T.Group();
    root.add(frame);
    const item = g.s.view.mesh(k, frame);
    k.post(0, -1, 0, 0.017, 1, iron, Fx.wire, 5);
    const wire = g.s.view.mesh(k, frame);
    drops.push({ frame, item, wire });
  }
  return (t: number) => {
    root.visible = root.position.distanceToSquared(g.s.view.camera.position) < 177 ** 2;
    if (!root.visible) return;
    root.rotation.y = t * 0.286;
    for (let i = 0; i < drops.length; i++) {
      const a = (i * TAU) / drops.length;
      const { frame, item, wire } = drops[i];
      const u = t * 0.93 + i * 1.017;
      const drop = 6.29 + 0.846 * sin(u);
      frame.position.set(3.953 * sin(a), 9.679, 3.953 * cos(a));
      frame.rotation.set(0.038 * cos(u), a + 0.291 * sin(u * 0.631), 0.093 + 0.036 * sin(u + 0.553), "YXZ");
      item.position.y = -drop;
      wire.scale.y = drop - 2.617;
    }
  };
}

function postDesk(g: Grounds) {
  const z = 19.444;
  g.draw((k) =>
    k.local(0, 0, z, PI, () => {
      k.box(0, 0.629, 0, 12.168, 1.143, 1.411, teal, Fx.panel);
      k.box(0, 1.251, 0, 12.298, 0.181, 1.527, ink, Fx.panel);
      k.box(0, 0.217, 0, 12.271, 0.181, 1.492, gold, Fx.panel);
      k.box(0, 3.716, 0, 12.331, 1.317, 1.253, fire, Fx.panel);
      k.box(0, 3.026, -0.143, 12.516, 0.196, 1.994, ink, Fx.panel);
      k.box(0, 2.916, -0.111, 12.418, 0.121, 1.352, ivory, Fx.lamp);
      k.box(0, 2.192, -3.519, 12.294, 4.298, 0.337, 0x973239, Fx.siding);
      k.box(0, 4.429, -1.312, 12.654, 0.221, 5.237, ink, Fx.panel);
      for (let i = -3; i <= 3; i++) {
        const x = i * 1.591;
        k.box(x, 2.164, -3.171, 1.313, 3.246, 0.377, ink, Fx.panel);
        for (let j = 0; j < 5; j++) {
          const h = 0.924 + j * 0.634;
          k.box(x, h, -2.976, 1.248, 0.106, 0.658, 0xc59961, Fx.deck);
          if ((i + j) % 4 !== 0)
            k.box(
              x + 0.081 * sin(j),
              h + 0.16,
              -2.878,
              1.01,
              0.213,
              0.431,
              (i + j) % 3 === 0 ? 0xd4976c : cream,
              Fx.panel,
            );
        }
      }
      for (const i of [-3, -1, 1, 3]) k.box(i * 1.957, 2.202, 0.494, 0.163, 1.842, 0.188, teal);
    }),
  );
  g.solid(0, z, 12.277, 1.527, 1.31);
  g.solid(0, z + 3.258, 12.413, 0.971, 4.42);
  g.detail(
    0,
    z,
    121,
    (k) => {
      raisedLetters(k, "POST OFFICE", 0, 3.763, 0.697, 0.824, cream, 1.06, Fx.lamp);
      for (let j = -1; j <= 1; j++) {
        const x = j * 3.927;
        k.local(x - 0.691, 0.077, -1.38, PI, () => person(k, 4273 + j * 53, "stand", false, "agent"));
        k.box(x + 0.712, 1.588, -0.059, 0.793, 0.467, 0.277, iron, Fx.panel);
        k.front(x + 0.711, 1.562, 0.116, 0.624, 0.328, 0xffffff, Fx.decal, 1, 1, 0, 16);
        k.post(x - 0.429, 1.367, 0.378, 0.166, 0.055, railColor, Fx.chrome);
        k.oval(x - 0.429, 1.455, 0.378, 0.267, 0.23, 0.267, gold, Fx.chrome);
        k.box(x - 0.957, 1.399, 0.084, 0.581, 0.114, 0.408, cream);
        k.box(x - 0.983, 1.442, -0.161, 0.489, 0.143, 0.043, teal);
        envelope(k, x, 0.698, 0.745, 1.209);
      }
    },
    PI,
  );
  for (let i = -1; i <= 1; i++) g.solid(i * 3.927 + 0.691, z + 1.38, 0.597, 0.566, 1.841);
  g.guest(-3.472, 17.886, PI + 0.237, 0.062);
  g.guest(0.196, 17.632, PI - 0.147, 0.061);
  for (const d of [-1, 1]) {
    g.lamp(d * 3.716, z, 10.944, 0xffbc76, 0.81);
    for (let i = 0; i < 2; i++) {
      const x = (i * 2.193 + 9.311) * d;
      g.detail(x, 20.669, 101, (k) => pallet(k, 5 + i), PI);
      g.solid(x, 20.669, 1.811, 1.124, 1.876);
    }
    for (let i = 0; i < 2; i++) g.seat(d * 10.423, 4.376 + i * 3.693, (-d * PI) / 2);
    g.sitter(d * 10.423, 4.381, (-d * PI) / 2);
    g.planter(10.49 * d, 11.769, 2.214, 2.853, 0xc48b79, true);
  }
}
function prints(g: Grounds) {
  const paper = document.createElement("canvas");
  paper.width = 960;
  paper.height = 540;
  const c = paper.getContext("2d")!;
  const frame = document.createElement("canvas");
  frame.width = 480;
  frame.height = 270;
  const paint = airMail(frame);
  const faces = new Kit();
  const y = 2.596,
    z = -24.056;
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 6.961;
    paint([2.261, 16.34, 33.361, 42.736][i]);
    c.drawImage(frame, (i % 2) * 480, Math.floor(i / 2) * 270);
    faces.front(
      x,
      y,
      z + 0.191,
      5.824,
      3.276,
      0xffffff,
      Fx.paint,
      0.497,
      0.497,
      (i % 2) * 0.5 + 0.001,
      0.501 - Math.floor(i / 2) * 0.5,
    );
    g.draw((k) => {
      k.box(x, y, z, 6.064, 3.547, 0.331, ink, Fx.panel);
      for (const d of [-1, 1]) {
        k.box(x, y + d * 1.713, z + 0.101, 6.051, 0.109, 0.169, gold, Fx.chrome);
        k.box(x + d * 1.769, 1.727, z - 0.387, 0.124, 3.381, 0.462, teal, Fx.panel);
      }
      k.box(x, y + 1.862, z + 0.154, 6.025, 0.18, 0.624, ivory, Fx.lamp);
    });
    g.solid(x, z - 0.12, 6.055, 0.615, 4.876);
    g.lamp(x, z + 1.262, 9.221, 0xffac6b, 0.416);
  }
  const map = new T.CanvasTexture(paper);
  map.anisotropy = 4;
  const strip = new T.Mesh(faces.build(), new T.MeshBasicMaterial({ map }));
  strip.position.set(g.x, 0, g.z);
  g.s.view.scene.add(strip);
  return { strip, map };
}
export function postalHall(g: Grounds) {
  postDesk(g);
  const turn = mailbox(g);
  const gallery = prints(g);
  return {
    tick(time: number) {
      gallery.strip.visible = gallery.strip.position.distanceToSquared(g.s.view.camera.position) < 192 ** 2;
      turn(time);
    },
    dispose: () => gallery.map.dispose(),
  };
}
