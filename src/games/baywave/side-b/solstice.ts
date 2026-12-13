import { SphereGeometry, ShaderMaterial, AdditiveBlending } from "three";
import { TAU, dist, wrap } from "../map";
import type { Kit } from "../kit";
import { Stage, Ink, pose, fade, weather, cable } from "./stage";
import { ink, ivory, butter, red, watch, placard } from "./relics";
import { mail, gold } from "./postage";
import { mailbox, badge } from "./mailbox";
import { shower } from "./weather";
import { town } from "./diorama";

const { sin, cos, PI, abs, atan2, min, floor } = Math;
const deep = 0x11324d,
  scarf = 0xb52536,
  fir = 0x194c55,
  snow = 0xd5e7f5,
  cap = 0xdf4336,
  tea = 0x87402a,
  cherry = 0xf81d31,
  cloak = 0x2e213d,
  ember = 0xfe8042;
const shade = mail[2].color;

function rabbit(k: Kit) {
  k.oval(0, 0.391, 0, 2, 0.971, 1.299, snow, Ink.porcelain, 19, 11, 0, 0, 0, 0.837);
  k.oval(0.906, 0.618, 0, 0.337, 0.364, 0.348, ivory, Ink.porcelain, 11, 8);
  for (const d of [-1, 1]) {
    k.oval(-0.761, 0.637, 0.327 * d, 0.163, 0.163, 0.169, cherry, Ink.lacquer, 11, 6);
    k.oval(-0.156, 0.912, 0.233 * d, 1.141, 0.114, 0.381, fir, Ink.lacquer, 12, 6, -0.118, 0.17 * d, 0.216);
    k.rod([-0.539, 0.847, d * 0.237], [0.381, 1.067, d * 0.184], 0.023, 0x648447);
  }
}

export function snowfolk(s: Stage, inside = false, item = 2) {
  const locations = inside
    ? [
        [-56, 8, 19],
        [63, -29, 26],
        [-38, -69, 25],
        [19, 69, 17],
        [6, -73, 12],
      ]
    : [
        [-11, -4, 3.271],
        [11, -12, 4.422],
        [-7, -37, 8.811],
        [17, 17, 2.341],
        [-23, 28, 5.911],
        [-27, -21, 6.3],
        [39, 1, 7.834],
        [33, -36, 6.714],
        [9, 50, 11.73],
      ];
  for (const [i, [x, z, size]] of locations.entries()) {
    const root = s.group(x, inside ? -size * 0.27 : -0.177, z, atan2(-x, -z));
    root.scale.setScalar(size);
    if (!inside) s.post(x, z, 1.211 * size);
    s.draw(
      0,
      0,
      0,
      (k) => {
        k.oval(0, 1.016, 0, 2.571, 2.417, 2.438, snow, Ink.porcelain, 32, 21, 0, 0, 0, 0.914);
        for (let j = 0; j < 3; j++) {
          const y = 0.644 + j * 0.387;
          k.oval(0, y, 1.218 - 0.054 * abs(j - 1), 0.169, 0.184, 0.097, ink, Ink.shine);
        }
        for (const d of [-1, 1]) {
          k.rod([d * 0.917, 1.621, 0.13], [d * 2.026, 1.951, 0.083], 0.061, tea, Ink.bark);
          k.rod([d * 2.026, 1.951, 0.083], [d * 2.286, 2.317, 0], 0.046, tea, Ink.bark, 6, 0.026);
          k.rod([d * 2.026, 1.951, 0.083], [d * 2.564, 2.071, -0.117], 0.044, tea, Ink.bark, 6, 0.028);
        }
        k.oval(0, 1.929, 0, 1.972, 0.581, 1.942, i % 2 ? scarf : deep, Ink.pattern, 31, 12, 0, 0, 0.029, 0.717);
        k.oval(
          -0.718,
          1.519,
          0.836,
          0.346,
          1.344,
          0.179,
          i % 2 ? scarf : deep,
          Ink.pattern,
          14,
          8,
          0.166,
          0.003,
          -0.191,
          0.563,
        );
        k.box(-0.761, 1.01, 0.927, 0.338, 0.078, 0.141, ivory);
      },
      0,
      root,
    );
    const face = s.group(0, 2.724, 0, 0, root);
    s.draw(
      0,
      0,
      0,
      (k) => {
        k.oval(0, 0, 0, 2.074, 1.929, 1.998, snow, Ink.porcelain, 37, 24);
        k.oval(0, -0.184, 0.948, 0.22, 0.23, 0.23, cap, Ink.lacquer, 13, 9);
        for (let j = -3; j <= 3; j++) {
          const y = -0.493 + 0.016 * j * j;
          k.oval(0.097 * j, y, 0.878 - 0.001 * j * j, 0.064, 0.067, 0.043, ink, Ink.black, 7, 4);
        }
        k.rod([0.169, 0.791, 0], [0.334, 1.558, -0.042], 0.627, i % 2 ? 0x1f5971 : cap, Ink.lacquer, 22, 0.518);
        k.rod([0.158, 0.746, 0.013], [0.177, 0.827, 0], 0.682, cloak, Ink.lacquer, 22);
        k.rod([0.323, 1.501, -0.04], [0.339, 1.593, -0.044], 0.521, ivory, Ink.porcelain, 22);
        for (const d of [-1, 1]) {
          k.oval(0.374 * d, 0.156, 0.942, 0.199, 0.223, 0.123, ink, Ink.black, 18, 10, 0, d * 0.338);
          k.oval(0.324 * d, 0.199, 1.004, 0.034, 0.034, 0.04, ivory, Ink.neon, 7, 5);
        }
      },
      0,
      face,
    );
    const eyes = [-1, 1].map((d) => watch(s, d * 0.383, 0.157, 0.969, 0.371, 0.357 * d, 0xeb3227, face));
    const move = i * 0.93 + size;
    s.each((a) => {
      const yaw = atan2(a.p.x - x, a.p.z - z);
      root.rotation.y += wrap(yaw - root.rotation.y) * min(1, a.dt * 1.613);
      face.rotation.x = inside ? 0.499 : 0.24 + fade(19, 4, dist(a.p, { x, z })) * 0.317;
      face.rotation.z = cos(a.t * 0.821 + move) * 0.113 + 0.301 * sin(move) * a.focus;
      for (const eye of eyes) eye.visible = a.focus > 0.611 || item === 1;
      if (item === 0 && a.focus > 0.4) root.rotation.y += 0.021 * a.motion;
    });
  }
}

