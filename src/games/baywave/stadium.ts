import * as T from "three";
import { person } from "./life";
import { Fx, Kit, type V } from "./kit";
import { TAU, ballpark, dice, smooth, clamp, mix, type Point } from "./map";
import { bench, cream, iron, vending, type Scenery } from "./scenery";

const blue = 0x20618b,
  navy = 0x203652,
  teal = 0x196c71,
  white = 0xfff5dc,
  red = 0xca4137,
  concrete = 0xb7b4b5;
const { x: cx, z: cz } = ballpark;
const sections = 56,
  step = TAU / sections;
const home = 42.79;
function grass(k: Kit) {
  for (let i = -10; i <= 10; i++) {
    const hw = Math.sqrt(76 ** 2 - (7 * i) ** 2);
    k.flat(0, 0.024, i * 7, 2 * hw + 11, 7.04, i % 2 === 0 ? 0x39864d : 0x4c934b, Fx.grass);
  }
  const clay = 0xc98150;
  const disk = (x: number, z: number, r: number, h: number, tint: number) => {
    for (let i = 0; i < 48; i++) {
      const a = (i * TAU) / 48,
        b = ((i + 1) * TAU) / 48;
      k.tri(
        [x, h, z],
        [x + r * Math.cos(b), h, z + r * Math.sin(b)],
        [x + r * Math.cos(a), h, z + r * Math.sin(a)],
        tint,
      );
    }
  };
  k.local(0, 0, home - 19.403, Math.PI / 4, () => {
    k.flat(0, 0.041, 0, 31.818, 31.818, clay);
    k.flat(0, 0.053, 0, 24.233, 24.233, 0x589952, Fx.grass);
  });
  for (const side of [-1, 1]) {
    k.local(0, 0.047, home, (side * Math.PI) / 4, () => {
      k.flat(0, 0.013, -46.332, 0.138, 94.2, white);
      k.flat(side * 1.235, 0.013, -13.25, 0.089, 26.76, white);
      k.post(0, 0, -93.621, 0.196, 23.1, 0xffcd33, Fx.lamp);
    });
    disk(side * 19.403, home - 19.403, 3.614, 0.073, clay);
    k.box(side * 19.403, 0.128, home - 19.403, 0.636, 0.121, 0.636, white, Fx.paint, 0, Math.PI / 4);
  }
  disk(0, home - 38.806, 3.69, 0.074, clay);
  disk(0, home, 6.529, 0.048, clay);
  disk(0, home - 18.432, 3.096, 0.072, clay);
  k.box(0, 0.129, home - 38.806, 0.624, 0.123, 0.62, white, Fx.paint, 0, Math.PI / 4);
  k.box(0, 0.106, home - 18.43, 0.87, 0.066, 0.25, white);
  k.box(0, 0.091, home, 0.527, 0.089, 0.53, white, Fx.paint, 0, Math.PI / 4);
  for (const side of [-1, 1]) {
    for (const d of [-1, 1]) {
      k.flat(side * 1.063, 0.071, home + d * 1.322, 1.364, 0.058, white);
      k.flat(side * 1.063 + d * 0.681, 0.071, home, 0.063, 2.68, white);
    }
  }
}
function terrace(s: Scenery, k: Kit, i: number) {
  const gate = i % 14 === 0;
  const angle = step * i;
  const sign = Fx.island + (i % 2 ? 14 : 12);
  const point = (side: number, y: number, r: number): V => [Math.tan(step / 2) * r * side, y, r];
  const span = (r: number) => Math.tan(step / 2) * r * 2;
  const strip = (r: number, h: number, d: number, y: number, c: number, fx = Fx.paint) => {
    k.quad(point(-1, h, r), point(1, h, r), point(1, y, d), point(-1, y, d), c, fx);
  };
  const a = Math.sin(angle),
    b = Math.cos(angle);
  const wall = (r: number) => {
    for (let j = -2; j <= 2; j++) {
      const u = (j * span(r)) / 5;
      s.city.solid(cx + a * r + b * u, cz + b * r - a * u, 2.031, 2.044, r > 90 ? 23 : 6.785);
    }
  };
  k.local(0, 0, 0, angle, () => {
    if (!gate) {
      strip(75, 6.413, 75, 0, teal, Fx.panel);
      k.local(0, 2.788, 74.83, Math.PI, () =>
        k.front(0, 0, 0, 7.412, 2.891, white, i % 3 === 0 ? sign : Fx.sign + ((i * 3) % 24)),
      );
      k.front(0, 11.63, 102.154, span(102.2) + 0.097, 23.34, 0x974137, Fx.brick);
      k.front(0, 14.76, 102.298, 10.334, 6.227, 0xcac8bd, Fx.window + 19, 2);
      k.front(0, 5.495, 102.344, 7.196, 7.152, blue, Fx.panel);
      k.front(0, 5.57, 102.397, 6.617, 6.091, 0x374865, Fx.glass);
      if (i % 3 === 1) k.front(0, 5.721, 102.448, 5.519, 2.837, white, sign);
      k.box(0, 9.312, 102.219, 11.863, 0.547, 2.335, white);
      k.box(0, 8.931, 103.036, 8.074, 0.152, 0.34, 0xffb460, Fx.lamp);
      wall(75.317);
      wall(101.972);
    } else {
      k.box(0, 14.96, 102.179, 11.712, 16.985, 0.72, navy);
      k.box(0, 11.968, 103.146, 28.741, 8.138, 3.637, navy);
      k.front(0, 12.331, 105.021, 27.121, 7.328, white, Fx.island + 12);
      k.box(0, 7.997, 103.177, 30.081, 0.462, 4.021, red);
      k.box(0, 7.662, 105.219, 28.663, 0.281, 0.248, 0xffb659, Fx.neon);
      k.box(0, 6.14, 88.498, 11.462, 0.48, 27.012, iron);
      k.front(0, 6.928, 102.572, 8.822, 1.835, white, Fx.island + 15);
      k.flat(0, 0.098, 89.092, 8.533, 28.336, 0xbb8664, Fx.concrete);
      for (const u of [-1, 1]) {
        k.box(u * 4.483, 3.438, 88.468, 0.574, 7.276, 27.046, blue, Fx.panel);
        k.box(u * 4.162, 1.67, 88.462, 0.096, 0.313, 27.121, red, Fx.lamp);
        k.box(u * 4.168, 5.652, 88.54, 0.139, 0.111, 27.037, cream, Fx.neon);
        s.city.solid(
          cx + a * 88.415 + u * b * 4.436,
          cz + b * 88.415 - u * a * 4.436,
          Math.abs(a) > 0.5 ? 27.22 : 0.471,
          Math.abs(a) > 0.5 ? 0.471 : 27.22,
          6.734,
        );
      }
      for (let j = 0; j < 6; j++) {
        k.box(0, 5.796, 77.721 + j * 4.517, 4.685, 0.091, 0.55, ice, Fx.neon);
        s.view.lamps.lamp(cx + a * (79 + j * 4.361), cz + b * (79 + j * 4.361), 9.531, 0xff9768, 0.947);
      }
    }
    k.box(0, 6.418, 75, span(75) + 0.053, 0.33, 0.422, 0xffcb34, Fx.lamp);
    k.box(5.721, 12.28, 101.971, 0.816, 24.59, 1.367, concrete);
    k.box(0, 22.376, 101.99, 11.751, 2.224, 1.144, blue);
    k.box(0, 22.449, 102.627, 11.751, 0.213, 0.209, 0x46fff2, Fx.neon);
    const color = i % 4 < 2 ? 0x1a7b90 : 0x326d9e;
    for (let j = 0; j < 20; j++) {
      const z = 75.131 + 1.341 * j,
        y = 6.57 + j * 0.791;
      strip(z + 1.348, y, z, y, color);
      strip(z + 1.348, y + 0.814, z + 1.348, y, j % 6 === 4 ? white : navy);
    }
    strip(102.157, 22.046, 102.157, 24.3, concrete);
    if ((i % 14 > 1 && i % 14 < 13) || i === 0 || i === 1 || i === 55) {
      strip(103.083, 26.618, 82.391, 29.768, white, Fx.panel);
      strip(82.391, 29.526, 103.083, 26.382, concrete, Fx.panel);
      k.box(0, 29.51, 82.382, span(82.39), 0.669, 0.758, navy);
      k.box(0, 29.176, 81.977, span(82.37), 0.157, 0.152, ice, Fx.lamp);
      k.rod([0, 21.446, 102.5], [0, 29.387, 82.52], 0.274, iron);
      k.post(0, 20.931, 101.527, 0.314, 5.917, white);
    }
    if (i % 7 === 3) {
      k.post(0, 21.785, 101.341, 0.436, 21.189, iron);
      k.box(0, 44.373, 101.165, 12.29, 4.711, 0.768, iron);
      for (let u = -4; u <= 4; u++)
        for (let l = 0; l < 3; l++) {
          k.box(u * 1.31, 43.137 + 1.318 * l, 100.696, 1.127, 1.121, 0.261, ice, Fx.lamp);
        }
      s.view.lamps.lamp(cx + a * 51.127, cz + b * 51.127, 54.23, 0xffeff1, 1.317);
      s.view.lamps.lamp(cx + a * 93.1, cz + b * 93.1, 42, 0xafd8ff, 1.463);
    }
  });
}
const ice = 0xc6eeff;

