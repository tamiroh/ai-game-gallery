import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { TAU } from "./map";
import { cream, type Scenery } from "./scenery";
import { badge } from "./signs";
import type { Simulation } from "./simulation";
import { platforms, transitLines, type Service } from "./transit";
import { person } from "./citizens";

const glass = 0x3f6487,
  night = 0x13243e,
  steel = 0x5b7183,
  white = 0xfff8dd;
const chrome = 0xbbc4c8,
  red = 0xef4131,
  teal = 0x13b8bd,
  gold = 0xffb429;
const rubber = 0x242335;
const section = (line: number) => (line === 0 ? 9.286 : 16.977);
function shell(k: Kit, train: number, first: boolean, last: boolean) {
  const r = transitLines[train],
    c = r.color,
    tram = train === 0;
  const length = section(train),
    n = tram ? 4 : 7,
    half = length * 0.5,
    base = tram ? 0.701 : 0.876;
  const h = base + 3.382;
  k.oval(0, base + 1.614, 0, 3.163, 3.313, length - 0.196, white, Fx.paint, 20, 12, 0, 0, 0, 0.243);
  k.box(0, base - 0.138, 0, 2.677, 0.617, length - 0.41, night, Fx.panel);
  k.box(0, h - 0.346, 0, 2.814, 0.381, length - 0.591, c, Fx.panel);
  k.oval(0, h - 0.138, 0, 2.886, 0.559, length - 0.431, steel, Fx.panel, 16, 7, 0, 0, 0, 0.491);
  for (const sign of [-1, 1]) {
    const z = sign * half;
    const cab = sign === -1 ? first : last;
    k.local(0, 0, z, sign === -1 ? Math.PI : 0, () => {
      if (cab) {
        k.oval(0, base + 1.634, -0.761, 3.202, 3.308, 2.423, c, Fx.paint, 20, 12, 0, 0, 0, 0.438);
        k.oval(0, base + 1.926, -0.029, 3.04, 2.056, 1.217, night, Fx.glass, 20, 10, -0.127, 0, 0, 0.411);
        k.front(0, base + 2.671, 0.489, 1.73, 0.439, steel, Fx.lamp);
        badge(k, 0, base + 2.667, 0.608, 1.684, 0.441, tram ? "tram" : "express");
        k.box(0, base + 0.512, 0.448, 2.881, 0.236, 0.116, white, Fx.chrome);
        k.box(0, base + 1.72, 0.584, 0.061, 1.918, 0.09, night, Fx.panel, -0.122);
        for (const q of [-1, 1]) {
          const x = q * 1.016;
          k.oval(x, base + 0.827, 0.415, 0.638, 0.322, 0.296, white, Fx.paint, 9, 5, 0, 0, 0.142 * q, 0.488);
          k.oval(
            x,
            base + 0.831,
            0.498,
            0.517,
            0.254,
            0.217,
            q === 1 ? 0xffe99c : cream,
            Fx.neon,
            9,
            5,
            0,
            0,
            0.142 * q,
            0.457,
          );
          k.rod([x * 0.631, base + 1.066, 0.746], [x * 0.864, base + 1.997, 0.684], 0.024, night, Fx.panel, 5);
        }
      } else {
        k.box(0, base + 1.467, -0.103, 2.786, 2.966, 0.557, rubber, Fx.rubber);
        for (let i = 0; i < 4; i++) k.box(0, base + 1.453, -0.269 + 0.107 * i, 2.873, 3.112, 0.063, steel, Fx.panel);
      }
    });
    k.local(sign * 1.576, base, 0, (sign * Math.PI) / 2, () => {
      k.box(0, 2.949, -0.079, length - 0.257, 0.217, 0.254, c, Fx.panel);
      k.box(0, 1.821, -0.064, length - 0.201, 1.697, 0.217, night, Fx.panel);
      k.box(0, 0.511, -0.049, length - 0.218, 0.907, 0.182, c, Fx.panel);
      k.box(0, 0.248, 0.058, length - 0.537, 0.156, 0.043, tram ? gold : teal);
      for (let j = 0; j < n; j++) {
        const x = ((j - (n - 1) * 0.5) * (length - 0.839)) / n;
        const door = tram ? j === 2 : j === 1 || j === 5;
        const w = (length - 0.896) / n - 0.129;
        if (door) {
          k.box(x, 1.39, 0.067, w * 0.889, 2.736, 0.121, tram ? chrome : teal, Fx.chrome);
          for (const d of [-1, 1]) {
            k.front(x + w * 0.213 * d, 1.836, 0.149, w * 0.373, 1.234, glass, Fx.glass);
            k.box(x + w * 0.213 * d, 0.464, 0.14, w * 0.398, 0.311, 0.017, steel, Fx.panel);
          }
          k.box(x, 1.403, 0.143, 0.053, 2.761, 0.031, night, Fx.panel);
        } else {
          k.front(x, 1.841, 0.059, w, 1.387, glass, Fx.window + 19 + (j % 8), 1, 1);
          k.box(x, 2.473, 0.092, w + 0.033, 0.078, 0.077, chrome, Fx.chrome);
        }
      }
    });
    const wheel = (half - 2.033) * sign;
    k.box(0, 0.496, wheel, 2.222, 0.436, 2.271, rubber);
    for (const side of [-1, 1]) {
      k.rod([-1.301, 0.436, wheel + side * 0.743], [1.301, 0.436, wheel + side * 0.743], 0.436, rubber, Fx.chrome, 12);
      k.rod([-1.371, 0.436, wheel + side * 0.743], [1.371, 0.436, wheel + side * 0.743], 0.218, chrome, Fx.chrome, 8);
      k.box(0.774 * side, h + 0.073, half * 0.389 * sign, 0.671, 0.398, 2.31, chrome, Fx.panel);
      for (let j = 0; j < 6; j++)
        k.box(0.774 * side, h + 0.278, half * 0.389 * sign - 0.81 + j * 0.32, 0.481, 0.034, 0.139, steel);
    }
  }
}