function woods(s: Stage) {
  const k = s.k;
  const locations = [];
  for (let i = 0; i < 196; i++) {
    const a = i * 2.39996,
      r = 49.761 + s.rng() * 72.8;
    if (cos(a) < -0.816 && sin(a) > 0.013 && sin(a) < 0.338) continue;
    locations.push(pose(sin(a) * r, -0.27, cos(a) * r, a, 0.714 + 1.31 * s.rng()));
  }
  s.copies((k) => {
    k.post(0, 0, 0, 0.511, 2.61, 0x382539, Ink.bark);
    for (let j = 0; j < 5; j++) {
      const y = 1.116 + 2.16 * j,
        r = 4.171 - j * 0.638;
      k.post(0, y, 0, r, 4.313, fir, Ink.bark, 9, 0.063);
      k.post(0, y + 0.576, 0, r * 0.93, 4.212, snow, Ink.porcelain, 9, 0.024);
    }
  }, locations);
  for (let i = 0; i < 83; i++) {
    const x = (s.rng() - 0.5) * 114,
      z = (s.rng() - 0.5) * 115;
    if (abs(x) < 10 && z > -15) continue;
    if (Math.hypot(x, z) < 9.42) continue;
    const size = 0.416 + s.rng() * 1.263;
    k.local(x, 0.026, z, s.rng() * TAU, () => {
      k.oval(0, -0.212, 0, size * 2.61, size * 0.621, size * 2.537, snow, Ink.porcelain, 13, 6);
    });
  }
  const bunnies = [];
  for (let i = 0; i < 52; i++) {
    const a = i * 2.39996,
      r = 5.711 + s.rng() * 37;
    if (abs(r * sin(a)) < 2.916) continue;
    bunnies.push(pose(r * sin(a), 0, r * cos(a), a - PI * 0.5, 0.28 + s.rng() * 0.571));
  }
  s.copies(rabbit, bunnies);
  for (const d of [-1, 1]) {
    for (let j = 0; j < 7; j++) {
      const z = 23.621 - j * 3.692,
        x = d * (3.314 + j * 0.188);
      k.post(x, 0, z, 0.201, 0.219, cloak, Ink.lacquer, 8);
      k.post(x, 0.211, z, 0.123, 0.749, tea, Ink.bark, 7);
      k.post(x, 0.931, z, 0.371, 0.126, cloak, Ink.shine);
      k.post(x, 1.046, z, 0.317, 0.639, j % 2 ? butter : ember, Ink.neon);
      k.post(x, 1.702, z, 0.531, 0.329, scarf, Ink.lacquer, 8, 0.136);
      k.oval(x, 1.872, z, 0.941, 0.424, 0.962, ivory, Ink.porcelain, 12, 6);
      s.post(x, z, 0.347);
      s.light(x, 1.311, z, 7.013, j % 2 ? 0xffb951 : 0xff7047, 2.771, 0.066);
    }
    for (let j = -4; j <= 4; j++) {
      const z = j * 10.73,
        x = 24.817 * d;
      k.post(x, 0, z, 0.167, 6.427, tea, Ink.bark);
      s.post(x, z, 0.217);
      if (j === 4) continue;
      cable(k, [x, 6.231, z], [x, 6.231, z + 10.73], 1.844, 0.031, ink);
      for (let i = 0; i < 8; i++) {
        const u = (i + 0.5) / 8;
        const h = 6.178 - u * (1 - u) * 7.376;
        k.oval(x, h, z + u * 10.73, 0.213, 0.337, 0.213, [red, butter, ivory][i % 3], Ink.neon, 8, 5);
      }
    }
  }
  k.flat(0, 0, 0, 719, 719, 0xc7ddf9, Ink.frost);
  s.fence(-41, -41, 41, 42.7);
  const z = 30.881;
  k.box(0, 2.531, z, 4.717, 5.233, 1.652, deep, Ink.lacquer);
  k.local(0, 0, z, PI, () => {
    k.front(0, 2.087, 0.868, 3.911, 4.127, shade, Ink.portal);
    k.front(0, 2.281, 0.901, 1.881, 1.881, 0xffffff, badge(s, 2, shade, ink));
  });
  placard(s, 0, 4.601, z - 0.924, 3.658, 0.792, PI, "NIGHT MART", "", ivory, scarf);
  s.wall(0, z, 4.718, 1.661);
  s.door(0, z - 1.881, 1.897, "shop");
  mailbox(s, -4.166, 24.946, PI * 0.741);
  s.hum(-14, 12, 32, 61, "hiss", 0.818);
  s.hum(18, -5, 39, 51, "swell", 0.811);
  s.flush();
}

