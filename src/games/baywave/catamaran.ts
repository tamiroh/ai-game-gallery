import * as T from "three";
import { Kit, Fx, type V } from "./kit";
import { face } from "./citizens";
import { TAU, dice } from "./map";
import { marks, sailColors, type Dinghy } from "./regatta";
import { swell, waterLevel } from "./water";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const { PI, cos, sin, min, max, hypot, abs, pow } = Math;
const ice = 0xfffbec,
  foam = 0xe4f5ff,
  navy = 0x152f4b,
  black = 0x112234,
  carbon = 0x263d48,
  alloy = 0x91a3ae,
  gold = 0xffbf3d;
const emerald = 0x08b982,
  vermilion = 0xf02c36;
const spar = -0.717;
const foot = 1.823;
const head = 8.146;
const length = 6.092;

function bow(u: number, v: number, d: number): V {
  const w = 0.344 * (1 - u ** 4.412) ** 0.665 * (1 - 0.311 * (1 - u) ** 4);
  const a = TAU * v;
  const y = 0.582 * pow(abs(cos(a)), 0.612) * Math.sign(cos(a)) + 0.078 + 0.29 * u ** 4 + 0.076 * (1 - u) ** 4;
  return [
    d * 1.226 + w * pow(abs(sin(a)), 0.788) * Math.sign(sin(a)),
    y,
    length * (0.5 - u) + 0.289 * u ** 3 * (1 - y),
  ];
}

function floats(k: Kit, c: number) {
  const contour = [0, 0.108, 0.141, 0.184, 0.288, 0.334, 0.629, 0.712, 0.816, 0.859, 0.892, 1];
  const colors = [ice, navy, gold, c, navy, foam, navy, c, gold, navy, ice];
  for (const d of [-1, 1]) {
    const x = 1.226 * d;
    for (let i = 0; i < colors.length; i++) {
      const p = contour[i],
        size = contour[i + 1] - p,
        n = Math.ceil(size * 24);
      k.sheet(
        20,
        n,
        (u, v) => bow(u, p + size * v, d),
        () => colors[i],
        Fx.lacquer,
        2,
      );
    }
    for (let i = 0; i < 18; i++) {
      const a = bow(0, i / 18, d),
        b = bow(0, (i + 1) / 18, d);
      k.tri([x, 0.071, 3.046], b, a, c);
      k.tri([x, 0.071, 3.046], a, b, c);
    }
    k.box(x, 0.361, 3.202, 0.133, 0.489, 0.427, carbon, Fx.lacquer, 0.246);
    k.oval(x, -0.223, 3.421, 0.107, 1.792, 0.488, navy, Fx.lacquer, 9, 8, -0.387, 0, 0, 0.69);
    k.rod([x, 0.623, 3.331], [x, 0.806, 1.916], 0.043, black, Fx.chrome);
    k.rod([x, 0.815, 1.927], [0, 0.815, 1.927], 0.034, alloy, Fx.chrome);
    k.rod([x, 0.647, 1.487], [x, 0.74, spar], 0.053, carbon, Fx.lacquer);
    k.box(x, 0.675, 0.472, 0.147, 0.109, 1.943, navy, Fx.rubber);
    k.rod([x * 0.673, 0.838, 1.46], [x * 0.673, 0.839, 0.204], 0.04, black, Fx.rubber);
    for (let i = 0; i < 6; i++) {
      const z = -0.527 + i * 0.422;
      k.rod([x, 0.749, z], [x * 0.884, 0.768, z + 0.089], 0.019, gold);
      k.rod([x, 0.749, z + 0.211], [x * 0.884, 0.768, z + 0.089], 0.019, gold);
    }
    k.rod([x, 0.786, -2.441], [0, 1.064, -2.767], 0.026, alloy, Fx.chrome);
    k.rod([x, 0.782, spar], [0, 1.064, -2.767], 0.014, navy, Fx.paint, 5);
    k.rod([x, 0.826, 0.286], [0, head - 0.372, spar], 0.011, carbon, Fx.chrome, 6);
    k.rod([x, 0.841, 1.043], [0, 5.473, spar], 0.012, navy, Fx.paint, 6);
    k.post(x, 0.724, -1.506, 0.051, 0.244, alloy, Fx.chrome);
    k.oval(x, 0.934, -1.493, 0.116, 0.126, 0.142, d === 1 ? 0x11ffa4 : 0xff4a2e, Fx.lamp, 8, 5);
  }
  k.rod([-1.227, 0.704, spar], [1.227, 0.704, spar], 0.096, alloy, Fx.chrome, 10);
  k.rod([-1.237, 0.704, 1.879], [1.237, 0.704, 1.879], 0.091, carbon, Fx.chrome, 10);
  k.box(0, 0.711, 0.597, 2.264, 0.046, 2.631, navy, Fx.mesh);
  k.box(0, 0.691, 0.607, 2.226, 0.054, 2.571, carbon, Fx.wicker);
  for (const d of [-1, 1]) k.box(0.593 * d, 0.748, 0.574, 0.177, 0.029, 2.471, c, Fx.silk);
  k.post(0, 0.724, spar, 0.072, head - 0.666, carbon, Fx.chrome, 12, 0.044);
  k.post(0, 1.101, spar, 0.093, 0.569, alloy, Fx.chrome, 11);
  k.rod([0, 1.071, -2.77], [0, 6.382, spar], 0.021, alloy, Fx.chrome, 6);
  k.rod([0, 1.129, -2.734], [0, 0.766, spar], 0.034, black, Fx.chrome, 6);
  k.rod([0, 0.714, 1.909], [0.562, 1.101, 0.332], 0.026, alloy, Fx.chrome);
  k.rod([0, 1.636, spar], [0, 0.771, 1.821], 0.013, gold, Fx.paint, 6);
  k.oval(0, 8.26, spar, 0.145, 0.178, 0.156, 0xffc362, Fx.lamp, 9, 6);
  for (const y of [1.527, 1.874, 6.372, 7.746]) k.post(0, y, spar, 0.101, 0.103, c, Fx.lacquer, 9);
  k.tri([0.046, 8.052, spar], [0.046, 7.831, spar], [0.863, 7.947, spar], vermilion, Fx.flag);
  k.tri([0.046, 8.052, spar], [0.863, 7.947, spar], [0.046, 7.831, spar], vermilion, Fx.flag);
}