function saloon(k: Kit, line: number) {
  const seats = line === 0 ? 0x9c3039 : 0x20799f;
  const tall = 1.524;
  k.box(0, -tall, 0, 3.18, 0.153, 15.42, 0x4c5968, Fx.tile);
  k.box(0, 1.182, 0, 3.28, 0.213, 15.642, cream);
  for (const d of [-1, 1]) {
    k.box(d * 0.76, 1.036, 0, 0.276, 0.103, 15.49, 0xffe8ba, Fx.lamp);
    k.box(1.539 * d, -1.094, 0, 0.169, 1.214, 15.411, steel, Fx.panel);
    k.box(1.54 * d, 0.919, 0, 0.144, 0.363, 15.399, white, Fx.panel);
    k.box(1.47 * d, -0.497, 0, 0.31, 0.143, 15.361, cream);
    k.box(1.467 * d, 0.717, 0, 0.27, 0.078, 15.363, night);
    k.rod([d * 0.837, 0.979, -7.657], [d * 0.837, 0.979, 7.657], 0.036, chrome, Fx.chrome, 8);
    for (let i = 0; i <= 6; i++) {
      const z = (i - 3) * 2.411;
      k.box(1.529 * d, 0.161, z + 0.983, 0.192, 1.416, 0.169, cream);
      k.box(1.432 * d, 0.138, z + 0.977, 0.031, 1.343, 0.068, night);
      for (let j = 0; j < 3; j++) {
        if (i === 3 && j === 1) continue;
        const q = z + (j - 1) * 0.73;
        const u = 0.841 * d;
        k.post(u, 0.574, q, 0.019, 0.441, steel, Fx.chrome, 7);
        for (let t = 0; t < 10; t++) {
          const ring = (t: number): V => [
            u,
            0.476 + 0.103 * Math.cos((TAU * t) / 10),
            q + 0.104 * Math.sin((TAU * t) / 10),
          ];
          k.rod(ring(t), ring(t + 1), 0.018, white, Fx.paint, 6);
        }
      }
      if (i % 2 === 0) k.post(0.796 * d, -1.441, z + 0.722, 0.033, 2.452, chrome, Fx.chrome);
      if (i !== 3) {
        k.oval(d * 1.047, -1.067, z, 1.027, 0.313, 2.405, seats, Fx.paint, 12, 7, 0, 0, 0, 0.532);
        k.oval(d * 1.312, -0.764, z, 0.262, 0.816, 2.391, seats, Fx.paint, 12, 7, 0, 0, 0.114 * d, 0.644);
      }
    }
    k.box(0, -0.171, d * 7.747, 3.112, 2.619, 0.167, steel, Fx.panel);
    k.local(0, 0, d * 7.651, d === 1 ? Math.PI : 0, () => {
      k.front(0, -0.084, 0.017, 1.663, 1.023, night, Fx.glass);
      badge(k, 0, 0.744, 0.018, 2.074, 0.361, line ? "express" : "tram");
    });
    k.local(d * 0.618, -1.453, -d * 4.836, d > 0 ? -1.248 : 1.331, () => person(k, d > 0 ? 63871 : 7314, "stand"));
  }
}

