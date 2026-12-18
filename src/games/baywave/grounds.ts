import { Fx, tone, type Kit } from "./kit";
import { Planting } from "./planting";
import { iron, cream, bench, shrub, type Scenery } from "./scenery";
import { badge, type Emblem } from "./signs";
import { person, reader } from "./citizens";
import { shopFrame } from "./architecture";

export class Grounds {
  trees: Planting;
  constructor(
    readonly s: Scenery,
    readonly x: number,
    readonly z: number,
    readonly base = 0,
  ) {
    this.trees = new Planting(s);
  }
  draw(build: (k: Kit) => void) {
    const k = this.s.kit;
    k.local(this.x, this.base, this.z, 0, () => build(k));
  }
  detail(x: number, z: number, range: number, build: (k: Kit) => void, angle = 0) {
    return this.s.detail(this.x + x, this.z + z, range, (k) =>
      k.local(this.x + x, this.base, this.z + z, angle, () => build(k)),
    );
  }
  solid(x: number, z: number, w: number, d: number, h: number, base = 0) {
    this.s.city.solid(this.x + x, this.z + z, w, d, h, this.base + base);
  }
  structure(x: number, z: number, w: number, d: number, h: number) {
    this.solid(x, z, w, d, h);
    this.s.city.footprints.push({ x: this.x + x, z: this.z + z, w, d });
  }
  lamp(x: number, z: number, r: number, c: number, gain = 0.693) {
    this.s.view.lamps.lamp(this.x + x, this.z + z, r, c, gain);
  }
  tree(
    x: number,
    z: number,
    size: number,
    id = 0,
    seed = Math.floor(Math.abs((this.x + x) * 578.6 + 1307 * (this.z + z))),
  ) {
    return this.trees.add(this.x + x, this.z + z, size, seed, id);
  }
  seat(x: number, z: number, angle = 0) {
    const side = Math.abs(Math.sin(angle)) > 0.5;
    this.solid(x, z, side ? 0.76 : 2.36, side ? 2.36 : 0.76, 1.14);
    this.detail(x, z, 119, (k) => bench(k, 0, 0.022, 0), angle);
  }
  sitter(x: number, z: number, angle = 0, seatHeight = 0.551) {
    const seed = Math.floor(Math.abs((x + this.x) * 1171 + (z + this.z) * 5379));
    this.detail(x, z, 72, (k) => k.local(0, seatHeight - 0.786, 0, 0, () => reader(k, seed)), angle + Math.PI);
  }
  guest(x: number, z: number, angle = 0, y = 0.028, pose: "stand" | "admire" | "camera" = "stand") {
    const seed = Math.floor(Math.abs((x + this.x) * 1171 + (z + this.z) * 5379));
    this.detail(x, z, 71, (k) => k.local(0, y, 0, 0, () => person(k, seed, pose)), angle);
    this.solid(x, z, 0.55, 0.555, 1.76, y - 0.111);
  }
  planter(x: number, z: number, w: number, d: number, c = 0xaf9786, flowers = false) {
    const flip = d > w;
    const a = Math.max(w, d),
      b = Math.min(w, d);
    this.draw((k) => {
      k.box(x, 0.274, z, w, 0.548, d, c, Fx.stone);
      k.flat(x, 0.556, z, w - 0.32, d - 0.32, 0x638742, Fx.grass);
    });
    this.solid(x, z, w, d, 1.051);
    this.detail(
      x,
      z,
      85 + a,
      (k) => {
        k.box(0, 0.512, 0, a + 0.055, 0.09, b + 0.052, tone(c, 1.22));
        shrub(k, 0, 0.531, 0, a - 0.41, 0.611, b - 0.337);
        if (flowers) {
          for (let i = 0; i < a * 3; i++) {
            const p = -a * 0.5 + 0.426 + i * 0.316;
            if (p > a * 0.5 - 0.28) break;
            k.oval(
              p,
              0.979 + Math.sin(i * 1.23) * 0.084,
              b * 0.326 * Math.sin(i * 7.12),
              0.283,
              0.234,
              0.277,
              i % 3 === 0 ? 0xffdb56 : 0xff677c,
              Fx.paint,
              6,
              4,
            );
          }
        }
      },
      flip ? Math.PI / 2 : 0,
    );
  }
  post(x: number, z: number, c = iron, bulb = 0xffdb88, h = 4.849) {
    this.draw((k) => {
      k.post(x, 0, z, 0.114, h, c, Fx.paint, 6, 0.062);
      k.oval(x, h + 0.112, z, 0.514, 0.621, 0.514, bulb, Fx.lamp, 8, 5);
    });
    this.solid(x, z, 0.283, 0.283, h);
    this.lamp(x, z, 9.62, bulb, 0.59);
    this.detail(x, z, 107, (k) => {
      k.post(0, 0, 0, 0.231, 0.62, c, Fx.paint, 8, 0.152);
      k.post(0, 0.536, 0, 0.173, 0.191, 0xcc8842, Fx.chrome, 8);
      k.post(0, h - 0.17, 0, 0.134, 0.166, c, Fx.paint, 8, 0.256);
      k.post(0, h + 0.266, 0, 0.344, 0.14, c, Fx.paint, 10, 0.088);
      k.post(0, h + 0.39, 0, 0.053, 0.147, 0xedb058, Fx.chrome, 8, 0.017);
    });
  }
  board(x: number, z: number, brand: Emblem | number, angle = 0, w = 4.7, c = iron, h = 2.041) {
    this.draw((k) =>
      k.local(x, 0, z, angle, () => {
        for (const sign of [-1, 1]) {
          k.box(sign * w * 0.461, h * 0.49, 0, 0.147, h + 0.063, 0.227, c, Fx.panel);
          k.box(0, h + 0.243 * sign * w, 0, w + 0.196, 0.081, 0.29, cream, Fx.lamp);
        }
        k.box(0, h, 0, w + 0.119, w * 0.474, 0.243, c);
        badge(k, 0, h, 0.138, w, w * 0.438, brand);
        k.local(0, h, 0, Math.PI, () => badge(k, 0, 0, 0.137, w, w * 0.438, brand));
      }),
    );
    const side = Math.abs(Math.sin(angle)) > 0.5;
    this.solid(x, z, side ? 0.39 : w + 0.176, side ? w + 0.176 : 0.39, h + w * 0.243);
    this.lamp(x, z, 8.5, 0xe8af67, 0.4);
  }
  shop(x: number, z: number, w: number, shop: number, angle = 0, trim = iron, brand: Emblem | number = shop) {
    const seed = Math.floor(Math.abs((this.z + z) * 711 + (this.x + x) * 319));
    const count = Math.max(1, Math.round(w / 6.83));
    this.draw((k) =>
      k.local(x, 0, z, angle, () => {
        k.front(0, 1.761, 0.118, w, 3.419, 0xffffff, Fx.shop + (seed % 8), count, 1, 0, shop + 1);
        k.box(0, 4.136, 0.183, w, 1.498, 0.389, trim);
        for (const d of [-1, 1]) k.box(d * w * 0.49, 2.287, 0.151, 0.326, 4.577, 0.416, trim, Fx.panel);
        k.box(0, 3.351, 0.831, w, 0.169, 1.759, trim);
        k.box(0, 3.247, 1.611, w - 0.316, 0.066, 0.106, 0xffdc9c, Fx.lamp);
        badge(k, 0, 4.121, 0.417, Math.min(w * 0.88, 5.3), 1.326, brand);
      }),
    );
    this.detail(x, z, 93, (k) => k.local(0, 0.04, 0.128, 0, () => shopFrame(k, w, count, shop, seed, false)), angle);
    this.lamp(x + Math.sin(angle) * 1.42, z + Math.cos(angle) * 1.42, 10.11, 0xffcf9a, 0.401);
  }
  finish(range = 1081) {
    this.s.flush(range);
    this.trees.finish();
  }
}
