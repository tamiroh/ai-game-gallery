import * as T from "three";
import { channel, speed } from "./coast";
import { lighting, random } from "./environment";

export const duration = 98.5;
const radius = 11;
const marks = [
  [0, 31],
  [1, 31],
  [12, 33],
  [23, 39],
  [16, 45],
  [0, 42],
  [-18, 33],
  [-27, 21],
  [-17, 13],
  [2, 12],
  [21, 15],
  [30, 31],
  [14, 42],
  [-7, 46],
  [-24, 39],
  [-15, 27],
  [3, 16],
  [24, 14],
  [36, 28],
  [16, 44],
  [-8, 52],
  [-31, 44],
  [-38, 29],
  [-15, 20],
  [13, 12],
  [34, 23],
  [15, 35],
  [-16, 27],
  [-30, 12],
  [-9, 11],
  [18, 24],
  [2, 44],
  [-18, 54],
  [-31, 47],
  [-16, 37],
  [9, 31],
  [29, 37],
  [14, 50],
  [-12, 43],
  [-27, 25],
  [-6, 11],
  [24, 18],
  [32, 39],
  [8, 53],
  [-23, 45],
  [-34, 23],
  [-9, 13],
  [0, 27],
];
export const gates = marks.flatMap(([x, y], i) => {
  const t = 2 + i * 2;
  const next = marks[i + 1];
  const mark = (time: number, a: number, b: number) => ({ time, x: a, y: b });
  const gate = mark(t, x, y);
  if (next && [10, 14, 16, 18, 20, 22, 24, 25, 27, 29, 36, 38, 40, 41, 42, 43, 44, 45, 46].includes(i))
    return [gate, mark(t + 1, (x + next[0]) * 0.5, (y + next[1]) * 0.5)];
  return [gate];
});