const shape = (u: number, v: number): V => {
  const h = head - foot - 0.043,
    w = 2.937 * (1 - 0.694 * v - 0.192 * v ** 3);
  const curve = sin(PI * u) * (0.427 - 0.278 * v);
  return [curve, foot + h * v + 0.357 * u * (1 - v), w * u + 0.089];
};
function mainsail(k: Kit, id: number, c: number) {
  const n = 27;
  k.sheet(19, n, shape, () => c, Fx.sail);
  for (let i = 0; i < 11; i++) {
    const v = i / 10;
    for (let j = 0; j < 8; j++)
      k.rod(
        shape(j / 8, v),
        shape((j + 1) / 8, v),
        i === 0 ? 0.041 : i === 10 ? 0.026 : 0.012,
        i === 0 ? navy : i % 2 ? ice : foam,
        Fx.paint,
        6,
        0.011,
        false,
      );
    k.rod(shape(0, v), [0, shape(0, v)[1], 0.036], 0.032, alloy, Fx.chrome, 6);
    if (i === 10) break;
    k.rod(shape(1, v), shape(1, v + 0.1), 0.029, black, Fx.paint, 5, 0.029, false);
  }
  k.rod([0, foot, 0], [0, foot + 0.362, 3.122], 0.065, carbon, Fx.chrome, 10);
  k.rod([0, foot + 0.347, 2.88], [0, foot - 0.049, 0.012], 0.023, gold, Fx.paint, 6);
  for (let j = 0; j < id + 1; j++) {
    const v = 0.814 + j * 0.037;
    for (let i = 0; i < 6; i++)
      k.rod(shape(0.277 + i * 0.076, v), shape(0.277 + (i + 1) * 0.076, v), 0.043, navy, Fx.paint, 6, 0.043, false);
  }
}
function foresail(k: Kit, c: number) {
  const point = (u: number, v: number): V => {
    const y = 1.261 + 4.826 * v;
    const z = -2.677 + 1.879 * v;
    return [0.348 * sin(PI * u) * (1 - v), y + u * 0.338 * (1 - v), z + (1 - v) * 1.884 * u];
  };
  k.sheet(17, 12, point, () => c, Fx.jib);
  k.rod(point(1, 0), point(1, 1), 0.021, navy, Fx.paint, 5);
  for (let i = 0; i < 9; i++) k.rod(point(i / 9, 0), point((i + 1) / 9, 0), 0.039, navy, Fx.paint, 6);
}

