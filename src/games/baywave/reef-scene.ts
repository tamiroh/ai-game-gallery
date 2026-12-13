import * as T from "three";
import { dice, TAU } from "./map";
import type { Scenery } from "./scenery";
import { Kit } from "./kit";
import { type Dive, reefCenter, floor } from "./reef";
import { exhibits, damselfish, jelly } from "./marine-life";
import { reefMaterial } from "./reef-light";
import { reefscape, submerged } from "./reefscape";

const { sin, cos } = Math;
function schools(root: T.Group, paint: T.ShaderMaterial) {
  const k = new Kit(),
    r = dice(973);
  const palette = [
    [0xffd432, 0x263880, 0xff6f32],
    [0x67d2e9, 0x0e4b7a, 0xffda50],
    [0x312683, 0x79ffe1, 0xf54b34],
  ];
  const fleet = palette.map(([color, stripes, fin], i) => {
    damselfish(k, color, stripes, fin, i + 1);
    const mesh = submerged(new T.InstancedMesh(k.build(), paint, 320));
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    root.add(mesh);
    return mesh;
  });
  jelly(k, false);
  const bloom = submerged(new T.InstancedMesh(k.build(), paint, 36));
  bloom.frustumCulled = false;
  root.add(bloom);
  const centers = [
    [1, -35],
    [-8, -48],
    [5, -52],
    [22, -31],
    [32, -5],
    [-17, -14],
    [-51, -24],
    [-57, 13],
    [-66, -38],
    [41, 18],
    [-35, 53],
    [82, 31],
    [8, 47],
    [35, 46],
    [78, 43],
    [68, -17],
    [-26, -35],
    [4, 19],
    [-46, 28],
    [61, -48],
    [-14, 68],
    [-78, -7],
    [21, -6],
    [-36, -27],
  ];
  const clusters = centers.map(([x, z], i) => {
    const kind = i % 3,
      base = Math.min(-3.132, floor(x, z) * (0.336 + 0.417 * r()));
    const school = Array.from({ length: 14 + Math.floor(18 * r()) }, () => ({
      x: (r() - 0.5) * 5,
      z: (r() - 0.5) * 4,
      y: (r() - 0.5) * 2.36,
      scale: 0.36 + 0.467 * r(),
      a: r() * TAU,
    }));
    return { x, z, kind, base, school, phase: r() * TAU, rate: 0.123 + 0.277 * r(), d: 3 + r() * 6, rz: 2 + r() * 4 };
  });
  const lights = Array.from({ length: bloom.count }, () => ({
    x: -61 + (r() - 0.5) * 26,
    z: 50 + (r() - 0.5) * 26,
    y: -4 - r() * 15,
    s: 0.13 + r() * 0.531,
    t: r() * TAU,
  }));
  const m = new T.Matrix4(),
    scale = new T.Vector3();
  return (t: number, dx: number, dz: number) => {
    for (const m of fleet) m.count = 0;
    for (const { x, z, kind, base, school, phase, rate, d, rz } of clusters) {
      if ((x - dx) ** 2 + (z - dz) ** 2 > 38 ** 2) continue;
      const a = t * rate + phase,
        mesh = fleet[kind];
      for (const fish of school) {
        const u = a + 0.21 * sin(fish.a + phase + t * 1.143);
        const px = x + d * cos(u) + fish.x,
          pz = z + rz * sin(u) + fish.z;
        const py = Math.max(floor(px, pz) + 0.864, base + fish.y + sin(phase + fish.a + t * 0.647) * 0.526);
        m.makeRotationY(Math.atan2(-sin(u) * d, cos(u) * rz) + 0.116 * sin(t * 3 + fish.a));
        m.scale(scale.setScalar(fish.scale));
        m.setPosition(px, py, pz);
        mesh.setMatrixAt(mesh.count++, m);
      }
    }
    for (const m of fleet) m.instanceMatrix.needsUpdate = true;
    bloom.visible = (dx + 61) ** 2 + (dz - 50) ** 2 < 61 ** 2;
    if (bloom.visible) {
      lights.forEach((q, i) => {
        m.makeRotationY(q.t).scale(scale.setScalar(q.s));
        m.setPosition(q.x + sin(t * 0.23 + q.t), q.y + 1.131 * cos(q.t + t * 0.31), q.z + 0.771 * cos(q.t + t * 0.35));
        bloom.setMatrixAt(i, m);
      });
      bloom.instanceMatrix.needsUpdate = true;
    }
  };
}
function plankton(root: T.Group, t: T.IUniform<number>) {
  const data = [];
  const r = dice(636);
  for (let i = 0; i < 3841; i++) data.push(r() * 48 - 24, r() * 37 - 32, r() * 48 - 24);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(data, 3));
  const material = new T.ShaderMaterial({
    uniforms: { t, eye: { value: new T.Vector3() } },
    transparent: true,
    depthWrite: false,
    vertexShader: `
     uniform float t;
     uniform vec3 eye;
     varying float fade,bubble;
     void main(){
       vec3 p=position;
       bubble=step(.964,fract(abs(p.x)));
       p.xz+=vec2(.64*sin(t*.438+p.z),.37*cos(t*.328+p.x));
       p.y=mod(p.y+t*(.096+bubble*1.197),32.)-32.;
       p.xz=mod(p.xz-eye.xz,48.)-24.+eye.xz;
       vec4 cam=modelViewMatrix*vec4(p,1.);
       fade=(1.-smoothstep(10.,23.,length(cam.xyz)))*smoothstep(.51,2.,-cam.z);
       gl_PointSize=clamp((7.311+32.*bubble+sin(t*2.6+p.y)*3.)/max(.14,-cam.z),1.2,53.);
       gl_Position=projectionMatrix*cam;
     }`,
    fragmentShader: `
      varying float fade,bubble;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float d=length(p)*2.;
        float halo=(1.-smoothstep(.79,1.,d))*(.1+.54*smoothstep(.47,.85,d));
        float spec=1.-smoothstep(.033,.149,length(p+vec2(.18,.209)));
        float alpha=mix(.47*(1.-smoothstep(.02,1.,d)),halo+spec,bubble);
        gl_FragColor=vec4(.84,.98,1.,fade*alpha);
      }`,
  });
  const particles = submerged(new T.Points(g, material), false);
  particles.frustumCulled = false;
  root.add(particles);
  return (q: Dive) => material.uniforms.eye.value.set(q.x, q.y, q.z);
}
function assemble(s: Scenery, root: T.Group) {
  const { paint, depth } = reefMaterial(s.view.light);
  s.view.reefDepth = depth;
  const dome = new T.SphereGeometry(164, 32, 21).scale(-1, 1, 1);
  dome.setAttribute("tint", new T.Uint8BufferAttribute(new Uint8Array(dome.attributes.position.count * 4), 4));
  const sea = submerged(new T.Mesh(dome, paint), false);
  root.add(sea);
  const prepare = reefscape(root, paint);
  const exhibits3D = exhibits.map((fn) => {
    const k = new Kit();
    fn(k);
    const mesh = submerged(new T.Mesh(k.build(), paint));
    root.add(mesh);
    return mesh;
  });
  const move = schools(root, paint);
  const drift = plankton(root, paint.uniforms.t);
  return (q: Dive) => {
    const t = q.time;
    paint.uniforms.t.value = t;
    sea.position.set(q.x, q.y, q.z);
    prepare(q.x, q.z, s.view.camera);
    move(t, q.x, q.z);
    drift(q);
    q.wildlife.forEach(({ x, y, z, pitch, yaw, roll }, i) => {
      const mesh = exhibits3D[i];
      mesh.visible = (q.x - x) ** 2 + (q.z - z) ** 2 < 76 ** 2;
      mesh.position.set(x, y, z);
      mesh.rotation.set(pitch, yaw, roll, "YXZ");
    });
  };
}
export function coralReef(s: Scenery) {
  let root: T.Group | undefined, update: ReturnType<typeof assemble>;
  return (active: boolean, q: Dive) => {
    s.view.diving = active;
    if (!active) {
      if (root) root.visible = false;
      return;
    }
    if (!root) {
      root = new T.Group();
      root.position.set(reefCenter.x, reefCenter.y, reefCenter.z);
      update = assemble(s, root);
      s.view.scene.add(root);
    }
    root.visible = true;
    update(q);
  };
}