function fans(s: Scenery) {
  const rng = dice(28348),
    data: number[] = [];
  for (let section = 0; section < sections; section++) {
    for (let j = 0; j < 20; j++) {
      const seats = 9 + Math.floor(j / 8);
      for (let u = 0; u < seats; u++) {
        if (rng() < 0.144) continue;
        const a = (section - 0.443 + (0.886 * (u + 0.51)) / seats) * step;
        const r = 75.722 + j * 1.341;
        data.push(cx + Math.sin(a) * r, 7.234 + j * 0.791, cz + r * Math.cos(a), rng(), rng(), rng());
      }
    }
  }
  return audience(s, data, cx, cz, 354);
}
export function audience(s: Scenery, data: number[], cx: number, cz: number, radius: number, race = false) {
  const g = new T.BufferGeometry();
  const attr = new T.InterleavedBuffer(new Float32Array(data), 6);
  g.setAttribute("position", new T.InterleavedBufferAttribute(attr, 3, 0));
  g.setAttribute("traits", new T.InterleavedBufferAttribute(attr, 3, 3));
  const uniforms = {
    t: { value: 0 },
    focus: { value: new T.Vector2() },
    pixel: { value: 800 },
    dark: s.view.light.dark,
  };
  const m = new T.ShaderMaterial({
    uniforms,
    vertexShader: `
      attribute vec3 traits;
      uniform float t,pixel;
      uniform vec2 focus;
      varying vec3 clothes;
      varying float wave;
      void main(){
        clothes=traits;
        float dt=mod(t+6.271,8.);
        float rise=(1.-exp(-dt*4.))*(1.-smoothstep(1.37,3.6,dt));
        ${race ? "rise=.123+.261*rise+.57*(1.-smoothstep(15.,82.,distance(position.xz,focus)));" : ""}
        wave=rise*(.68+.317*sin(t*9.1+traits.y*32.));
        vec3 p=position;
        p.y+=wave*(.43+traits.x*.273)+.079*sin(t*3.741+traits.z*91.);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(pixel*.806*projectionMatrix[1][1]/max(.01,-eye.z),1.,172.);
        gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader: `
      varying vec3 clothes;
      varying float wave;
      uniform float dark;
      void main(){
        vec2 q=gl_PointCoord-vec2(.5,.52);
        float torso=length(q*vec2(4.91,2.531));
        vec2 head=(q+vec2(0.,.249))*vec2(8.1,7.);
        float color=clothes.r;
        vec3 c=color<.27?vec3(.117,.467,.678):color<.38?vec3(1.,.322,.19):color<.62?vec3(.924,.932,.944):color<.72?vec3(.98,.725,.196):vec3(.055,.251,.461);
        vec3 face=mix(vec3(.594,.306,.214),vec3(.996,.792,.627),clothes.g);
        if(length(head)<1.)c=head.y<-.17?(clothes.b>.47?c:vec3(.136,.107,.181)):face;
        else if(torso>1.){
          vec2 arm=vec2(abs(q.x)-.135,q.y+.093);
          vec2 axis=vec2(.171,.327-wave*.733);
          float reach=clamp(dot(arm,axis)/dot(axis,axis),0.,1.);
          if(length(arm-axis*reach)>.047)discard;
          if(reach>.64)c=face;
        }
        gl_FragColor=vec4(c*(.425+.277*clothes.g+.109*wave-.113*dark),1.);
      }`,
  });
  const stands = new T.Points(g, m);
  s.view.scene.add(stands);
  return (t: number, p: Point) => {
    stands.visible = (p.x - cx) ** 2 + (p.z - cz) ** 2 < radius ** 2;
    uniforms.focus.value.set(p.x, p.z);
    uniforms.t.value = t;
    uniforms.pixel.value = s.view.renderer.domElement.height;
  };
}
function player(k: Kit, color: number, number: number, cap: boolean) {
  const skin = number % 3 ? 0xefac77 : 0xb47453;
  k.oval(0, 1.118, 0, 0.567, 0.681, 0.437, color, Fx.paint, 10, 7, 0, 0, 0, 0.591);
  k.post(0, 1.387, 0, 0.087, 0.126, skin);
  k.oval(0, 1.634, -0.016, 0.454, 0.484, 0.43, skin, Fx.paint, 10, 8);
  k.oval(0, 1.736, 0.026, 0.454, 0.362, 0.455, iron, Fx.paint, 11, 7);
  k.oval(0, 1.807, 0, 0.489, 0.247, 0.484, color, Fx.paint, 10, 6, 0, 0, 0, 0.71);
  k.oval(0, 1.779, -0.259, 0.434, 0.061, 0.349, color, Fx.paint, 9, 4);
  k.box(0, 1.842, -0.241, 0.111, 0.093, 0.024, white);
  k.box(0, 1.18, -0.202, 0.043, 0.497, 0.041, white);
  k.post(0, 0.899, 0, 0.243, 0.066, iron);
  for (const j of [-1, 1]) {
    k.oval(0.089 * j, 1.637, -0.213, 0.043, 0.063, 0.035, iron, Fx.paint, 6, 4);
    k.box(0.059 * j, 1.182, 0.215, 0.047, 0.248, 0.018, white);
    const foot = j * (cap ? 0.2 : 0.145);
    k.rod([0.134 * j, 0.907, 0], [foot, 0.246, 0.102 * j], 0.149, cream, Fx.paint, 7, 0.086);
    k.post(foot, 0.121, 0.102 * j, 0.092, 0.251, color);
    k.oval(foot, 0.107, 0.102 * j - 0.078, 0.184, 0.186, 0.358, iron, Fx.paint, 7, 4);
    if (!cap) {
      k.rod([0.223 * j, 1.36, 0], [0.327 * j, 0.996, -0.15], 0.103, color);
      k.rod([0.327 * j, 0.996, -0.15], [0.216 * j, 1.111, -0.436], 0.066, skin);
      k.oval(0.207 * j, 1.096, -0.431, 0.203, 0.257, 0.147, 0x954628, Fx.paint, 7, 4);
    }
  }
}
function match(s: Scenery) {
  const group = new T.Group();
  group.position.set(cx, 0.081, cz);
  s.view.scene.add(group);
  const k = new Kit();
  player(k, red, 5, true);
  const hitter = s.view.mesh(k, group);
  hitter.position.set(-0.937, 0, home);
  k.rod([0, 0, 0], [0, 0.162, -0.898], 0.024, 0xc79254, Fx.paint, 8, 0.064);
  k.rod([0, 0.162, -0.89], [0, 0.188, -1.06], 0.064, cream, Fx.paint, 8, 0.048);
  const swing = s.view.mesh(k, group);
  player(k, blue, 18, true);
  const pitcher = s.view.mesh(k, group);
  pitcher.position.set(0.086, 0, home - 18.43);
  const arms = () => {
    k.post(0, 0, 0, 0.096, 1, 0xe9a465, Fx.paint, 7, 0.061);
    const part = s.view.mesh(k, group);
    k.oval(0, 0, 0, 0.151, 0.167, 0.159, cream, Fx.paint, 7, 4);
    const hand = s.view.mesh(k, group);
    const v = new T.Vector3(),
      up = new T.Vector3(0, 1, 0);
    return (a: V, b: V) => {
      part.position.set(...a);
      hand.position.set(...b);
      v.subVectors(hand.position, part.position);
      part.scale.y = v.length();
      part.quaternion.setFromUnitVectors(up, v.normalize());
    };
  };
  const a = arms(),
    b = arms(),
    c = arms(),
    d = arms();
  k.oval(0, 0, 0, 0.173, 0.173, 0.173, 0xfff4df, Fx.lamp, 8, 6);
  const ball = s.view.mesh(k, group);
  return (time: number, p: Point) => {
    group.visible = (p.x - cx) ** 2 + (p.z - cz) ** 2 < 158 ** 2;
    if (!group.visible) return;
    const v = time % 8;
    const ready = smooth(0.116, 0.773, v) * smooth(1.271, 0.881, v);
    const arm = smooth(0.713, 0.948, v) * smooth(1.352, 1.122, v);
    const y = 1.133 + 0.753 * ready + 0.262 * arm,
      z = home - 18.43;
    pitcher.rotation.y = Math.PI + 0.581 * ready - 1.103 * arm;
    const hand: V = [0.174 + 0.341 * ready, y, z + 0.274 + 0.323 * arm - 0.797 * ready];
    c([0.314, 1.324, z], hand);
    d([-0.114, 1.328, z], [-0.36, 1.19 + 0.33 * ready, z + 0.373]);
    const follow = smooth(1.219, 1.687, v) * smooth(3.171, 1.937, v);
    const contact = smooth(1.246, 1.592, v) * smooth(3.016, 2.037, v);
    const angle = 0.388 - 3.589 * contact;
    const chin = 0.643 * (1 - smooth(0.782, 1.418, v) * smooth(1.939, 1.44, v));
    const grip: V = [-0.698 + 0.207 * Math.sin(-angle), 1.019 + 0.286 * chin, home + 0.216 * Math.cos(angle)];
    hitter.rotation.y = -0.461 - 1.973 * follow;
    swing.position.set(...grip);
    swing.rotation.set(chin, angle, 0, "YXZ");
    a([-0.909, 1.326, home - 0.216], grip);
    b([-0.946, 1.328, home + 0.216], [grip[0] - 0.042, grip[1] + 0.084, grip[2]]);
    ball.visible = v < 5.095;
    if (v < 0.974) ball.position.set(...hand);
    else if (v < 1.427) {
      const u = clamp((v - 0.974) / 0.453);
      ball.position.set(mix(0.432, 0, u), mix(2.013, 1.173, u) + 1.007 * u * (1 - u), mix(z + 0.117, home - 0.149, u));
    } else {
      const t = v - 1.427;
      ball.position.set(13.376 * t, 1.173 + 20.038 * t - 4.905 * t * t, home - 0.149 - 31.18 * t);
    }
  };
}

function score(k: Kit) {
  for (const d of [-1, 1]) {
    k.post(12.7 * d, 13.74, -88.614, 0.57, 21.9, iron);
    k.post(12.7 * d, 34.79, -88.614, 0.161, 5.4, ice);
    k.front(12.7 * d + 2.317, 38.868, -88.614, 4.641, 2.71, d === 1 ? red : blue, Fx.flag);
    k.box(d * 15.483, 25.324, -87.931, 0.472, 12.338, 0.464, teal, Fx.lamp);
    k.box(0, 25.342 + d * 6.117, -87.961, 31.38, 0.532, 0.394, red, Fx.lamp);
  }
  k.box(0, 25.336, -88.416, 31.51, 12.513, 1.134, navy);
  k.front(0, 25.324, -87.816, 29.857, 11.164, white, Fx.island + 13);
  k.front(0, 33.482, -88.281, 16.41, 3.76, white, Fx.island + 14);
  k.box(0, 33.484, -88.529, 17.14, 4.197, 0.354, blue);
}
function ticketOffice(s: Scenery, k: Kit, i: number) {
  const a = (i * Math.PI) / 2,
    c = Math.cos(a),
    b = Math.sin(a);
  const along = i % 2 ? 115.25 : 109.24;
  k.local(0, 0, 0, a, () => {
    k.flat(0, 0.017, (along + 104) * 0.5, 47, along - 95, 0xc7ac95, Fx.tile);
    for (const u of [-1, 1]) {
      const x = u * 12.98,
        z = along;
      const px = cx + c * x + b * z,
        pz = cz - b * x + c * z;
      k.box(x, 1.725, z, 5.449, 3.438, 3.323, navy, Fx.panel);
      k.box(x, 3.631, z, 6.458, 0.461, 4.108, u === 1 ? blue : red);
      k.front(x, 1.957, z + 1.691, 4.867, 1.453, 0x96a5be, Fx.glass);
      k.box(x, 1.231, z + 1.832, 5.34, 0.139, 0.487, white);
      k.front(x, 3.02, z + 1.701, 4.73, 0.627, white, Fx.island + 15);
      for (let j = -2; j <= 2; j++) {
        k.box(x + j * 1.223, 1.956, z + 1.736, 0.086, 1.613, 0.094, cream);
      }
      k.box(x, 3.345, z + 1.924, 5.891, 0.095, 0.184, cream, Fx.neon);
      s.city.solid(px, pz, i % 2 ? 3.447 : 5.558, i % 2 ? 5.558 : 3.447, 3.878);
      s.view.lamps.lamp(px + 2.5 * b, pz + 2.5 * c, 15.2, 0xffcc8d, 1.31);
      k.post(u * 8.441, 0, z, 0.094, 7.993, iron);
      k.front(u * 8.441 + 1.424, 6.173, z, 2.847, 3.3, white, Fx.island + 14);
      k.local(u * 8.441 + 1.424, 6.173, z - 0.022, Math.PI, () =>
        k.front(0, 0, 0, 2.847, 3.3, u === 1 ? blue : red, Fx.flag),
      );
      s.detail(px, pz, 124, (k) => {
        k.local(px, 0, pz, a, () => {
          vending(k, u * 3.59, 0, 1.21, 0, u > 0);
          bench(k, u * 6.125, 0, 1.241);
          k.local(-0.622, 0.026, 2.631, 0.149, () => person(k, 9032 + i * 7 + u, "stand"));
          k.local(1.891, 0.026, 3.572, 0.273, () => person(k, 3472 + i * 17 + u, "stand"));
          for (let j = -2; j <= 2; j++) {
            k.post(j * 1.223, 0, 2.885, 0.058, 0.817, iron);
            k.oval(j * 1.223, 0.867, 2.885, 0.185, 0.181, 0.185, white, Fx.paint, 6, 4);
          }
        });
      });
    }
  });
}
export function stadium(s: Scenery) {
  const k = s.kit;
  k.local(cx, 0, cz, 0, () => {
    grass(k);
    for (let i = 0; i < sections; i++) terrace(s, k, i);
    for (let i = 0; i < 4; i++) ticketOffice(s, k, i);
    score(k);
  });
  s.flush(711);
  s.detail(cx, cz, 203, (k) => {
    k.local(cx, 0.079, cz, 0, () => {
      const guards = [
        [-21.92, 19.23],
        [-12.743, -0.317],
        [14.394, 2.643],
        [23.53, 18.584],
        [-40.284, -21.622],
        [2.689, -48.739],
        [39.695, -25.264],
      ];
      guards.forEach(([x, z], i) => {
        k.local(x, 0, z, Math.atan2(x, z - home), () => player(k, blue, i + 3, false));
      });
      k.local(0.019, 0, home + 1.341, 0, () => {
        for (const side of [-1, 1]) {
          k.rod([0.14 * side, 0.466, 0.064], [0.339 * side, 0.377, -0.171], 0.141, white);
          k.rod([0.339 * side, 0.377, -0.171], [0.312 * side, 0.109, 0.034], 0.09, navy);
          k.oval(0.305 * side, 0.072, -0.069, 0.207, 0.15, 0.378, iron);
          k.rod([0.21 * side, 0.838, 0], [0.226 * side, 0.643, -0.337], 0.093, blue);
          k.rod([0.226 * side, 0.643, -0.337], [0, 0.781, -0.451], 0.071, 0xcb7351);
        }
        k.oval(0, 0.67, 0, 0.624, 0.664, 0.482, navy);
        k.oval(0, 0.786, -0.471, 0.307, 0.384, 0.211, 0xd88b44);
        k.oval(0, 1.194, -0.069, 0.486, 0.474, 0.469, blue);
        k.oval(0, 1.167, -0.211, 0.419, 0.391, 0.197, iron);
        for (let i = 0; i < 4; i++) k.box(0, 1.051 + i * 0.074, -0.307, 0.384, 0.016, 0.021, white);
      });
    });
  });
  s.view.lamps.lamp(cx, cz, 71, 0xffecd2, 1.44);
  s.view.lamps.lamp(cx, cz + 37, 32.78, 0xffeee1, 1.11);
  const audience = fans(s),
    play = match(s);
  return (t: number, p: Point) => {
    audience(t, p);
    play(t, p);
  };
}