function crystal(s: Stage, z: number) {
  const material = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { t: { value: 0 } },
    vertexShader: `
    varying vec3 norm,view;
    void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      norm=normalMatrix*normal;
      view=-p.xyz;
      gl_Position=projectionMatrix*p;
    }`,
    fragmentShader: `
    uniform float t;
    varying vec3 norm,view;
    void main(){
      vec3 v=normalize(view),n=normalize(norm);
      vec3 ray=reflect(-v,n);
      float rim=pow(1.-clamp(dot(n,v),0.,1.),2.56);
      float strip=length((ray.xy-vec2(-.62,.31))*vec2(3.,1.31));
      float s=1.-smoothstep(.35,.68,strip);
      float glare=pow(max(0.,dot(ray,normalize(vec3(-.61,.6,.19)))),37.);
      float trace=pow(max(0.,dot(ray,normalize(vec3(.66,.024,.34)))),14.);
      float twinkle=.421+.286*sin(2.16*t+ray.x*4.);
      vec3 c=vec3(.38,.71,1.)*(.057+rim*.92)+vec3(1.,.759,.501)*glare;
      c+=vec3(.921,.944,.976)*(s*.172+.177*trace*twinkle);
      gl_FragColor=vec4(c,1.);
    }`,
  });
  const ball = s.effect(new SphereGeometry(3.497, 72, 44), material);
  ball.position.set(0, 3.773, z);
  s.each((a) => {
    material.uniforms.t.value = a.t;
  });
}

