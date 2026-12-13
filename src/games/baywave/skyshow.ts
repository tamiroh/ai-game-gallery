import * as T from "three";
import { dice, TAU, wharf, type Point } from "./map";
import type { Scenery } from "./scenery";
import { Fx, type V } from "./kit";
import { iron } from "./scenery";
import { waterLevel } from "./water";

const gold: V = [1, 0.48, 0.086],
  pink: V = [1, 0.078, 0.28],
  white: V = [1, 0.803, 0.51];
const mint: V = [0.057, 1, 0.677],
  blue: V = [0.199, 0.347, 1],
  violet: V = [0.711, 0.124, 1];
const blooms = [
  { time: 1.3, x: 43, y: 43, z: 1588, r: 31, petal: pink, center: gold },
  { time: 3.66, x: -47, y: 51, z: 1603, r: 39, petal: mint, center: violet },
  { time: 5.919, x: 18, y: 41, z: 1580, r: 31, petal: blue, center: white },
  { time: 6.221, x: -9, y: 61, z: 1616, r: 51, petal: gold, center: pink },
  { time: 6.518, x: -37, y: 29, z: 1572, r: 24, petal: pink, center: mint },
];
const vertexShader = `
  attribute vec3 velocity,lightColor;
  attribute vec4 timing;
  uniform float t,pixel,dark,reflected;
  varying vec3 spark;
  varying float alpha;
  void main(){
    float dt=mod(t-timing.x+9.65,8.)-1.65;
    float trail=timing.z;
    float age=dt-trail;
    float seed=timing.w;
    float life=timing.y;
    vec3 pos=position;
    float width=1.;
    spark=lightColor;
    alpha=0.;
    if(life<0.){
      float p=clamp(1.+age/1.195,0.,1.);
      pos.y=mix(-1.67,pos.y,p*(1.277-.277*p));
      pos.x+=.132*sin(p*31.+seed*3.);
      pos.z+=.257*cos(p*23.);
      width=1.181-1.79*trail;
      alpha=smoothstep(-1.196,-1.05,age)*(1.-smoothstep(-.022,.021,age))*exp(-8.31*trail);
      spark+=vec3(.12)*sin(t*23.);
    }else if(life==0.){
      alpha=smoothstep(-.027,.022,dt)*(1.-smoothstep(.035,.91,dt));
      width=velocity.x+dt*19.;
    }else{
      float p=max(0.,age);
      float burst=1.-exp(-1.79*p);
      pos+=velocity*burst;
      pos.x+=p*p*(.718+seed*.14);
      pos.y-=p*p*(3.681+seed*.971);
      float twinkle=sin(t*24.+seed*123.);
      float bright=1.-smoothstep(life*.48,life,dt);
      float fade=exp(-trail*(4.8+seed*4.12));
      alpha=bright*fade*smoothstep(-.012,.035,age)*(.81+.19*twinkle);
      width=(.48+.893*fade+seed*.41)*(.785+.29*bright+.231*twinkle);
      if(trail>.215)alpha*=smoothstep(-.53,.61,twinkle);
      spark=mix(spark,vec3(1.,.448,.082),min(.584,trail*1.138));
    }
    if(alpha<.002){
      gl_Position=vec4(2.,2.,2.,1.);
      gl_PointSize=1.;
      return;
    }
    vec4 eye=modelViewMatrix*vec4(pos,1.);
    float size=width*pixel*projectionMatrix[1][1]*.5/max(.1,-eye.z);
    alpha*=smoothstep(.117,.61,dark)*min(1.,size*.676)*(1.-smoothstep(187.,1050.,-eye.z));
    gl_PointSize=clamp(size*(reflected>.1?.73:1.),1.45,487.);
    gl_Position=projectionMatrix*eye;
  }`;