function crew(k: Kit, c: number, id: number) {
  const color = [0xe59669, 0xb8754a, 0x985032, 0xf3c09a][id];
  for (const d of [-1, 1]) {
    k.rod([0.086 * d, 0.094, -0.017], [0.137 * d, 0.127, -0.494], 0.117, black, Fx.rubber, 9, 0.089);
    k.rod([0.134 * d, 0.149, -0.473], [0.172 * d, -0.033, -0.804], 0.092, navy, Fx.rubber, 9, 0.061);
    k.oval(0.162 * d, -0.006, -0.879, 0.164, 0.197, 0.281, black, Fx.rubber, 9, 6);
    k.oval(0.161 * d, -0.066, -0.896, 0.177, 0.071, 0.247, ice, Fx.rubber, 8, 5);
  }
  k.oval(0, 0.123, 0, 0.437, 0.303, 0.39, black, Fx.rubber, 10, 8, 0, 0, 0, 0.737);
  k.oval(0, 0.423, 0, 0.449, 0.572, 0.324, ice, Fx.wicker, 11, 8, -0.103, 0, 0, 0.747);
  k.oval(0, 0.429, 0.029, 0.484, 0.492, 0.352, c, Fx.silk, 12, 9, -0.103, 0, 0, 0.642);
  for (const y of [0.268, 0.422]) {
    k.oval(0, y, 0.03, 0.493, 0.047, 0.349, navy, Fx.rubber, 14, 6, 0, 0, 0, 0.614);
    k.box(0, y, -0.157, 0.133, 0.069, 0.042, gold, Fx.chrome);
  }
  for (const d of [-1, 1]) {
    k.box(d * 0.117, 0.621, 0.209, 0.065, 0.146, 0.025, ice);
    k.rod([0.208 * d, 0.568, 0.021], [0.257 * d, 0.347, -0.193], 0.082, navy, Fx.rubber, 8, 0.062);
    k.rod([0.257 * d, 0.347, -0.193], [0.14 * d, 0.323, -0.471], 0.068, navy, Fx.rubber, 8, 0.047);
    k.oval(0.141 * d, 0.324, -0.462, 0.135, 0.135, 0.181, color, Fx.paint, 8, 6);
    k.rod([0.14 * d, 0.323, -0.48], [0.164 * d, 0.074, -1.061], 0.012, 0xd57d2d, Fx.paint, 5);
  }
  k.local(0, -0.727, -0.053, 0, () => face(k, dice(468 + id * 71), color, 0x342330, id === 2, false, "stand"));
  k.oval(0, 0.988, -0.051, 0.461, 0.292, 0.442, id ? ice : 0x22bbb1, Fx.lacquer, 16, 10, 0.187, 0, 0, 0.731);
  k.oval(0, 0.973, -0.057, 0.471, 0.054, 0.457, gold, Fx.lacquer, 16, 7, 0.187, 0, 0, 0.731);
  k.oval(0, 0.926, -0.233, 0.435, 0.049, 0.315, id ? c : navy, Fx.lacquer, 13, 6, 0.108);
}

