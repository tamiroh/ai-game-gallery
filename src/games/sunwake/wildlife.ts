import * as T from "three";
import { random, colors, lighting } from "./environment";
import { channel, speed } from "./coast";

function manta() {
  const g = new T.PlaneGeometry(1, 1, 72, 52);
  const attr = g.getAttribute("position");
  for (let i = 0; i < attr.count; i++) {
    const wing = attr.getX(i) * 2;
    const strip = attr.getY(i) + 0.5;
    const u = Math.abs(wing);
    const width = (1 - u) ** 1.2;
    const feeler = Math.exp(-((u - 0.123) ** 2) * 1150);
    const head = width * 14 + feeler * 4;
    const tail = width * 14 + Math.exp(-u * 16) * 6 + Math.exp(-u * 150) * 30;
    const x = (head + tail) * strip - tail - 7 * u * u;
    const y = 3 * Math.sin(Math.PI * strip) * Math.exp(-u * 4) + 1.7 * feeler * strip;
    attr.setXYZ(i, x, y, wing * 36);
  }
  return new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: lighting,
      side: T.DoubleSide,
      vertexShader: `
    uniform float clock;
    varying vec2 v;
    varying vec3 pos;
    void main(){
     v=uv;
     vec3 p=position;
     float phase=clock*1.7+modelMatrix[3].z*.02;
     p.y+=sin(phase+.04*p.x-abs(p.z)*.065)*pow(abs(p.z)/36.,1.34)*15.;
     p.y+=sin(phase+p.x*.15)*smoothstep(13.,46.,-p.x)*6.;
     pos=(modelMatrix*vec4(p,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,
      fragmentShader:
        colors +
        `
    varying vec2 v;
    varying vec3 pos;
    void main(){
     float u=abs(v.x-.5)*2.;
     float edge=min(min(v.y,1.-v.y),1.-u);
     vec3 base=mix(vec3(.12,.22,.61),vec3(.09,.9,.95),pow(u,2.));
     float bands=sin(26.*v.y+10.*u+2.*sin(u*9.)-clock*1.5);
     base+=vec3(.02,.19,.18)*bands;
     vec2 p=vec2(u,v.y)*vec2(37.,18.);
     float spot=smoothstep(.73,.92,hash(floor(p)))*(1.-smoothstep(.04,.18,length(fract(p)-.5)));
     base+=vec3(.48,.88,.8)*(exp(-edge*16.)+spot*1.6);
     base+=vec3(.6,.8,.9)*exp(-u*29.);
     gl_FragColor=vec4(fog(base,pos),1.);
    }`,
    }),
  );
}
export function wildlife(scene: T.Scene) {
  const rng = random(167);
  const birds = new T.BufferGeometry();
  birds.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [
        0, 0, -0.65, 0.88, 0.36, 0.1, 0, 0, 0.3, 0.88, 0.36, 0.1, 1.88, 0.15, 0.62, 0.82, 0.28, 0.53, 0.88, 0.36, 0.1,
        0.82, 0.28, 0.53, 0, 0, 0.3, 0, 0, -0.65, -0.88, 0.36, 0.1, 0, 0, 0.3, -0.88, 0.36, 0.1, -1.88, 0.15, 0.62,
        -0.82, 0.28, 0.53, -0.88, 0.36, 0.1, -0.82, 0.28, 0.53, 0, 0, 0.3, 0, 0, -0.81, 0.185, 0, 0.52, -0.185, 0, 0.52,
      ],
      3,
    ),
  );
  const flock = new T.InstancedMesh(
    birds,
    new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: lighting,
      vertexShader: `
   uniform float clock;
   varying vec3 pos;
   varying float tone;
   void main(){
    vec3 p=position;
    tone=abs(p.x);
    p.y+=tone*sin(clock*5.+instanceMatrix[3].z)*.32;
    pos=(instanceMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,
      fragmentShader:
        colors +
        `
   varying vec3 pos;
   varying float tone;
   void main(){
    vec3 c=mix(vec3(1.,.98,.94),vec3(.04,.13,.25),smoothstep(1.28,1.39,tone));
    gl_FragColor=vec4(fog(c*(1.-dusk*.28),pos),1.);
   }`,
    }),
    96,
  );
  flock.frustumCulled = false;
  scene.add(flock);
  const flocks = Array.from({ length: 96 }, (_, i) => {
    const j = Math.floor(i / 8);
    const s = 347 + j * 344;
    const side = j % 2 ? 1 : -1;
    return { x: channel(s) + side * 7 + (i % 8) * 5, z: -s + rng() * 29, y: 14 + (j % 4) * 14 + rng() * 6, side };
  });
  const ray = manta();
  const school = [69, 78, 89, 97].flatMap((t, j) =>
    [1, 0.48, 0.32].map((size, i) => {
      const m = ray.clone();
      const s = (t + i * 0.62) * speed,
        side = j % 2 ? 1 : -1;
      m.scale.setScalar(size);
      m.rotation.y = side === 1 ? 0.84 : 2.24;
      scene.add(m);
      return { m, s, side, i };
    }),
  );
  const dummy = new T.Object3D();
  return (s: number, time: number) => {
    let count = 0;
    for (const bird of flocks) {
      const d = -bird.z - s;
      if (d > 550 || d < -90) continue;
      dummy.position.set(bird.x - bird.side * d * 0.25, bird.y + Math.cos(time * 1.7 + bird.z), bird.z - d * 0.12);
      dummy.rotation.y = -bird.side * 1.03;
      dummy.updateMatrix();
      flock.setMatrixAt(count++, dummy.matrix);
    }
    flock.count = count;
    flock.instanceMatrix.needsUpdate = true;
    for (const { m, s: at, side, i } of school) {
      const d = at - s;
      m.visible = d < 890 && d > -160;
      m.position.set(
        channel(at) + side * (45 - d * 0.29 - i * 33),
        71 + Math.sin(time * 1.7 + i) * 5 + i * 9,
        -at + d * 0.26,
      );
      m.rotation.x = 0.34 * side;
      m.rotation.z = 0.14 * Math.cos(time * 1.7);
    }
  };
}