function box(s: Stage, item: number) {
  const k = s.k,
    z = -3.791;
  for (const [y, r, h, col] of [
    [0, 3.536, 0.317, deep],
    [0.283, 3.694, 0.191, gold],
    [0.422, 3.451, 1.427, scarf],
    [1.603, 3.519, 0.189, gold],
    [1.784, 3.089, 0.148, deep],
  ]) {
    k.post(0, y, z, r, h, col, Ink.lacquer, 64);
  }
  for (let i = 0; i < 64; i++) {
    const u = (i * TAU) / 64;
    k.local(3.431 * sin(u), 0.942, z + 3.431 * cos(u), u, () => {
      k.box(0, 0, 0, 0.121, 0.626, 0.137, gold, Ink.shine, 0, 0, 0.61);
      k.oval(0, 0.531, 0.092, 0.121, 0.119, 0.119, i % 3 ? butter : ivory, Ink.neon);
    });
  }
  const key = s.draw(0, 1.036, z + 3.857, (k) => {
    k.rod([0, 0, -0.641], [0, 0, 0.561], 0.176, gold, Ink.shine, 11);
    k.rod([-0.619, 0, 0.44], [0.619, 0, 0.44], 0.133, gold, Ink.shine, 9);
    for (const d of [-1, 1]) k.ring(d * 0.798, 0, 0.446, 0.411, 0.131, gold, Ink.shine, 23);
    k.rod([0, 0, 0.476], [0, 0, 0.621], 0.284, ink, Ink.lacquer, 19);
    k.front(0, 0, 0.636, 0.579, 0.579, 0xffffff, badge(s, 2, shade, ink));
  });
  const pedestal = s.group(0, 1.928, z);
  const scale = 0.0817;
  pedestal.scale.setScalar(scale);
  town(s, pedestal, true);
  crystal(s, z);
  s.post(0, z, 3.636);
  s.light(-1.166, 4.196, z + 1.49, 8.821, 0xffb75a, 1.689);
  s.light(0, 2.077, z + 5.936, 9.281, 0xff683b, 2.83);
  const music = s.hum(0, z, 28, 69, "bell", 0.634);
  const low = s.hum(0, z, 23, 41, "motor", 0.347);
  let wound = -1,
    step = 0;
  const musicBox = s.note(
    0,
    z + 4.1,
    5.241,
    "Wind the key",
    (a) => {
      wound = a.age;
      a.sound("glass", 0, z, 0.937, 0.687);
      a.sound("lift", 0, z, 0.941, 0.757);
    },
    () => wound < 0,
  );
  s.approach(musicBox, 1.338);
  s.each((a) => {
    const t = a.age - wound;
    const f = wound < 0 ? 0 : fade(0.091, 3.011, t);
    const tone = wound < 0 ? 0 : fade(0, 0.847, t) * fade(3.921, 2.641, t);
    key.rotation.z = 0.117 * sin(1.417 * a.t) - TAU * 3 * f;
    pedestal.rotation.y = 0.334 * sin(0.243 * a.t) + TAU * f;
    pedestal.scale.setScalar(scale * (1 + f ** 5 * (0.13 + a.motion * 0.497)));
    music.gain = 0.671 + tone * 0.716;
    low.gain = 0.314 + tone * 0.914;
    if (wound >= 0) {
      const n = floor(t / 0.261);
      if (n > step) {
        step = n;
        a.sound("box", 0, z, 2 ** (([2, 0, -5, 7, 9, 12, 19, 14, 12, 7, 2, 4, 7][step % 13] - 7) / 12), 0.637);
        a.sound("clack", 0, z, 1.738, 0.213);
      }
      if (t > 3.294) a.cut("globe", "jar-" + item);
    }
  });
}

export function solstice(s: Stage) {
  const item = s.from === "shop-1" ? 1 : s.from === "shop-0" ? 0 : 2;
  s.air = weather({
    zenith: 0x170e36,
    horizon: 0xcf2747,
    ground: 0x322246,
    skylight: 0x96a2cd,
    fog: 0x4a254d,
    beam: 0xff9851,
    sun: 0xff5441,
    source: [0.216, 0.327, -1],
    sunSize: 0.267,
    moon: 0.846,
    style: 8,
    reach: 161,
    reflection: 0,
    current: 0.128,
    shine: 0.428,
    grain: 0.724,
    haze: 0.831,
    shimmer: 0.881,
  });
  s.spawn = { x: 0, z: 22.776, yaw: 0, pitch: 0.217 };
  s.arrival("globe", 0, 5.243, PI, 0.12);
  s.steps = "hush";
  woods(s);
  snowfolk(s, false, item);
  box(s, item);
  shower(s, 0, 0, 89, 91, 7219, true);
}