function craft(s: Scenery, group: T.Group, id: number) {
  const k = new Kit(),
    c = sailColors[id],
    root = new T.Group();
  root.rotation.order = "YXZ";
  group.add(root);
  const mesh = () => {
    const m = k.mesh(s.view.material);
    root.add(m);
    return m;
  };
  floats(k, c);
  mesh();
  mainsail(k, id, c);
  const sail = mesh();
  sail.position.z = spar;
  foresail(k, c);
  const jib = mesh();
  crew(k, c, id);
  const sailor = mesh();
  sailor.rotation.order = "YXZ";
  k.rod([0, 0, 0], [0, 1, 0], 0.014, gold, Fx.paint, 6);
  const sheet = mesh();
  sheet.position.set(0, 0.804, 1.724);
  const up = new T.Vector3(0, 1, 0),
    at = new T.Vector3();
  return (boat: Dinghy, time: number, visible: boolean) => {
    const { x, z, yaw, heel, swing, tack, power, boom } = boat;
    root.visible = visible;
    if (!visible) return;
    const puff = boat.changing * 0.128 + 0.042 * boat.gust;
    const flap = puff * sin(23.74 * time + id * 2.271);
    const angle = boom + flap;
    const wash = swell(x, z, time);
    root.position.set(x, waterLevel + wash * 0.836 + 0.088 * power, z);
    root.rotation.set(
      0.024 * sin(3.437 * time + id * 0.727) + power * 0.029,
      -yaw,
      heel + 0.016 * cos(3.031 * time + id),
      "YXZ",
    );
    sail.rotation.y = angle;
    sail.scale.x = tack * (0.624 + 0.46 * power + flap);
    jib.scale.x = tack * (0.581 + 0.387 * power - 0.673 * flap);
    const seat = tack * (0.648 + 0.563 * abs(swing)) * min(1, 0.41 + abs(boom) * 2.174);
    sailor.position.set(-seat, 0.761 - 0.081 * abs(swing), 1.023 + 0.067 * cos(time * 2.441));
    sailor.rotation.set(0.064 + 0.043 * power, -seat * 1.141, seat * 0.118 + 0.107 * swing - 0.103 * boat.turn, "YXZ");
    at.set(sin(angle) * 2.609, foot + 0.312, spar + cos(angle) * 2.609).sub(sheet.position);
    sheet.scale.y = at.length();
    sheet.quaternion.setFromUnitVectors(up, at.normalize());
  };
}