function cab(k: Kit, c: number) {
  k.box(0, -1.657, 0, 3.217, 0.16, 4.22, 0x303846, Fx.rubber);
  k.box(0, 1.147, 0, 3.294, 0.132, 4.21, cream);
  k.box(0, 0.964, -1.797, 3.362, 0.413, 0.39, night);
  for (const d of [-1, 1]) {
    k.box(1.472 * d, 0.068, -1.842, 0.169, 2.139, 0.283, night, Fx.panel, -0.161);
    k.box(1.447 * d, 0.067, -1.681, 0.136, 2.153, 0.084, c, Fx.paint, -0.161);
    k.box(d * 1.563, 0.972, 0, 0.191, 0.248, 4.16, steel, Fx.panel);
    k.box(d * 1.56, -1.186, 0, 0.18, 1.113, 4.19, steel, Fx.panel);
    k.box(d * 1.561, 0, 0.217, 0.194, 2.244, 0.191, cream);
    k.box(d * 1.471, -0.686, 0, 0.381, 0.173, 4.167, cream);
    k.box(d * 0.894, 1.055, 0, 0.214, 0.083, 4.143, white, Fx.lamp);
    k.rod([d * 0.816, -0.784, -1.982], [d * 1.191, -0.211, -1.913], 0.017, night, Fx.panel, 7);
    k.rod([d * 1.217, -0.529, -1.95], [d * 1.157, 0.042, -1.85], 0.023, night, Fx.panel, 7);
    k.oval(d * 1.136, -1.134, -1.426, 0.437, 0.583, 0.596, night, Fx.rubber, 14, 9, -0.214);
    for (let i = 0; i < 4; i++) {
      const z = -1.091 + 0.124 * i;
      k.box(d * 0.921, -0.913, z, 0.247, 0.081, 0.093, i === 3 ? red : i % 2 === 1 ? teal : cream, Fx.paint);
    }
    k.rod([d * 0.714, -1.136, -0.924], [d * 0.726, -0.752, -0.873], 0.041, chrome, Fx.chrome, 8);
    k.box(d * 0.726, -0.752, -0.873, 0.226, 0.138, 0.122, d > 0 ? gold : night, Fx.rubber);
  }
  k.box(0, -1.332, -1.332, 3.055, 0.58, 1.272, night, Fx.panel);
  k.box(0, -1.135, -1.371, 3.094, 0.229, 1.303, steel, Fx.panel, -0.277);
  k.oval(0, -1.151, -1.428, 2.114, 0.526, 0.714, night, Fx.rubber, 16, 9, -0.257, 0, 0, 0.387);
  k.box(0, -0.827, -1.226, 1.361, 0.416, 0.221, 0x283549, Fx.paint, -0.539);
  k.box(0, -0.621, -1.382, 1.398, 0.072, 0.391, night, Fx.panel, -0.321);
  k.box(0, -0.199, 2.112, 3.32, 2.787, 0.153, c, Fx.panel);
  k.local(0, 0, 2.01, Math.PI, () => {
    k.front(0, -0.071, 0.02, 1.776, 1.245, night, Fx.glass);
    badge(k, 0, 0.826, 0.018, 1.918, 0.327, "east");
  });
}

