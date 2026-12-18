import * as T from "three";
import { Grounds } from "./grounds";
import { Fx, Kit } from "./kit";
import { chalk, leatherBall, slugger } from "./baseball";
import { sweetSpot, baseball, hitter, pitchPath } from "./ballplayers";
import { raisedLetters } from "./raised-letters";
import { cream, iron, type Scenery } from "./scenery";
import { clamp, smooth, TAU, type Point } from "./map";
import { battingLane, backstop, practiceDrives, pitchPeriod, firstContact, returnHeight, type Drive } from "./practice";
const blue = 0x175b91,
  sea = 0x207573,
  red = 0xd84430,
  sun = 0xffc457,
  navy = 0x22354d;
const { x, z, net, front, back, height } = battingLane;
const depth = front - back;
const mid = (back + front) * 0.5;
const release = new T.Vector3(0, 1.629, -17.93);

function netting(s: Scenery, group: T.Group) {
  const k = new Kit();
  for (const v of [-net, net])
    k.local(v, -0.096, mid, Math.PI * 0.5, () =>
      k.front(0, (height + 0.54) * 0.5, 0, depth, height - 0.54, sea, Fx.paint, depth * 5.118, (height - 0.54) * 5.118),
    );
  for (const p of [front, back])
    k.front(0, (height + 0.741) * 0.5 - 0.096, p, net * 2, height - 0.741, sea, Fx.paint, 36, 29);
  k.flat(0, height - 0.319, mid, net * 2, depth, sea, Fx.paint, 36, 121);
  const material = new T.ShaderMaterial({
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    uniforms: { night: s.view.light.dark },
    vertexShader: `
       varying vec2 cord;
       varying float d;
       void main(){
         vec4 p=modelViewMatrix*vec4(position,1.);
         cord=vec2(uv.x+uv.y,uv.x-uv.y);
         d=-p.z;
         gl_Position=projectionMatrix*p;
       }`,
    fragmentShader: `
       varying vec2 cord;
       varying float d;
       uniform float night;
       void main(){
         vec2 cell=abs(fract(cord)-.5);
         vec2 pixel=max(fwidth(cord),vec2(.001));
         vec2 bandwidth=vec2(.019)+.58*pixel;
         vec2 weight=(1.-smoothstep(bandwidth-.81*pixel,bandwidth+.3*pixel,cell))*.024/bandwidth;
         float alpha=max(weight.x,weight.y);
         float blur=smoothstep(.05,.62,min(pixel.x,pixel.y));
         alpha=mix(alpha,.065,blur)*(1.-smoothstep(36.,91.,d));
         vec3 ink=mix(vec3(.039,.182,.172),vec3(.104,.216,.278),night);
         gl_FragColor=vec4(ink,alpha*.577*smoothstep(.094,.75,d));
       }`,
  });
  material.forceSinglePass = true;
  group.add(new T.Mesh(k.build(), material));
}
function enclosure(g: Grounds) {
  g.draw((k) => {
    k.box(0, 0.038, mid, net * 2, 0.076, depth, sea, Fx.paint);
    for (let i = -2; i <= 2; i++)
      k.flat(i * 1.239, 0.0815, mid, 1.239, depth - 0.064, i % 2 ? 0x388455 : 0x418e56, Fx.fairway);
    k.flat(0, 0.085, 0, 4.257, 4.126, 0xb5663d, Fx.rubber);
    chalk(k, 0.094);
    for (const d of [-1, 1]) {
      k.box(d * net, 0.256, mid, 0.182, 0.516, depth, navy, Fx.panel);
      k.box(d * net, 0.547, mid, 0.183, 0.093, depth, sun);
      k.box(d * net, height, mid, 0.133, 0.184, depth, sea);
      k.box(d * net, height - 0.317, mid, 0.103, 0.099, depth, cream);
      k.box(0, 0.362, d > 0 ? front : back, net * 2, 0.721, 0.168, navy);
      k.box(0, 0.735, d > 0 ? front : back, net * 2, 0.084, 0.196, sun);
      k.box(0, height - 0.269, d > 0 ? front : back, net * 2, 0.124, 0.157, sea);
      k.box(d * net, 1.152, mid, 0.044, 0.044, depth, sea);
    }
    for (let i = 0; i <= 4; i++) {
      const p = back + i * depth * 0.25;
      k.box(0, height, p, net * 2 + 0.221, 0.187, 0.178, navy);
      k.box(0, height - 0.137, p, 5.331, 0.145, 0.227, cream, Fx.lamp);
      for (const d of [-1, 1]) {
        k.post(net * d, 0, p, 0.101, height + 0.164, sea, Fx.paint, 8);
        k.post(net * d, 0.029, p, 0.138, 1.051, blue, Fx.paint, 8);
        k.rod([net * d, height - 1.216, p], [(net - 1.267) * d, height, p], 0.048, sea);
      }
    }
    for (const p of [front, back]) {
      const d = p === front ? 1 : -1;
      k.local(0, 4.933, p + 0.112 * d, d === 1 ? 0 : Math.PI, () => {
        k.box(0, 0.279, 0, 7.864, 1.914, 0.253, blue);
        k.box(0, 0.295, 0.126, 7.536, 1.632, 0.118, navy);
        for (const side of [-1, 1]) {
          k.box(0, 0.279 + 0.92 * side, 0.154, 7.847, 0.077, 0.044, sun, Fx.lamp);
          k.box(3.792 * side, 0.26, 0.151, 0.108, 1.931, 0.032, cream);
        }
        raisedLetters(k, "BATTING CLUB", 0, 0.299, 0.218, 0.592, cream, 0.986, Fx.lamp);
        k.box(0, -0.789, 0.317, 8.056, 0.184, 1.017, red);
        k.box(0, -0.877, 0.777, 7.837, 0.096, 0.067, cream, Fx.lamp);
      });
    }
    k.box(0, 1.917, -18.899, 1.656, 0.557, 0.69, navy);
    k.post(0, 0.131, -18.831, 0.161, 1.722, iron, Fx.chrome);
    k.box(0, 0.283, -18.83, 1.64, 0.385, 1.252, red);
    k.box(0, 0.791, -18.84, 1.277, 0.924, 0.944, blue, Fx.panel);
    k.box(0, 1.395, -18.717, 1.641, 0.196, 0.684, navy);
    k.rod([0, 1.72, -19.106], [0, release.y, release.z], 0.189, iron, Fx.rubber, 16);
    k.rod([0, release.y, release.z], [0, release.y, release.z + 0.008], 0.117, 0x17141c, Fx.rubber, 16);
    for (const d of [-1, 1]) {
      k.box(0.777 * d, 1.718, -18.737, 0.098, 0.801, 0.567, red);
      k.box(0.772 * d, 2.178, -18.737, 0.282, 0.074, 0.361, cream, Fx.white);
      k.rod([d * 1.092, 0.132, -19.643], [d * 0.562, 1.344, -18.836], 0.064, navy);
    }
  });
  g.solid(0, mid, 2 * net + 0.23, depth + 0.192, height);
  for (const p of [-17.521, -8.972, -0.023]) g.lamp(0, p, 9.125, 0xffe5b3, 0.868);
  g.lamp(0, front + 0.91, 9.184, 0xffba72, 0.543);
  g.detail(0, 0, 89, (k) => {
    k.front(0, 0.879, -18.361, 1.067, 0.477, cream, Fx.island + 14);
    k.box(3.31, 0.082, mid, 0.342, 0.034, depth - 0.1, 0x141c26);
    for (let i = 0; i < 88; i++) {
      const p = back + 0.142 + 0.272 * i;
      if (p > -16.822 && p < -14.966) continue;
      k.box(3.31, 0.109, p, 0.34, 0.032, 0.105, iron, Fx.chrome);
    }
    k.box(-3.022, 0.238, 0.728, 0.653, 0.241, 2.711, navy);
    for (let j = 0; j < 4; j++) {
      const p = 1.726 - j * 0.309;
      k.local(-3.018, 0.449, p, j * 1.38, () =>
        k.pitch(0, 0.144, () => slugger(k, j % 2 ? 0xebb45a : 0xc2763c, iron, red)),
      );
    }
    k.box(-3.018, 0.678, 1.252, 0.61, 0.071, 1.286, blue);
    for (let j = 0; j < 3; j++) {
      k.box(-3.115, 0.277, -0.61 - j * 0.689, 0.554, 0.377, 0.541, red, Fx.panel);
      for (let i = -1; i <= 1; i++)
        for (let n = -1; n <= 1; n++)
          leatherBall(
            k,
            -3.115 + 0.143 * i,
            0.474 + 0.036 * Math.cos(j * 5 + i * 3 + n),
            -0.61 - j * 0.689 + 0.144 * n,
            0.068,
          );
    }
    for (const d of [-1, 1]) {
      k.local(0, 0.389, d > 0 ? front + 0.098 : back - 0.098, d > 0 ? 0 : Math.PI, () => {
        k.front(0, 0, 0, 2.051, 0.52, cream, Fx.island + 14);
        for (const v of [-1, 1]) k.front(2.316 * v, 0, 0, 2.248, 0.151, red);
      });
    }
  });
}
function board(k: Kit) {
  const pivot = 5.953;
  const y = backstop.y - pivot;
  for (const d of [-1, 1]) {
    k.rod([d * 1.167, 0, 0], [d * 1.167, y + 1.098, 0], 0.034, iron, Fx.wire, 6);
    k.rod([d * 1.167, 0, 0], [d * 1.558, 0, 0], 0.088, sea);
  }
  k.box(0, y, 0, 3.153, 3.214, 0.129, navy);
  k.box(0, y, 0.068, 2.991, 3.051, 0.039, cream);
  k.local(0, y, -0.074, Math.PI, () => k.front(0, 0, 0, 2.74, 1.36, cream, Fx.island + 14));
  for (let i = 0; i < 5; i++) {
    const u = 0.089 + i * 0.007;
    k.rod([0, y, u], [0, y, u + 0.008], 1.369 - 0.269 * i, i % 2 ? cream : red, Fx.paint, 32);
  }
  for (const d of [-1, 1]) k.box(d * 1.558, y, 0, 0.073, 3.239, 0.143, sun);
}
export function practiceBall(position: T.Vector3, d: Drive, t: number) {
  if (t < 0) {
    pitchPath(position, release, clamp(1 + t / d.duration), d.duration);
    return;
  }
  if (t < d.flight) {
    const u = t / d.flight;
    position.set(d.x, d.y, backstop.z + 0.19).lerp(sweetSpot, 1 - u);
    position.y += 4.905 * t * (d.flight - t);
    return;
  }
  const u = t - d.flight,
    f = clamp(u / d.drain);
  position.set(
    d.x + (battingLane.drain - d.x) * f * (1.47 - 0.47 * f),
    returnHeight(d, u) - 0.139 * smooth(0.919, 1, f),
    backstop.z + 0.19 + 4.352 * f * (1.228 - 0.228 * f),
  );
}
export function battingClub(s: Scenery) {
  const g = new Grounds(s, x, z);
  enclosure(g);
  g.draw((k) => k.box(0, 6.049, backstop.z, 2 * net, 0.172, 0.214, sea));
  g.finish(486);
  const group = new T.Group();
  group.position.set(x, 0.096, z);
  s.view.scene.add(group);
  netting(s, group);
  const swing = hitter(s, group, blue, true);
  const ball = baseball(s, group);
  const k = new Kit();
  board(k);
  const pad = s.view.mesh(k, group);
  pad.position.set(backstop.x, 5.953, backstop.z);
  const wheels = [-1, 1].map((d) => {
    k.post(0, -0.166, 0, 0.267, 0.332, 0x253046, Fx.rubber, 15);
    k.post(0, 0.162, 0, 0.192, 0.03, red, Fx.paint, 12);
    k.box(0, 0.195, 0, 0.292, 0.012, 0.048, cream);
    const mesh = s.view.mesh(k, group);
    mesh.position.set(0.448 * d, 1.561, -18.336);
    return mesh;
  });
  k.oval(0, 0, 0, 0.263, 0.223, 0.246, 0xffab31, Fx.neon, 9, 6);
  const beacon = s.view.mesh(k, group);
  beacon.position.set(0.772, 2.226, -18.737);
  return (time: number, p: Point) => {
    group.visible = (p.x - x) ** 2 + (p.z - z - mid) ** 2 < 123 ** 2;
    if (!group.visible) return;
    const period = pitchPeriod * practiceDrives.length;
    const local = time % period;
    const drive = practiceDrives[Math.floor(local / pitchPeriod)];
    const t = local - drive.hit,
      u = t - drive.flight;
    swing(t);
    ball.visible = t >= -drive.duration && u < drive.drain;
    if (ball.visible) {
      const q = ball.position;
      practiceBall(q, drive, t);
      ball.rotation.set(time * 31, time * 24, 0.421);
      s.view.contacts.stamp(x + q.x, z + q.z, 0, 0.273, 0.257, 0.438 * clamp(1 - q.y / 6), 0.041);
    }
    pad.rotation.x = u > 0 ? 0.296 * Math.exp(-4.522 * u) * Math.sin(19.34 * u) : 0;
    beacon.visible = t < -drive.duration && Math.floor((firstContact + t) * 7) % 2 === 0;
    for (let i = 0; i < 2; i++)
      wheels[i].rotation.y = TAU * (i === 0 ? 1 : -1) * (7 * time + 1.5 * smooth(-1.255, -0.192, t));
  };
}