export function course(scene: T.Scene) {
  const plane = new T.PlaneGeometry(radius * 4.2, radius * 4.2);
  const shader = `
  uniform float left,hit,beat,clock,dusk,night;
  varying vec2 point;
  float band(float d,float w){return 1.-smoothstep(w,w+fwidth(d),abs(d));}
  void main(){
   vec2 p=point*4.2;
   float r=length(p),a=atan(p.y,p.x);
   float pass=max(-left,0.);
   float gap=r-1.-pass*2.;
   float alpha=(1.-smoothstep(2.,5.9,left))*(1.-smoothstep(.0,.32,pass));
   float plasma=sin(a*13.+clock*8.)+.41*sin(a*27.-clock*15.)+.23*sin(a*56.+clock*17.);
   float core=band(gap,.018);
   float arc=band(gap+.081+.025*plasma,.004)*(.65+.35*sin(7.*a-4.*clock));
   float edge=band(gap,.052);
   float stroke=band(gap-.12,.007)*step(-.5,cos(8.*a-clock*2.));
   float glow=exp(-abs(gap)*8.);
   float timing=1.14+clamp(left*.62,.0,.80);
   vec2 q=abs(p);
   float diamond=abs(max(q.x,q.y)-timing)+min(q.x,q.y);
   float d=band(diamond,.12);
   float spark=band(diamond,.071);
   float dotTarget=band(r-.26,.009)*step(0.,cos(4.*a));
   float rays=step(.984,cos(a*64.))*(1.-smoothstep(.113,.17,gap))*step(.07,gap);
   float glint=pow(max(0.,cos(3.*a+clock*4.)),56.)*exp(-abs(gap)*14.);
   float flare=pow(max(0.,cos(4.*a)),200.)*exp(-abs(gap)*6.);
   vec3 gold=mix(vec3(1.,.31,.006),vec3(1.,.81,.074),.43+.33*cos(a*3.+clock*3.));
   if(hit>0.)gold=vec3(.17,.76,1.);
   vec3 rgb=mix(gold,vec3(1.,.985,.82),max(core,spark));
   float backlit=dusk*(1.-night);
   float outline=band(gap,.068+backlit*.025)-edge;
   rgb=mix(rgb,vec3(.52,.12,.008),outline*(.78+.21*backlit));
   rgb+=vec3(1.,.91,.68)*(glint*2.7+flare+arc*.8);
   float opacity=max(max(edge+(.85+.15*backlit)*outline,d),max(stroke*.99,dotTarget*.8));
   opacity=max(opacity,glow*(.38+beat*.36)+rays*.76+arc+glint+flare);
   if(pass>0.&&hit<0.)opacity*=.12;
   gl_FragColor=vec4(rgb,alpha*clamp(opacity,.0,1.));
  }
`;
  const rings = gates.map((gate) => {
    const ring = new T.Mesh(
      plane,
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { ...lighting, left: { value: 2 }, hit: { value: 0 } },
        vertexShader: `varying vec2 point;
     void main(){point=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: shader,
      }),
    );
    ring.layers.set(1);
    ring.position.set(channel(gate.time * speed) + gate.x, gate.y, -gate.time * speed);
    scene.add(ring);
    return ring;
  });
  const randomFloat = random(280);
  const debris = new T.InstancedBufferGeometry();
  const chip = new T.PlaneGeometry(2, 2);
  debris.setAttribute("position", chip.attributes.position);
  debris.setIndex(chip.index);
  debris.instanceCount = 530;
  debris.setAttribute(
    "seed",
    new T.InstancedBufferAttribute(Float32Array.from({ length: debris.instanceCount * 4 }, randomFloat), 4),
  );
  const sparks = new T.Mesh(
    debris,
    new T.ShaderMaterial({
      uniforms: { age: { value: 0 }, special: { value: 0 } },
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader: `
    attribute vec4 seed;
    uniform float age,special;
    varying vec2 uvp;
    varying float opacity;
    varying vec3 hue;
    void main(){
      float t=max(age-seed.z*.084,0.);
      float angle=seed.x*6.283185+special*t*(seed.y-.5);
      vec2 dir=vec2(sin(angle),cos(angle));
      float speed=seed.y*39.+14.;
      float radius=4.+seed.w*7.+t*speed;
      vec3 p=vec3(dir*radius,-t*(seed.z*54.+9.));
      p.y-=t*t*12.;
      vec4 mv=modelViewMatrix*vec4(p,1.);
      vec2 heading=normalize(mv.xy+dir*3.);
      float w=.044+.118*seed.z*seed.z;
      float len=w+speed*(.014+seed.w*.048)*smoothstep(.0,.08,t);
      mv.xy+=heading*position.x*len+vec2(-heading.y,heading.x)*position.y*w;
      uvp=position.xy;
      opacity=(1.-smoothstep(.02,.32+seed.w*.6,t))*smoothstep(.0,.02,t);
      hue=mix(vec3(1.,.34,.055),vec3(1.,.96,.48),seed.z);
      hue=mix(hue,vec3(.19,.89,1.),special*step(.51,seed.w));
      gl_Position=projectionMatrix*mv;
    }`,
      fragmentShader: `
    varying vec2 uvp;
    varying float opacity;
    varying vec3 hue;
    void main(){
      vec2 p=abs(uvp);
      float f=(1.-p.x*p.x)*(1.-p.y);
      gl_FragColor=vec4(hue+.35*pow(f,4.),1.5*f*opacity);
    }`,
    }),
  );
  sparks.layers.set(1);
  sparks.frustumCulled = false;
  scene.add(sparks);
  let last = -1;
  return {
    reset() {
      last = -1;
      for (const r of rings) r.material.uniforms.hit.value = 0;
    },
    judge(index: number, x: number, y: number, roll: boolean) {
      const g = gates[index];
      const error = Math.hypot(g.x - x, g.y - y);
      const success = error < radius;
      rings[index].material.uniforms.hit.value = success ? 1 : -1;
      if (success) {
        last = index;
        sparks.material.uniforms.special.value = Number(roll);
      }
      return success ? (error < radius * 0.45 ? 2 : 1) : 0;
    },
    update(t: number, playing: boolean) {
      for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        const left = gates[i].time - t;
        ring.visible = playing && left < 6 && left > -0.34;
        if (ring.visible) ring.material.uniforms.left.value = left;
      }
      const since = last >= 0 ? t - gates[last].time : 2;
      sparks.visible = playing && since < 0.83;
      if (!sparks.visible) return;
      sparks.position.copy(rings[last].position);
      sparks.material.uniforms.age.value = since;
    },
  };
}

export function streamers(scene: T.Scene, craft: T.Group) {
  const count = 52;
  const traces = [-1, 1].map((side) => {
    const vertices = new T.BufferAttribute(new Float32Array(count * 6), 3);
    const g = new T.BufferGeometry();
    const uv = [],
      index = [];
    for (let i = 0; i < count; i++) {
      const j = i * 2;
      if (i) index.push(j - 2, j - 1, j, j, j - 1, j + 1);
      uv.push(0, i / count, 1, i / count);
    }
    g.setIndex(index);
    g.setAttribute("position", vertices);
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    const mesh = new T.Mesh(
      g,
      new T.ShaderMaterial({
        transparent: true,
        side: T.DoubleSide,
        depthWrite: false,
        uniforms: { strength: { value: 0 } },
        vertexShader: `varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec2 v; uniform float strength;
    void main(){
     float f=1.-abs(v.x*2.-1.);
     vec3 energy=mix(vec3(.28,.81,1.),vec3(1.,.52,.07),step(.5,v.x));
     vec3 col=mix(vec3(.78,.9,1.),energy,strength)+pow(f,7.)*strength;
     gl_FragColor=vec4(col,f*(1.-v.y)*(.71+.75*strength));
    }`,
      }),
    );
    mesh.frustumCulled = false;
    mesh.layers.set(1);
    scene.add(mesh);
    return { mesh, vertices, side, points: Array.from({ length: count }, () => new T.Vector3()) };
  });
  const tip = new T.Vector3(),
    spread = new T.Vector3();
  return (active: boolean, trick: number, reset: boolean) => {
    for (const { mesh, vertices, side, points } of traces) {
      mesh.visible = active;
      if (!active) continue;
      mesh.material.uniforms.strength.value = trick;
      tip
        .set(side * 5.64, 0.16, -0.1)
        .applyQuaternion(craft.quaternion)
        .add(craft.position);
      points.unshift(points.pop()!.copy(tip));
      if (reset) for (const p of points) p.copy(tip);
      for (let i = 0; i < count; i++) {
        const p = points[i];
        spread.subVectors(p, craft.position).setZ(0);
        spread.x += side * 5;
        spread.normalize().multiplyScalar(0.13 + i * 0.013 + trick * 0.41);
        vertices.setXYZ(i * 2, p.x - spread.x, p.y - spread.y, p.z);
        vertices.setXYZ(i * 2 + 1, p.x + spread.x, p.y + spread.y, p.z);
      }
      vertices.needsUpdate = true;
    }
  };
}