function panel(s: Service, c: CanvasRenderingContext2D) {
  const tint = s.line ? "#54ebff" : "#ff9584";
  const next = platforms[s.stopped < 0 ? s.next : s.stopped];
  const speed = Math.round(s.speed * 3.6);
  const text = (name: string, x: number, y: number, size: number, w: number, ink: string) => {
    c.fillStyle = ink;
    c.font = "900 " + size + "px Arial, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(name, x, y, w);
  };
  c.fillStyle = "#0f1520";
  c.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 25; i++) {
    c.fillStyle = i / 25 < speed / 160 ? (i >= 21 ? "#fb5e47" : "#8afccb") : "#264661";
    c.fillRect(27 + i * 11, 173, 8, 18);
  }
  text(String(speed), 124, 104, 126, 192, "#f8ffff");
  text("km/h", 260, 131, 28, 93, "#b4f6eb");
  text(s.stopped < 0 ? "IN SERVICE" : "DOORS OPEN", 164, 224, 25, 271, "#ffe789");
  c.fillStyle = "#374254";
  c.fillRect(317, 12, 6, 232);
  c.fillStyle = tint;
  c.fillRect(355, 24, 145, 83);
  text(next.code, 428, 69, 62, 139, "#172837");
  text(s.route.name.toUpperCase(), 657, 66, 39, 292, tint);
  text(next.title, 577, 174, 62, 456, "#ffebca");
  c.fillStyle = "#374254";
  c.fillRect(824, 12, 6, 232);
  for (let j = 0; j < 3; j++) {
    c.beginPath();
    c.arc(882, 59 + j * 68, 17, 0, TAU);
    c.fillStyle =
      j === 0 && s.stopped < 0
        ? "#70ff91"
        : j === 1 && s.stopped >= 0
          ? "#ffe651"
          : j === 2 && s.stopped >= 0
            ? "#ff6747"
            : "#39506a";
    c.fill();
    text(["GO", "STOP", "HOLD"][j], 964, 62 + j * 68, 23, 84, "#c4ded8");
  }
}

export function rollingStock(s: Scenery) {
  const k = new Kit();
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const context = canvas.getContext("2d")!,
    display = new T.CanvasTexture(canvas);
  display.anisotropy = 4;
  const meter = new T.Mesh(new T.PlaneGeometry(1.284, 0.321), new T.MeshBasicMaterial({ map: display }));
  meter.material.addEventListener("dispose", () => display.dispose());
  meter.position.set(0, -0.756, -1.109);
  meter.rotation.x = -0.539;
  const cabs = transitLines.map(({ color }) => {
    cab(k, color);
    return s.view.mesh(k);
  });
  cabs[0].add(meter);
  const interiors = transitLines.map((_, i) => {
    saloon(k, i);
    return s.view.mesh(k);
  });
  const cars = transitLines.map((_, line) =>
    [-1, 0, 1].map((j) => {
      shell(k, line, j === 1, j === -1);
      return s.view.mesh(k);
    }),
  );
  let last = -1;
  return (sim: Simulation, time: number, cabView: boolean) => {
    for (const service of sim.transit.lines) {
      const { route, line, center, distance } = service;
      const inside = sim.trip === "transit" && sim.transit.current === service;
      const cab = cabs[line],
        compartment = interiors[line];
      cab.visible = inside && cabView;
      compartment.visible = inside && !cabView;
      const near = Math.hypot(center.x - sim.p.x, center.z - sim.p.z) < 1334;
      cars[line].forEach((mesh, i) => {
        mesh.visible = !inside && near;
        if (!mesh.visible) return;
        const d = distance + section(line) * (i - 1);
        const p = route.track(d),
          q = route.track(d + 1);
        mesh.position.set(p.x, p.y + 0.021 * Math.sin(time * 16.66), p.z);
        mesh.rotation.set(Math.atan(q.y - p.y), -p.angle, 0, "YXZ");
      });
      if (!inside) continue;
      const active = cabView ? cab : compartment;
      const p = cabView ? service.cab : center;
      active.position.copy(s.view.camera.position);
      active.rotation.set(
        -0.006,
        -p.angle - (service.direction === 1 ? 0 : Math.PI),
        Math.sin(5.741 * time) * 0.008,
        "YXZ",
      );
      if (!cabView) continue;
      if (meter.parent !== cab) {
        cab.add(meter);
        last = -1;
      }
      const tick = Math.floor(21 * time);
      if (last !== tick) {
        panel(service, context);
        display.needsUpdate = true;
        last = tick;
      }
    }
  };
}
