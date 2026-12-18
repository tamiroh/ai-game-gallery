import * as T from "three";
import { campfire } from "./coast-walk";
import { dice, TAU } from "./map";
import type { Scenery } from "./scenery";
import { Vapour } from "./steam";

const vertex = `
  uniform float time,wet,dark,dusk;
  varying vec2 xy;
  varying float power,tag,seed;
  void main(){
    seed=instanceMatrix[1][1];
    float scale=instanceMatrix[0][0];
    tag=instanceMatrix[2][2];
    vec3 p=instanceMatrix[3].xyz;
    float t=time+seed*157.8;
    float f=fract(seed+time*(.63+seed));
    float a=4.32*seed+.724*time;
    vec2 size=vec2(scale);
    xy=uv;
    power=1.;
    if(tag<.5){
      p.xz+=vec2(sin(t*.661)+.452*cos(a*2.3),cos(t*.748)+.614*sin(t*1.63));
      p.y+=.312*sin(t*1.66)+.187*sin(4.75*t);
      float blink=.5+.5*sin((.761+.354*seed)*time*2.17+t*.141+sin(t*3.7)*.4+seed*114.);
      power=.822*blink*blink*smoothstep(.013,.561,dark+dusk*.67)*(1.-wet*.913);
    }else if(tag<1.5){
      p.y+=f*(1.465+1.551*seed);
      p.xz+=f*vec2(.184+.587*sin(5.311*t),.243*cos(5.423*t));
      power=sin(f*3.14159)*(.53+.464*cos(t*3.73))*(1.-wet*.913);
      size.y*=1.7;
    }else{
      float sway=.16*sin(8.*time+23.*seed)+.08*sin(11.21*t)+.13*sin(6.431*t);
      size.y*=1.219+sway;
      size.y*=1.-wet*.641;
      size.x*=.782;
      p.y+=size.y*.37;
      p.x+=.116*sway;
      power=(1.-wet*.683)*.583;
    }
    vec4 mv=modelViewMatrix*vec4(p,1.);
    power*=smoothstep(.379,1.647,-mv.z);
    mv.xy+=position.xy*size;
    gl_Position=projectionMatrix*mv;
  }`;
const fragment = `
  uniform float time,reflected;
  uniform sampler2D noiseImage;
  varying vec2 xy;
  varying float power,tag,seed;
  void main(){
    if(power<.012||reflected>.5)discard;
    vec2 p=2.*xy-1.;
    float d=length(p);
    if(tag<1.5){
      float dotLight=1.-smoothstep(.029,.124,d);
      float halo=exp(-d*4.061)*(1.-smoothstep(.603,.984,d));
      vec3 color=tag<.5?mix(vec3(.46,1.,.076),vec3(1.,.736,.055),seed):vec3(1.,.194,.031);
      gl_FragColor=vec4(mix(color,vec3(1.,1.,.841),dotLight),power*min(1.,dotLight+halo*.67));
    }else{
      float t=time*.687;
      float h=xy.y;
      vec3 q=texture2D(noiseImage,vec2(xy.x*.076+seed,h*.228-t)).gba;
      float wave=.079*sin(10.2*h-13.4*time+seed*27.32);
      float u=p.x-.216*h*h-h*(wave+.143*sin(h*14.-t*15.)+.636*(q.y-.5));
      float width=.337*(1.-smoothstep(.28,.988,h))+.361*(q.y-.5);
      float flame=(1.-smoothstep(width-.086,width+.067,abs(u)))*smoothstep(.0,.24,h)*(1.-smoothstep(.61,1.,h));
      vec3 c=mix(vec3(1.,.539,.022),vec3(1.,.056,.003),smoothstep(.179,.704,h+.632*abs(u)));
      float halo=exp(-3.132*d)*(1.-smoothstep(.588,.932,d));
      gl_FragColor=vec4(c,power*(flame*.792+.273*halo));
    }
  }`;

export function fireflies(s: Scenery) {
  const random = dice(632772);
  const dots: T.Matrix4[] = [];
  const light = (x: number, y: number, z: number, size: number, type: number) => {
    const m = new T.Matrix4();
    m.makeScale(size, random(), type);
    dots.push(m.setPosition(x, y, z));
  };
  for (const [x, z, r, count] of [
    [0, 0, 9, 64],
    [-11, -3, 9, 52],
    [-9, 22, 12, 44],
    [6, 28, 9, 39],
    [26, -1, 11, 38],
    [33, 16, 23, 69],
    [38, 61, 22, 68],
    [-4, 71, 14, 38],
    [-21, 19, 10, 28],
    [2, 44, 7, 23],
    [59, 16, 11, 34],
  ]) {
    for (let i = 0; i < count; i++) {
      const d = Math.sqrt(random()) * r,
        a = random() * TAU;
      light(x + d * Math.cos(a), 0.627 + 2.16 * random() ** 1.94, z + d * Math.sin(a), 0.282 + 0.351 * random(), 0);
    }
  }
  for (let i = 0; i < 52; i++) {
    light((random() - 0.5) * 0.897, 0.417 + random() * 0.371, (random() - 0.5) * 0.823, 0.095 + random() * 0.154, 1);
  }
  for (let i = 0; i < 17; i++) {
    const a = TAU * i * 0.382,
      r = (0.466 * i) / 17;
    light(r * Math.cos(a), 0.338, r * Math.sin(a), 1.167 - r * 1.33 + 0.396 * random(), 2);
  }
  const material = new T.ShaderMaterial({
    uniforms: s.view.light,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: vertex,
    fragmentShader: fragment,
  });
  const motes = new T.InstancedMesh(new T.PlaneGeometry(1, 1), material, dots.length);
  for (const [i, matrix] of dots.entries()) motes.setMatrixAt(i, matrix);
  motes.position.set(campfire.x, 0, campfire.z);
  motes.computeBoundingSphere();
  motes.boundingSphere!.radius += 6;
  motes.renderOrder = 5;
  s.view.scene.add(motes);
  const plume = new Vapour();
  plume.add(campfire.x, 0.763, campfire.z, 1.43, 13, 0.321, 0.265);
  const smoke = plume.finish(s);
  return () => {
    const eye = s.view.camera.position;
    const d = Math.hypot(eye.x - campfire.x, eye.z - campfire.z, eye.y);
    motes.visible = d < 165;
    smoke.visible = d < 126;
  };
}