function float(k: Kit, c: number, finish: boolean) {
  k.post(0, -0.267, 0, 1.159, 0.696, navy, Fx.rubber, 16, 1.088);
  k.post(0, 0.382, 0, 1.077, 0.216, c, Fx.lacquer, 16, 0.849);
  k.post(0, 0.594, 0, 0.859, 0.686, ice, Fx.lacquer, 15, 0.612);
  k.post(0, 1.242, 0, 0.647, 1.398, c, Fx.lacquer, 15, 0.258);
  k.post(0, 2.642, 0, 0.108, 3.461, navy, Fx.paint, 8);
  k.post(0, 5.969, 0, 0.277, 0.517, c, Fx.lamp, 9);
  k.post(0, 6.486, 0, 0.262, 0.138, ice, Fx.chrome, 8, 0.047);
  for (const y of [0.603, 1.21, 2.382]) k.post(0, y, 0, 1.177 - y * 0.353, 0.116, ice, Fx.lamp, 16);
  for (let j = 0; j < 14; j++) {
    const a = (TAU * j) / 14;
    k.oval(sin(a) * 1.01, 0.449, cos(a) * 1.011, 0.159, 0.177, 0.181, c, Fx.lamp, 6, 4);
  }
  const n = finish ? 6 : 1,
    m = finish ? 4 : 1;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const x = ((i + 0.5) / n) * 2.784;
      const y = 4.287 + ((j + 0.5) / m) * 1.574;
      k.box(x, y, 0, 2.799 / n, 1.582 / m, 0.049, finish ? ((i + j) % 2 === 1 ? ice : navy) : c, Fx.silk);
    }
  if (!finish)
    for (const d of [-1, 1]) {
      k.rod([0.78, 5.121, d * 0.034], [1.841, 5.517, d * 0.034], 0.123, ice, Fx.white, 7);
      k.rod([0.78, 5.121, d * 0.034], [1.841, 4.704, d * 0.034], 0.123, ice, Fx.white, 7);
    }
}
function course(s: Scenery, root: T.Group) {
  const k = new Kit();
  const gates = marks.map((m, i) => {
    return [m.red, m.green].map((p, j) => {
      const c = j === 0 ? vermilion : emerald;
      float(k, c, i === marks.length - 1);
      const buoy = k.mesh(s.view.material);
      buoy.position.set(p.x, waterLevel, p.z);
      buoy.rotation.order = "YXZ";
      buoy.rotation.y = -m.bearing + (j ? PI : 0);
      root.add(buoy);
      return buoy;
    });
  });
  const ring = new T.Mesh(
    new T.RingGeometry(1.518, 2.122, 32),
    new T.MeshBasicMaterial({ color: gold, transparent: true, opacity: 0.743, depthWrite: false, side: T.DoubleSide }),
  );
  const other = ring.clone();
  ring.rotation.x = other.rotation.x = -PI * 0.5;
  root.add(ring, other);
  const glow = () =>
    new T.Mesh(
      new T.PlaneGeometry(1.121, 34),
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        side: T.DoubleSide,
        uniforms: { color: { value: new T.Color(1, 0.719, 0.274) } },
        vertexShader: `varying vec2 at;
    void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec2 at;
    uniform vec3 color;
    void main(){
      float d=1.-abs(at.x*2.-1.);
      gl_FragColor=vec4(color,min(.81,d*d*.991)*pow(1.-at.y,1.81));
    }`,
      }),
    );
  const beams = [glow(), glow()];
  root.add(...beams);
  const v = s.view.camera.position;
  return (t: number, current: number, quiet: boolean) => {
    const mark = marks[current];
    for (let i = 0; i < gates.length; i++)
      for (const b of gates[i]) {
        const p = b.position;
        b.visible = hypot(v.x - p.x, v.z - p.z) < 431;
        if (!b.visible) continue;
        p.y = waterLevel + swell(p.x, p.z, t) - 0.016;
        b.rotation.x = 0.049 * sin(1.64 * t + p.z);
        b.rotation.z = 0.042 * sin(1.58 * t + p.x);
      }
    for (const [i, b] of beams.entries()) {
      const ripple = i === 0 ? ring : other;
      b.visible = ripple.visible = !!mark && !quiet;
      if (!b.visible) continue;
      const p = i === 0 ? mark.red : mark.green;
      const d = abs((v.x - mark.x) * mark.dz - (v.z - mark.z) * mark.dx);
      b.position.set(p.x, waterLevel + 17, p.z);
      b.rotation.y = Math.atan2(v.x - p.x, v.z - p.z);
      b.scale.x = min(5, max(1.217, d * 0.024));
      ripple.position.set(p.x, waterLevel + 0.193, p.z);
      ripple.scale.setScalar(1.254 + (sin(t * 4.441) + 1) * 0.267);
    }
  };
}
function spray(s: Scenery, root: T.Group) {
  const geom = new T.BufferGeometry();
  const count = 128;
  const vertices = new Float32Array(3 * count);
  const pos = new T.BufferAttribute(vertices, 3).setUsage(T.DynamicDrawUsage);
  geom.setAttribute("position", pos);
  const foam = new T.Points(
    geom,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { height: { value: 1 } },
      vertexShader: `uniform float height;
    void main(){
      vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position=p;
      gl_PointSize=clamp(.056*height/p.w,1.,12.);
    }`,
      fragmentShader: `void main(){
      float d=length(gl_PointCoord-.5);
      gl_FragColor=vec4(.73,.95,1.,(1.-smoothstep(.19,.5,d))*.77);
    }`,
    }),
  );
  foam.frustumCulled = false;
  root.add(foam);
  const r = dice(115772);
  const times = Array.from({ length: count }, () => ({ v: r(), k: r(), angle: r() }));
  return (b: Dinghy, t: number, enabled: boolean) => {
    foam.visible = enabled && b.speed > 1.944;
    if (!foam.visible) return;
    const v = min(1.27, b.speed * 0.098);
    foam.material.uniforms.height.value = s.view.renderer.domElement.height;
    const c = cos(b.yaw),
      q = sin(b.yaw);
    for (const [i, drop] of times.entries()) {
      const u = (t * (1.379 + drop.v * 0.617) + drop.angle) % 1,
        sign = i % 2 ? -1 : 1;
      const x = sign * (1.404 + v * (0.211 + drop.k) * u * 1.171);
      const z = -1.691 + (drop.v - 0.5) * 0.591 + u * b.speed * 0.597;
      vertices[i * 3] = b.x + x * c - z * q;
      vertices[i * 3 + 1] = waterLevel + 0.077 + v * (0.156 + 0.784 * drop.v) * 4 * u * (1 - u);
      vertices[i * 3 + 2] = b.z + x * q + z * c;
    }
    pos.needsUpdate = true;
  };
}

export function catamarans(s: Scenery) {
  const root = new T.Group();
  root.visible = false;
  s.view.scene.add(root);
  const boats = sailColors.map((_, i) => craft(s, root, i));
  const buoys = course(s, root);
  const water = spray(s, root);
  return (sim: Simulation, t: number, photo: boolean, actor: boolean) => {
    root.visible = sim.sailing;
    if (!root.visible) return;
    const q = sim.regatta;
    for (const [i, boat] of q.boats.entries()) boats[i](boat, t, i !== 0 || actor);
    buoys(t, q.player.count, photo);
    water(q.player, t, actor);
  };
}
