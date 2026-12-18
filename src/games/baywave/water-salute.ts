import * as T from "three";
import type { Grounds } from "./grounds";
import { fireMonitors, jetSample } from "./hose";
import { dice, TAU } from "./map";

const rate = 32,
  slices = 232,
  points = 88;
const vertexShader = `
  attribute vec4 source,target,segment;
  varying vec3 tint;
  varying float opacity;
  uniform float pulse,pixel,dark,dusk,wet,reflected;
  uniform vec3 lightDir;
  void main(){
    float phase=pulse+position.z;
    float f=fract(phase);
    float id=mod(floor(phase)-segment.z,1024.);
    float age=(segment.z+f)/32.;
    float hit=mix(segment.x,segment.y,f);
    vec4 samplePoint=mix(source,target,f);
    if(samplePoint.w<=.001||hit>1.32||reflected>2.5){
      gl_Position=vec4(2.,2.,2.,1.);
      gl_PointSize=1.;
      return;
    }
    float a=position.x+id*2.39996;
    vec2 dir=vec2(sin(a),cos(a));
    float seed=fract(dot(dir,vec2(48.036,31.491))+position.y*71.2);
    float r=position.y;
    float cloud=r*r;
    float breakup=smoothstep(.361,3.116,age);
    float spread=(.056+.166*age+.044*age*age)*(r*cloud*1.26+.105);
    vec3 offset=vec3(dir.x,seed-.42,dir.y)*spread;
    float width=mix(.247,.083,cloud)+breakup*(.142+seed*.183);
    float weight=mix(.645,.139,cloud)*(1.-.628*breakup);
    if(hit>.0){
      float spray=hit*5.19;
      float leap=hit*(6.721*seed-5.76*hit);
      offset.xz+=dir*spray*(.46+.639*r);
      offset.y= max(.139+.051*sin(37.*r+hit*7.),leap)+.592*offset.y;
      width=.277+seed*.35+hit*.219;
      weight=(.3+.159*seed)*(1.-smoothstep(.193,1.32,hit));
    }
    vec3 world=samplePoint.xyz+offset;
    vec4 eye=modelViewMatrix*vec4(world,1.);
    vec3 direction=normalize((modelMatrix*vec4(world,1.)).xyz-cameraPosition);
    float sun=dot(direction,lightDir);
    float prism=1.-smoothstep(.014,.092,abs(sun+.746));
    vec3 bands=.5+.5*cos(66.*(sun+.731)+vec3(.0,2.124,4.174));
    float glint=pow(max(0.,sun),14.);
    vec3 warm=mix(vec3(.78,.948,1.),vec3(1.,.892,.772),dusk);
    vec3 sheen=mix(warm,vec3(.536,.767,.887),wet)+glint*.76;
    sheen+=prism*breakup*(bands-.436)*.727*(1.-wet);
    vec3 show=.826+.411*cos(vec3(0.,4.18879,2.09439)+segment.w*2.09439+pulse*.01227185-age*.72);
    tint=mix(sheen,show,dark)*(.51+.336*seed+.067*step(.9,r));
    float scale=(reflected>.1?.734:1.)*pixel*projectionMatrix[1][1]*.5/max(.1,-eye.z);
    float size=width*scale;
    gl_PointSize=clamp(size,1.427,137.);
    opacity=samplePoint.w*weight*min(1.,size*.701)*smoothstep(.138,1.163,-eye.z);
    gl_Position=projectionMatrix*eye;
  }`;
const fragmentShader = `
  varying vec3 tint;
  varying float opacity;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float h=1.-dot(p,p);
    if(h<0.)discard;
    gl_FragColor=vec4(tint*(.84+.233*h),opacity*h);
  }`;
export function waterSalute(g: Grounds) {
  const { view } = g.s;
  const uniforms = {
    pulse: { value: 0 },
    pixel: { value: 0 },
    lightDir: view.light.lightDir,
    dark: view.light.dark,
    dusk: view.light.dusk,
    wet: view.light.wet,
    reflected: view.light.reflected,
  };
  const material = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    depthWrite: false,
    transparent: true,
  });
  const geo = new T.InstancedBufferGeometry();
  const random = dice(39548);
  const data = new Float32Array(points * 3);
  for (let i = 0; i < points; i++) {
    data[i * 3] = random() * TAU;
    data[i * 3 + 1] = random();
    data[i * 3 + 2] = (i + random()) / points;
  }
  geo.setAttribute("position", new T.BufferAttribute(data, 3));
  geo.instanceCount = fireMonitors.length * slices;
  const channel = (name: string) => {
    const attribute = new T.InstancedBufferAttribute(new Float32Array(geo.instanceCount * 4), 4);
    attribute.setUsage(T.DynamicDrawUsage);
    geo.setAttribute(name, attribute);
    return attribute;
  };
  const source = channel("source"),
    target = channel("target"),
    segment = channel("segment");
  geo.boundingSphere = new T.Sphere(new T.Vector3(0, 17, 32), 93);
  const spray = new T.Points(geo, material);
  spray.position.set(g.x, 0, g.z);
  spray.renderOrder = 4;
  view.scene.add(spray);
  return (time: number) => {
    const eye = view.camera.position;
    spray.visible = (eye.x - g.x) ** 2 + (eye.z - g.z - 31) ** 2 + eye.y ** 2 < 421 ** 2;
    if (!spray.visible) return;
    uniforms.pulse.value = (time % 32) * rate;
    uniforms.pixel.value = view.renderer.domElement.height;
    let i = 0;
    for (const m of fireMonitors) {
      let a = jetSample(m, time, 0);
      for (let j = 0; j < slices; j++) {
        const b = jetSample(m, time, (j + 1) / rate);
        if (a.flow + b.flow > 0.001 && a.splash < 1.32) {
          source.setXYZW(i, a.x, a.y, a.z, a.flow);
          target.setXYZW(i, b.x, b.y, b.z, b.flow);
          segment.setXYZW(i, a.splash, b.splash, j, m.side);
          i++;
        }
        a = b;
      }
    }
    source.needsUpdate = target.needsUpdate = segment.needsUpdate = true;
    geo.instanceCount = i;
  };
}
