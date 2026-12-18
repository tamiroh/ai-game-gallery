import * as T from "three";
import { type Park } from "./garden-plan";
import { type Grounds } from "./grounds";
import { Fx } from "./kit";
import { dice, TAU } from "./map";

const vertexShader = `
uniform float clock,pixel,dark,dusk,wet,reflected,stepRate;
uniform vec3 eveningA,eveningB;
attribute vec4 spout;
varying vec3 ink;
varying float opacity;
void main(){
  float age=2.*fract(clock*.5+position.x);
  float t=mod(clock+16.-age,16.);
  float slot=spout.z;
  float outside=spout.w;
  float beat=t*3.141593*.125;
  float phase=beat*stepRate-slot*2.;
  float crest=.5+.5*cos(phase);
  float puff=.5+.5*sin(beat*8.+slot*3.);
  float spread=smoothstep(10.,14.,t)-smoothstep(14.,16.,t);
  float wave=.346+.738*crest+.221*puff;
  float lift=mix(1.972*wave+.939*spread,.292+.817*puff+.449*spread,outside);
  float rise=sqrt(19.62*lift);
  float flight=(rise+sqrt(rise*rise+4.4145))/9.81;
  float splash=age-flight;
  if(splash>.294||reflected>2.5){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    return;
  }
  float f=min(1.,age/flight);
  float body=position.y;
  float a=position.z*6.283185;
  float mist=(.022+.24*pow(f,2.6))*pow(body,2.376);
  vec2 r=vec2(spout.x,spout.y);
  vec2 n=vec2(spout.y,-spout.x);
  vec2 src=r*mix(3.037,4.874,outside);
  vec2 hit=r*mix(4.284,3.619,outside)+n*mix(.981,-.699,outside);
  vec2 point=mix(src,hit,f)+vec2(cos(a),sin(a))*mist;
  float y=.782+age*(rise-4.905*age)+mist*cos(2.*a+3.617*f);
  float foam=max(0.,splash);
  if(foam>0.){
    point+=vec2(cos(3.*a),sin(3.*a))*foam*(.819+body*.172);
    y=.557+foam*(.768+.784*body-4.905*foam);
  }
  vec4 site=modelViewMatrix*vec4(point.x,max(y,.551),point.y,1.);
  float d=max(-site.z,1.);
  gl_Position=projectionMatrix*site;
  gl_PointSize=clamp((.044+.057*body+.151*foam)*pixel*projectionMatrix[1][1]/d,.88,25.);
  vec3 water=mix(vec3(.241,.683,.88),vec3(.934,.996,1.),.391*body+.607*f);
  float mixVal=.5+.5*sin(slot+beat*2.);
  vec3 color=mix(eveningA,eveningB,mixVal);
  vec3 gloss=mix(color*.856,vec3(1.),.24*body+.366*f);
  ink=mix(water,gloss,dark+.29*dusk);
  ink=ink*(1.-wet*.151)+step(.945,body)*.37+foam*.474;
  opacity=(.64-.279*body-.264*f+foam*.541)*(1.-smoothstep(101.,241.,d));
}`;
const fragmentShader = `
varying vec3 ink;
varying float opacity;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float q=1.-dot(p,p);
  if(q<0.)discard;
  gl_FragColor=vec4(ink*(.712+.271*q),opacity*smoothstep(0.,.69,q));
}`;

const count = 24;
function nozzle(i: number) {
  const a = (TAU * (i + 0.5)) / count;
  const odd = i % 2;
  return { a, x: Math.sin(a), z: Math.cos(a), r: odd ? 4.874 : 3.037, odd };
}
export function sprayGeometry() {
  const particles = 624;
  const rnd = dice(48219);
  const seeds = new Float32Array(3 * particles * count);
  const spouts = new Float32Array(4 * particles * count);
  for (let i = 0; i < count; i++) {
    const { a, x, z, odd } = nozzle(i);
    for (let j = 0; j < particles; j++) {
      const index = i * particles + j;
      seeds.set([(j + rnd()) / particles, rnd(), rnd()], 3 * index);
      spouts.set([x, z, a, odd], 4 * index);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(seeds, 3));
  geo.setAttribute("spout", new T.BufferAttribute(spouts, 4));
  geo.boundingSphere = new T.Sphere(new T.Vector3(0, 2, 0), 6.519);
  return geo;
}
export function gardenSpray(g: Grounds, q: Park, geometry: T.BufferGeometry) {
  const [darkTile, , , color, accent] = q.palette;
  g.draw((k) => {
    for (let i = 0; i < count; i++) {
      const { x, z, r, odd } = nozzle(i);
      const u = r * x,
        v = r * z;
      k.post(u, 0.543, v, 0.242, 0.079, darkTile, Fx.marble, 10);
      k.post(u, 0.614, v, 0.236, 0.061, odd ? color : accent, Fx.lamp, 10);
      k.post(u, 0.661, v, 0.157, 0.124, 0xc0894a, Fx.chrome, 9, 0.091);
      k.post(u, 0.777, v, 0.071, 0.014, 0x8cffff, Fx.lamp, 7);
    }
  });
  const view = g.s.view;
  const { dark, dusk, wet, reflected } = view.light;
  const uniforms = {
    dark,
    dusk,
    wet,
    reflected,
    clock: { value: 0 },
    pixel: { value: 1 },
    stepRate: { value: q.sectors + 1 },
    eveningA: { value: new T.Color(color).convertLinearToSRGB() },
    eveningB: { value: new T.Color(accent).convertLinearToSRGB() },
  };
  const material = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    depthWrite: false,
    transparent: true,
  });
  const jets = new T.Points(geometry, material);
  jets.renderOrder = 3;
  jets.name = "Spray " + q.name;
  jets.position.set(g.x, g.base, g.z);
  view.scene.add(jets);
  return (time: number) => {
    jets.visible = jets.position.distanceToSquared(view.camera.position) < 241 ** 2;
    if (!jets.visible) return;
    uniforms.clock.value = time % 16;
    uniforms.pixel.value = view.renderer.domElement.height;
  };
}