const fragmentShader = `
  varying vec3 spark;
  varying float alpha;
  void main(){
    vec2 q=2.*gl_PointCoord-1.;
    float r=dot(q,q);
    if(r>1.)discard;
    float core=exp(-r*15.);
    float glow=exp(-r*4.3);
    gl_FragColor=vec4(spark*(.45*glow+1.68*core)+vec3(.26)*core*core,alpha);
  }`;
export function skyshow(s: Scenery) {
  const data: number[] = [],
    rng = dice(92376);
  const k = s.kit;
  blooms.forEach(({ x, y, z, time, r, petal, center }, i) => {
    x += wharf.x;
    const start = time - Math.hypot(wharf.x - x, z - wharf.z, y) / 343;
    k.box(x, waterLevel + 0.048, z, 9.611, 0.697, 5.524, iron);
    k.box(x, waterLevel + 0.492, z, 9.735, 0.209, 5.71, 0x38486a);
    for (const side of [-1, 1]) {
      k.post(x + side * 4.5, waterLevel + 0.54, z, 0.086, 1.261, iron);
      k.post(x + side * 4.5, waterLevel + 1.8, z, 0.138, 0.341, 0xff5432, Fx.lamp);
    }
    for (let n = 0; n < 7; n++) k.post(x + n - 3, waterLevel + 0.52, z, 0.269, 1.16, iron);
    for (let t = 0; t <= 33; t++) data.push(x, y, z, 0, 0, 0, ...gold, start, -1, t * 0.011, 0);
    for (const [width, bright] of [
      [18, 0.711],
      [65, 0.139],
      [95, 0.038],
    ]) {
      data.push(x, y, z, width, 0, 0, ...petal.map((c) => bright * c), start, 0, 0, 0);
    }
    for (let j = 0; j < 283; j++) {
      const inner = j < 64;
      const ring = i === 2 && j > 180;
      const theta = ring ? (j * TAU) / 103 : j * 2.39996;
      const up = ring ? Math.sin(theta) : inner ? (j + 0.5) / 32 - 1 : ((j - 64 + 0.5) / 219) * 2 - 1;
      const latitude = ring ? 1 : Math.sqrt(Math.max(0, 1 - up * up));
      const power = r * (ring ? 0.84 : inner ? 0.432 : 1) * (0.944 + rng() * 0.112);
      const v: V = [
        power * latitude * Math.cos(theta),
        power * up,
        ring ? power * 0.274 * Math.cos(theta) : power * latitude * Math.sin(theta),
      ];
      const color = ring ? gold : rng() < 0.096 ? white : inner ? center : petal;
      const life = (1.672 + rng() * 0.816) * (inner ? 0.73 : i === 3 ? 1.304 : 1);
      const flicker = rng();
      for (let n = 0; n < 19; n++) {
        const trail = 0.0093 * n + 0.00102 * n * n;
        data.push(x, y, z, ...v, ...color, start, life, trail, flicker);
      }
    }
  });
  s.flush(765);
  const uniforms = {
    t: { value: 0 },
    pixel: { value: 680 },
    dark: s.view.light.dark,
    reflected: s.view.light.reflected,
  };
  const m = new T.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    depthWrite: false,
    transparent: true,
    blending: T.AdditiveBlending,
  });
  const g = new T.BufferGeometry();
  const attr = new T.InterleavedBuffer(new Float32Array(data), 13);
  for (const [i, key] of ["position", "velocity", "lightColor", "timing"].entries()) {
    g.setAttribute(key, new T.InterleavedBufferAttribute(attr, i === 3 ? 4 : 3, i * 3));
  }
  g.boundingSphere = new T.Sphere(new T.Vector3(wharf.x, 38, 1593), 152);
  const sparks = new T.Points(g, m);
  sparks.renderOrder = 6;
  s.view.scene.add(sparks);
  return (time: number, p: Point) => {
    sparks.visible = p.z > 665 && s.view.light.dark.value > 0.121;
    uniforms.pixel.value = s.view.renderer.domElement.height;
    uniforms.t.value = time % 8;
  };
}
