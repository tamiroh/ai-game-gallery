import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import type { Grounds } from "./grounds";
import { comet } from "./coast-walk";
import { paint } from "./comet-floor";
import { numberPlate } from "./speedway";
import { metal, rivets } from "./wind-up";
import { raisedLetters } from "./raised-letters";
import { star } from "./postcard";
import { pennants, visitors } from "./comet-flags";
import { owl, owlShield } from "./night-owl";
import { motorDrive } from "./motor-drive";
import { kestrel, windshield } from "./red-kestrel";
import { showroom } from "./speedster";

const { PI, sin, cos } = Math;
const { red, navy, ink, gold, brass, silver, cream, blue } = paint;
const { patina } = metal;
const level = 0.653,
  radius = 4.056,
  stations = [
    { dx: -1, dz: -1, name: "RED KESTREL", mark: 1931, c: red },
    { dx: 1, dz: -1, name: "V12 ENGINE", mark: 1955, c: patina },
    { dx: -1, dz: 1, name: "NIGHT OWL", mark: 1961, c: 0x85401b },
    { dx: 1, dz: 1, name: "VOLT SPORT", mark: 2026, c: blue },
  ];
function rostrum(k: Kit, c: number) {
  k.post(0, 0.054, 0, radius, 0.193, navy, Fx.lacquer, 44, radius - 0.069);
  k.post(0, 0.227, 0, radius - 0.094, 0.187, c, Fx.lacquer, 44, radius - 0.201);
  k.post(0, 0.283, 0, radius - 0.101, 0.052, gold, Fx.lamp, 44);
  k.post(0, 0.397, 0, radius - 0.201, 0.177, brass, Fx.chrome, 44, radius - 0.093);
  k.post(0, 0.477, 0, radius - 0.113, 0.157, ink, Fx.lacquer, 44);
  k.post(0, 0.622, 0, radius - 0.216, level - 0.622, 0x63708a, Fx.stone, 44);
}
function radial(k: Kit, c: number) {
  rivets(k, 0.161, radius - 0.032, 32, 0.043, brass);
  for (let i = 0; i < 42; i++) {
    const a = (PI * i) / 21;
    k.local(3.749 * sin(a), level + 0.006, 3.749 * cos(a), a, () => {
      k.flat(0, 0, 0, i % 3 ? 0.054 : 0.189, i % 3 ? 0.113 : 0.214, i % 3 ? silver : cream, Fx.lamp);
      if (i % 3 === 0) {
        k.box(0, 0.12, 0.126, 0.114, 0.278, 0.112, brass, Fx.chrome);
        k.oval(0, 0.231, 0.126, 0.207, 0.192, 0.207, cream, Fx.lamp);
      }
    });
  }
  k.local(0, level + 0.007, 0, 0, () =>
    k.pitch(0, PI * 0.5, () => {
      k.ring(0, 0, 0, 3.536, 0.038, brass, Fx.chrome, 44);
      k.ring(0, 0, -0.01, 3.466, 0.039, c, Fx.lacquer, 44);
    }),
  );
}
function sign(k: Kit, stand: (typeof stations)[number]) {
  for (const d of [-1, 1]) {
    k.post(d * 1.585, 0.052, 0, 0.067, 1.088, brass, Fx.chrome, 8);
    k.post(d * 1.585, 0.083, 0, 0.21, 0.129, ink, Fx.lacquer, 10, 0.123);
  }
  k.local(0, 0.958, 0, 0, () =>
    k.pitch(0, -0.564, () => {
      k.box(0, 0, 0, 3.829, 0.886, 0.146, brass, Fx.chrome);
      k.box(0, 0, 0.043, 3.699, 0.766, 0.127, navy, Fx.lacquer);
      k.box(-1.214, 0, 0.119, 1.142, 0.694, 0.076, stand.c, Fx.lacquer);
      numberPlate(k, stand.mark, -1.211, 0, 0.169, 0.314, cream, Fx.lamp);
      raisedLetters(k, stand.name, 0.608, 0.081, 0.125, 0.212, cream, 0.951, Fx.lamp);
      k.box(0.607, -0.179, 0.126, 1.743, 0.034, 0.024, gold, Fx.chrome);
      for (const d of [-1, 1]) star(k, 0.607 + d * 0.973, -0.174, 0.134, 0.091, gold, Fx.chrome);
    }),
  );
}
function stands(g: Grounds) {
  for (const stand of stations) {
    const { dx, dz, c } = stand;
    const x = dx * comet.display,
      z = dz * comet.gallery;
    pennants(g, dx, dz, c, stand.mark);
    g.draw((k) => k.local(x, 0, z, 0, () => rostrum(k, c)));
    for (let j = -3; j <= 3; j++) {
      const w = (2 * radius) / 7;
      const q = Math.max(0, Math.abs(j) - 0.242) * w;
      g.solid(x, z + j * w, 2 * Math.sqrt(radius * radius - q * q), w, 0.686);
    }
    g.solid(x, z, 5.569, 5.878, 2.941);
    g.detail(x, z, 99, (k) => radial(k, c));
    const angle = (dz > 0 ? PI : 0) - dx * dz * 0.563;
    const a = x + sin(angle) * 4.478,
      b = z + cos(angle) * 4.478;
    g.detail(a, b, 76, (k) => k.scale(0.827, () => sign(k, stand)), angle);
    for (let i = -2; i <= 2; i++) {
      g.solid(a + cos(angle) * i * 0.615, b - sin(angle) * i * 0.615, 0.735, 0.644, 1.131);
    }
    g.lamp(x, z, 8.981, 0xffd8a1, 0.364);
  }
}
function medallion(k: Kit) {
  k.post(0, 0.064, 0, 3.281, 0.007, brass, Fx.chrome, 48);
  k.post(0, 0.071, 0, 3.187, 0.007, navy, Fx.lacquer, 48);
  k.post(0, 0.078, 0, 2.733, 0.008, gold, Fx.chrome, 48);
  k.post(0, 0.087, 0, 2.654, 0.006, red, Fx.lacquer, 48);
  const tip = (i: number): V => {
    const a = (i * PI) / 5,
      r = i % 2 ? 0.964 : 2.474;
    return [-sin(a) * r, 0.099, -cos(a) * r];
  };
  for (let j = 0; j < 10; j++) k.tri([0, 0.1, 0], tip(j), tip(j + 1), cream, Fx.lacquer);
  for (let i = 0; i < 48; i++) {
    const a = (i * PI) / 24;
    k.local(2.961 * sin(a), 0.081, 2.961 * cos(a), a, () =>
      k.flat(0, 0, 0, 0.329, 0.237, i % 2 ? cream : blue, Fx.lacquer),
    );
  }
}
export function motorShow(g: Grounds, glass: Kit) {
  const k = new Kit(),
    root = new T.Group(),
    s = g.s;
  root.position.set(comet.x, 0, comet.z);
  s.view.scene.add(root);
  g.detail(0, 0, 152, medallion);
  stands(g);
  visitors(g);
  const animate = motorDrive(s, root, level);
  const heading = -1.072;
  g.detail(-comet.display, -comet.gallery, 146, (k) =>
    k.local(0, level, 0, heading, () => k.scale(1.183, () => kestrel(k))),
  );
  glass.local(-comet.display, level, -comet.gallery, heading, () => glass.scale(1.183, () => windshield(glass)));
  const sidecar = -2.146;
  g.detail(-comet.display, comet.gallery, 122, (k) => k.local(0, level, 0, sidecar, () => k.scale(1.43, () => owl(k))));
  glass.local(-comet.display, level, comet.gallery, sidecar, () => glass.scale(1.43, () => owlShield(glass)));
  showroom(k);
  k.post(0, -0.017, 0, 3.036, 0.028, ink, Fx.lacquer, 42);
  for (const d of [-1, 1]) k.flat(d * 0.391, 0.014, 0, 0.143, 5.731, gold, Fx.lamp);
  const modern = s.view.mesh(k, root);
  modern.position.set(comet.display, level, comet.gallery);
  return (t: number, x: number, z: number) => {
    root.visible = Math.abs(x - comet.x) < 166 && Math.abs(z - comet.z) < 166;
    if (!root.visible) return;
    animate(t);
    modern.rotation.y = 0.611 + (t * PI) / 12;
  };
}
