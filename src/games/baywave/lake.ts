import * as T from "three";
import { Kit, Fx, pick, type V } from "./kit";
import { lakeside } from "./lakeside";
import { palette } from "./light";
import { boatRamp, gate, dice, height, lake, rim, shrineIslet, swanStart, TAU } from "./map";
import { bench, foliage, lantern, type Scenery } from "./scenery";
import type { Simulation } from "./simulation";

const y = lake.level,
  deck = 43.32;
const scarlet = 0xd44323,
  ink = 0x28334a,
  cedar = 0x814536,
  rope = 0xffdb82;

function lakeSurface(s: Scenery) {
  const k = new Kit();
  const step = TAU / 512;
  for (let i = 0; i < 512; i++) {
    const a = rim(i * step, 1.056),
      b = rim((i + 1) * step, 1.056);
    k.tri([lake.x, y, lake.z], [a.x, y, a.z], [b.x, y, b.z], 0xffffff);
    const p = rim(i * step, 1.034),
      q = rim((i + 1) * step, 1.034);
    const x = (p.x + q.x) * 0.5,
      z = (p.z + q.z) * 0.5;
    s.city.solid(x, z, Math.abs(q.x - p.x) + 0.54, Math.abs(q.z - p.z) + 0.54, 1.27, height(x, z) - 0.341);
  }
  const sheet = new T.Mesh(
    k.build(),
    new T.ShaderMaterial({
      uniforms: s.view.light,
      vertexShader: `varying vec3 world;
    void main(){
      world=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,
      fragmentShader:
        palette +
        `
    varying vec3 world;
    uniform mat4 streetVP;
    uniform sampler2D streetImage;
    uniform float reflected,streetGloss;
    uniform vec4 wake;
    void main(){
      if(reflected>.5)discard;
      vec3 ray=normalize(world-cameraPosition);
      float depth=distance(world,cameraPosition);
      vec2 p=world.xz;
      vec4 a=texture2D(noiseImage,p*vec2(.022,.071)+time*vec2(.0073,.016));
      vec4 b=texture2D(noiseImage,p*vec2(.013,.036)-time*vec2(.0035,.013));
      vec4 c=texture2D(noiseImage,p*vec2(.0014,.018)+time*vec2(.001,.0036));
      vec2 delta=a.gb+b.bg+c.ba-1.5;
      vec2 v=(p-vec2(${lake.x}.,${lake.z}.))/vec2(${lake.rx}.,${lake.rz}.);
      float t=atan(v.x,v.y);
      float coast=1.+.058*sin(4.*t+.71)+.037*cos(7.*t+2.018)+.024*sin(11.*t-.831);
      float edge=(coast-length(v))*178.;
      edge=min(edge,length(p-vec2(${shrineIslet.x}.,${shrineIslet.z}.))-15.);
      float foam=0.;
      if(wake.w>=0.){
        vec2 f=vec2(sin(wake.z),-cos(wake.z));
        vec2 q=p-wake.xy;
        float aft=-dot(q,f);
        float along=dot(q,vec2(-f.y,f.x));
        float w=abs(along)-.53-max(aft,0.)*.229;
        float amplitude=(1.-smoothstep(1.,16.,aft))*smoothstep(-1.62,-.35,aft)*wake.w;
        float zone=amplitude*(1.-smoothstep(.22,1.14,abs(w)));
        float crest=sin(w*8.7+time*4.61-2.*a.b);
        delta.y+=.6*zone*crest;
        delta.x+=sign(along)*.9*zone*crest;
        foam=zone*smoothstep(-.5,.72,crest)*a.g+.4*amplitude*(1.-smoothstep(.14,1.68,abs(along)))*b.b;
      }
      vec3 n=normalize(vec3(delta.x*.065,1.,delta.y*(.094+.029*wet)));
      vec3 dir=reflect(ray,n);
      float fresnel=pow(1.-sat(-ray.y),3.);
      vec3 bounce=skyBase(dir);
      if(streetGloss<0.){
        vec4 projected=streetVP*vec4(world,1.);
        vec2 uv=.5+.5*projected.xy/projected.w;
        vec2 offset=delta*vec2(.0043,.0124)*(.92+wet*.74);
        float fade=smoothstep(.495,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
        vec3 reflectedColor=texture2D(streetImage,clamp(uv+offset,.001,.999)).rgb/.72;
        bounce=mix(reflectedColor,bounce,fade);
      }
      vec3 base=grade(vec3(.017,.375,.441),vec3(.072,.203,.36),vec3(.019,.057,.141));
      vec3 shallow=grade(vec3(.125,.772,.672),vec3(.216,.437,.533),vec3(.038,.174,.231));
      float shallows=1.-smoothstep(-9.,21.,edge+a.b*3.+b.a*7.-5.);
      base=mix(base,shallow,shallows*(.71+.41*c.a));
      base+=vec3(.029,.106,.088)*(c.g-.46)*(1.-dark);
      vec3 col=mix(base,bounce,.306+.577*fresnel);
      float light=pow(sat(dot(dir,sun)),426.);
      col+=vec3(1.2,.92,.627)*(1.-dark)*(light+.79*smoothstep(.69,.88,light));
      col+=vec3(.397,.646,.826)*(foam+.49*smoothstep(.742,.924,.63*b.g+.37*a.g))*(1.-.68*dark);
      gl_FragColor=vec4(mix(col,haze(ray),smoothstep(486.,1251.,depth))*.72,1.);
    }`,
    }),
  );
  sheet.renderOrder = 2;
  s.view.scene.add(sheet);
}

function swan(k: Kit, trim: number) {
  const white = 0xfff9e4,
    nose = 0xff922f;
  const hull = (t: number, r: number, h: number): V => {
    const a = Math.sin(t),
      b = Math.cos(t);
    return [0.925 * r * Math.sign(a) * Math.abs(a) ** 0.773, h, 1.78 * r * Math.sign(b) * Math.abs(b) ** 0.693];
  };
  for (let i = 0; i < 44; i++) {
    const a = (i * TAU) / 44,
      b = a + TAU / 44;
    for (const [r, h, s, y, c] of [
      [0.681, -0.312, 0.976, 0.246, trim],
      [0.976, 0.246, 1, 0.352, trim],
      [1, 0.352, 1, 0.417, white],
      [1, 0.417, 0.98, 0.496, white],
      [0.98, 0.496, 0.852, 0.487, white],
      [0.852, 0.487, 0.697, 0.14, 0xb8bec0],
    ]) {
      k.quad(hull(a, r, h), hull(b, r, h), hull(b, s, y), hull(a, s, y), c);
    }
  }
  k.oval(0, 0.12, 0, 1.514, 0.167, 2.96, 0x7c9e9b, Fx.paint, 16, 6, 0, 0, 0, 0.55);
  k.oval(0, 0.411, -1.23, 1.493, 0.352, 0.902, white, Fx.paint, 20, 7, 0, 0, 0, 0.619);
  k.oval(0, 0.439, 1.11, 1.432, 0.459, 1.228, white, Fx.paint, 20, 8, 0, 0, 0, 0.487);
  for (const side of [-1, 1]) {
    k.oval(side * 0.345, 0.576, 0.178, 0.649, 0.194, 0.592, trim, Fx.paint, 12, 8, 0, 0, 0, 0.548);
    k.oval(side * 0.345, 0.78, 0.526, 0.655, 0.593, 0.189, trim, Fx.paint, 12, 8, 0.137, 0, 0, 0.557);
    k.rod([side * 0.839, 0.47, 0.171], [side * 0.853, 0.714, 1.384], 0.221, white, Fx.paint, 12, 0.021);
    for (let i = 0; i < 5; i++) {
      k.oval(
        side * 0.866,
        0.519 + 0.038 * i,
        0.079 + 0.157 * i,
        0.178,
        0.326,
        1.302 - i * 0.069,
        i % 2 ? white : 0xfff2dc,
        Fx.paint,
        13,
        6,
        -0.071 - 0.08 * i,
      );
    }
    k.oval(side * 0.773, 0.418, -0.766, 0.188, 0.243, 0.248, 0xffb442, Fx.lamp);
    k.rod([side * 0.807, 0.366, 0.471], [side * 0.807, 0.676, 0.471], 0.038, ink, Fx.chrome);
    k.oval(side * 0.841, 0.592, -0.223, 0.133, 0.203, 0.207, trim);
  }
  k.rod([-0.317, 0.28, -0.68], [-0.317, 0.971, -0.36], 0.053, ink, Fx.chrome, 9);
  k.rod([-0.657, 0.971, -0.36], [0.018, 0.971, -0.36], 0.045, ink, Fx.rubber, 11);
  const neck = new T.CatmullRomCurve3([
    new T.Vector3(0, 0.473, -1.111),
    new T.Vector3(0.055, 0.741, -1.416),
    new T.Vector3(0.157, 1.133, -1.294),
    new T.Vector3(0.145, 1.627, -1.437),
    new T.Vector3(0.076, 1.799, -1.618),
  ]);
  k.tube(neck, (t) => 0.127 + 0.172 * Math.exp(-t * 5.882) + 0.043 * t ** 4, white, Fx.paint, 28, 18);
  k.oval(0.066, 1.782, -1.657, 0.498, 0.484, 0.673, white, Fx.paint, 18, 10, 0.116);
  k.oval(0.057, 1.726, -2.031, 0.356, 0.149, 0.466, nose, Fx.paint, 15, 8, -0.212);
  k.oval(0.057, 1.678, -2.019, 0.311, 0.088, 0.405, 0xe76622, Fx.paint, 12, 6, -0.212);
  for (const side of [-1, 1]) {
    k.oval(0.066 + 0.204 * side, 1.813, -1.791, 0.089, 0.139, 0.156, ink, Fx.paint, 12, 8);
    k.oval(0.067 + 0.232 * side, 1.847, -1.821, 0.034, 0.044, 0.038, 0xffffff, Fx.white);
    k.oval(0.066 + 0.228 * side, 1.716, -1.722, 0.031, 0.061, 0.116, 0xff9d89);
    k.oval(0.057 + 0.076 * side, 1.811, -2.011, 0.032, 0.017, 0.066, 0x773925);
  }
  k.rod([0.076, 1.997, -1.628], [0.076, 2.037, -1.628], 0.214, trim, Fx.paint, 15);
  k.post(0.076, 2.037, -1.628, 0.141, 0.113, trim, Fx.paint, 15, 0.11);
  k.post(0.076, 2.064, -1.628, 0.139, 0.032, rope, Fx.paint, 15, 0.134);
}

function pedalo(s: Scenery) {
  const k = new Kit();
  swan(k, 0xe4473a);
  const shell = s.view.mesh(k);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const a = (TAU * i) / 7;
      k.box(side * 0.983, 0.174 * Math.cos(a), 0.174 * Math.sin(a), 0.278, 0.121, 0.064, 0xe34d25, Fx.paint, a);
    }
    k.rod([side * 0.834, 0, 0], [side * 1.122, 0, 0], 0.066, ink, Fx.chrome, 13);
    k.rod([side * 1.101, 0, 0], [side * 1.138, 0, 0], 0.22, rope, Fx.paint, 15);
    k.rod([side * 1.128, 0, 0], [side * 1.161, 0, 0], 0.113, 0xcb3a26, Fx.paint, 10);
    k.rod([side * 1.145, 0, 0], [side * 1.166, 0, 0], 0.059, ink, Fx.paint, 7);
  }
  const paddle = s.view.mesh(k, shell);
  paddle.position.set(0, 0.144, 0.637);
  const row: Array<T.Mesh> = [];
  for (const [tint, x] of [
    [0x41b3ce, -60],
    [0xf79e24, -55.5],
    [0xd65f97, -51],
    [0x4f9184, -26.5],
    [0xec6848, -21.9],
    [0xffb92c, -17.3],
  ]) {
    swan(k, tint);
    const parked = s.view.mesh(k);
    parked.position.set(x, y, -1213.88);
    row.push(parked);
    parked.rotation.order = "YXZ";
  }
  return (sim: Simulation, time: number, visible: boolean) => {
    const p = sim.p;
    const near = p.z < -768 && Math.abs(p.x) < 619;
    for (const boat of row) {
      boat.visible = near;
      if (!near) continue;
      const t = boat.position.x + time * 1.984;
      boat.position.y = y + 0.048 * Math.sin(t);
      boat.rotation.set(0.023 * Math.cos(t), 0.09 * Math.cos(t * 0.57), 0.067 * Math.sin(t * 0.782));
    }
    const active = sim.paddling,
      rock = time * 2.137;
    shell.visible = active ? visible : near;
    const rise = y + 0.042 * Math.sin(rock) + 0.013 * Math.cos(time * 4.712);
    const { x, z } = active ? p : swanStart;
    shell.position.set(x, rise, z);
    shell.rotation.set(
      0.024 * Math.sin(rock),
      active ? -sim.yaw : 0.131 * Math.sin(time * 0.86),
      0.021 * Math.cos(rock),
      "YXZ",
    );
    paddle.rotation.x = active ? -sim.phase * 1.69 : 0.042 * Math.sin(time);
    return { rise, rock };
  };
}

function island(s: Scenery) {
  const { x, z, r } = shrineIslet,
    k = s.kit,
    rand = dice(7154);
  k.oval(x, y - 0.55, z, 1.8 * r, 5.283, 1.72 * r, 0x837771, Fx.stone, 20, 7, 0, 0, 0, 0.693);
  k.oval(x, y + 0.272, z, 1.75 * r, 4.236, 1.64 * r, 0x709144, Fx.grass, 19, 7, 0, 0, 0, 0.597);
  for (let i = 0; i < 48; i++) {
    const a = (TAU * i) / 48;
    const d = r * (0.756 + 0.155 * rand());
    const b = 1.16 + rand() * 3.1;
    k.oval(
      x + Math.sin(a) * d,
      y + 0.19,
      z + Math.cos(a) * d,
      b * 1.432,
      b,
      b * 1.122,
      pick(rand, [0x655858, 0x79716f, 0x554f50]),
      Fx.stone,
      7,
      4,
      0.373 * rand(),
      a,
      0.211 * rand(),
      0.65,
    );
  }
  for (const [i, j, h] of [
    [-7, -0.4, 8.4],
    [-4, -6, 11],
    [8, 2, 10],
    [5, -6, 12.55],
    [-8, 6, 6.4],
  ]) {
    foliage(k, x + i, y + 1.644, z + j, h, 75112 + i, i > 0);
  }
  k.local(x, y + 2.312, z, 0.284, () => {
    for (let j = 0; j < 6; j++) {
      const u = 1 - j * 0.112,
        h = j * 4.619;
      const w = 10.59 * u;
      k.box(0, h + 2.472, 0, w, 4.994, w, 0xd84d26, Fx.panel);
      k.box(0, h + 1.622, 0, w + 0.381, 2.811, w + 0.381, 0xffedb0, Fx.lamp);
      k.box(0, h + 0.163, 0, w + 2.074, 0.338, w + 2.074, cedar);
      for (let face = 0; face < 4; face++)
        k.local(0, h, 0, (face * TAU) / 4, () => {
          for (let i = -4; i <= 4; i++) k.box((w * i) / 8, 1.772, w * 0.5 + 0.134, 0.19, 3.241, 0.253, scarlet);
          k.box(0, 1.239, w * 0.5 + 0.364, w + 0.37, 0.197, 0.237, scarlet);
          k.box(0, 3.257, w * 0.5 + 0.254, w + 0.483, 0.197, 0.363, rope);
          const roof = (v: number, side: number): V => {
            const d = (w * 0.5 + 2.712 * u) * (1 - v);
            return [side * d, 3.719 + v * v * 3.716 + 0.672 * side * side * (1 - v), d];
          };
          for (let n = 0; n < 8; n++) {
            const a = n / 4 - 1,
              b = a + 0.25;
            k.rod(roof(0, a), roof(0, b), 0.116, ink, Fx.paint, 6);
            for (let q = 0; q < 3; q++) {
              const t = q / 3,
                l = t + 1 / 3;
              k.quad(roof(t, a), roof(t, b), roof(l, b), roof(l, a), 0x314355, Fx.roof);
              k.quad(roof(t, b), roof(t, a), roof(l, a), roof(l, b), cedar);
            }
          }
          k.post(w * 0.5 + 2.712 * u, 4.42, w * 0.5 + 2.712 * u, 0.116, 0.476, rope, Fx.lamp);
        });
    }
    k.post(0, 29.67, 0, 0.234, 7.12, 0xffb922, Fx.chrome, 10, 0.061);
    for (let i = 0; i < 9; i++)
      k.oval(0, 30.73 + i * 0.526, 0, 2.37 - 0.193 * i, 0.319, 2.37 - 0.193 * i, rope, Fx.lamp, 11, 5);
    k.oval(0, 36.82, 0, 0.736, 1.32, 0.736, rope, Fx.lamp, 9, 6);
  });
  s.view.lamps.lamp(x, z + 9, 30, 0xff7c3f, 0.82);
  s.flush(1097);
}

function arch(s: Scenery, x: number, z: number, angle: number) {
  const k = s.kit;
  k.local(x, y, z, angle, () => {
    for (const i of [-1, 1]) {
      const post = (t: number): V => [i * (6.83 - t * 0.851), t * 13.8, 0];
      k.rod(post(-0.124), post(1.04), 0.689, scarlet, Fx.paint, 16, 0.487);
      k.rod(post(-0.078), post(0.125), 0.74, ink, Fx.paint, 16);
      for (const h of [0.126, 0.63, 0.825, 0.977])
        k.rod(post(h), post(h + 0.015), 0.78 - h * 0.166, rope, Fx.chrome, 14);
      if (i === 1) k.box(0, 11, 0, 17.54, 0.832, 0.934, scarlet);
      if (i === 1) k.box(0, 12.3, 0, 1.147, 2.311, 0.89, scarlet);
      for (const b of [-2.21, 2.21]) {
        k.post(i * 6.631, -0.52, b, 0.315, 4.678, scarlet);
        k.post(i * 6.631, -0.52, b, 0.347, 1.347, ink);
        k.box(i * 6.631, 3.891, 0, 0.515, 0.43, 6.86, scarlet);
        lantern(k, i * 6.631, 3.023, b * 1.47, 0xff7b26, 0.532);
      }
    }
    for (let i = 0; i < 24; i++) {
      const p = (t: number, h: number): V => [11.95 * t, 13.423 + h + 0.786 * t ** 4, 0];
      const a = i / 12 - 1,
        b = a + 1 / 12;
      const angle = Math.atan2(p(b, 0)[1] - p(a, 0)[1], 0.996);
      const [u, v] = p((a + b) * 0.5, 0);
      k.box(u, v, 0, 1.024 / Math.cos(angle), 0.892, 1.634, scarlet, Fx.paint, 0, 0, angle);
      k.box(u, v + 0.612, 0, 1.024 / Math.cos(angle), 0.453, 1.937, ink, Fx.roof, 0, 0, angle);
      if (i >= 6 && i < 18)
        k.rod(p(a, -3.98 - 0.512 * (1 - a * a)), p(b, -3.98 - 0.512 * (1 - b * b)), 0.107, rope, Fx.paint, 7);
      if (i % 2 === 1 && i > 5 && i < 19) {
        const [tx, ty] = p(a, -3.98 - 0.512 * (1 - a * a));
        for (let j = 0; j < 3; j++)
          k.box(tx + 0.131 * (j % 2), ty - 0.183 - j * 0.286, 0, 0.256, 0.414, 0.035, 0xffebbd, Fx.paint, 0, 0, 0.294);
      }
    }
    k.box(0, 12.103, 0.592, 1.643, 2.389, 0.293, rope, Fx.chrome);
    k.front(0, 12.103, 0.741, 1.396, 2.115, ink);
    k.ring(0, 12.103, 0.781, 0.44, 0.057, rope, Fx.lamp, 12);
  });
  s.view.lamps.lamp(x - 7, z, 13, 0xff8246, 0.715);
  s.view.lamps.lamp(x + 7, z, 13, 0xff8246, 0.715);
  s.flush(792);
}

function pier(s: Scenery) {
  const k = s.kit,
    x = boatRamp.x;
  k.flat(-39, deck + 0.021, -1189, 83, 21, 0xb5ada1, Fx.tile);
  k.box(-39, deck - 0.516, -1201.33, 61, 1.063, 8.62, 0x96654c, Fx.deck);
  k.box(-39, y + 0.29, -1208.81, 56, 0.439, 5.77, 0x9d6546, Fx.deck);
  for (let i = 0; i < 6; i++)
    k.box(x, deck - 0.114 - i * 0.093, -1205.84 - i * 0.411, 9.97, 0.177, 0.431, 0xc1885b, Fx.deck);
  for (let j = 0; j < 12; j++) {
    const px = -66.5 + j * 5;
    k.post(px, y - 1.18, -1211.62, 0.194, 2.142, cedar);
    k.post(px, y + 0.962, -1211.62, 0.217, 0.077, 0xead093);
  }
  for (const px of [-68.3, -43, -31, -10.1]) {
    k.box(px, y + 0.279, -1211.622, 1.852, 0.424, 10.12, 0xc68f62, Fx.deck);
    for (let i = 0; i < 3; i++) {
      k.post(px, y - 1, -1211.62 - i * 2.431, 0.193, 1.801, 0x57413d);
      k.post(px, y + 0.801, -1211.62 - i * 2.431, 0.204, 0.1, rope, Fx.lamp);
    }
  }
  for (const sign of [-1, 1]) {
    const a = x + 4.952 * sign;
    k.post(a, deck - 0.63, -1204, 0.232, 5.423, 0x206881);
    k.post(a, deck + 0.089, -1204, 0.256, 0.148, rope);
    for (let j = 0; j < 3; j++) k.post(a, deck + 2.121 + j * 0.54, -1204, 0.255, 0.293, 0xf3eebd);
    k.post(a, deck + 4.797, -1204, 0.41, 0.452, rope, Fx.lamp, 8, 0.047);
    s.city.solid(a, -1204, 0.549, 0.549, 5.317);
    s.view.lamps.lamp(a, -1204, 12, 0xffb169, 0.66);
    for (const px of sign === -1 ? [-65, -55, -45] : [-29, -19, -9]) {
      k.post(px, deck - 1.21, -1204.873, 0.172, 2.212, 0x6b4838);
      k.rod([px - 4.995, deck + 0.861, -1204.873], [px + 5, deck + 0.861, -1204.873], 0.061, rope);
      k.ring(px, deck + 0.65, -1204.644, 0.443, 0.091, 0xff6943, Fx.paint, 17);
      for (const n of [-1, 1]) k.box(px, deck + 0.65 + n * 0.443, -1204.644, 0.273, 0.219, 0.222, 0xfff2e3);
      s.city.solid(px, -1204.885, 10, 0.272, 1.37);
    }
  }
  k.box(x, deck + 4.423, -1204, 10.46, 1.783, 0.242, ink);
  for (const side of [0, Math.PI])
    k.local(x, deck + 4.423, -1204, side, () => k.front(0, 0, 0.127, 10.41, 1.742, 0xffffff, Fx.outing + 7));
  k.box(x, deck + 3.481, -1204, 11.169, 0.123, 0.531, rope, Fx.lamp);
  s.city.solid(x, -1204.79, 10.34, 0.62, 1.073);
  for (let i = 0; i < 5; i++) {
    const dx = -38 + (i % 2 ? 1 : -1) * (11.9 + Math.floor(i / 2) * 9.63);
    bench(k, dx, deck + 0.034, -1197.113, Math.PI);
    s.city.solid(dx, -1197.113, 2.36, 0.725, 1.26);
  }
  s.flush(509);
}

export function mirrorLake(s: Scenery) {
  lakeSurface(s);
  island(s);
  arch(s, gate.x, gate.z, gate.direction);
  pier(s);
  lakeside(s);
  return pedalo(s);
}
