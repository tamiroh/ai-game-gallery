import * as T from "three";
import { Fx } from "./kit";
import type { Grounds } from "./grounds";
import { dice, TAU } from "./map";

const vertexShader = `
  uniform float clock,pixel,dark,dusk,wet,reflected;
  attribute vec4 jet;
  varying vec3 light;
  varying float alpha;
  void main(){
    float age=4.*fract(clock*.25+position.x);
    float t=mod(32.+clock-age,32.);
    float offset=jet.z;
    float spread=smoothstep(4.,8.2,t)-smoothstep(21.7,25.4,t);
    float aft=jet.w;
    float wave=.5+.5*cos(3.141593*(.75*t-.22*offset));
    float crest=smoothstep(5.,6.43,t-.214*offset)-smoothstep(7.1,8.61,t-.214*offset);
    float pulse=.214+.463*wave+.319*spread+.361*crest;
    float back=smoothstep(6.82,7.63,t)-smoothstep(20.612,21.971,t);
    float side=1.-smoothstep(.017,1.,abs(offset-5.));
    float high=.28+.295*offset+side*.916;
    float lift=mix(.21+high*pulse,.191+(.896+.31*offset)*(.749+.361*wave),aft);
    lift*=mix(1.,.021+.979*back,aft);
    float rise=sqrt(19.62*lift);
    float flight=(rise+sqrt(rise*rise+4.885))/9.81;
    float end=(2.+.371*offset)*(.837+.113*wave);
    float velocity=end/flight*mix(1.,.083+.917*back,aft);
    end=velocity*flight;
    float splash=age-flight;
    if(splash>.317||(aft>.5&&back<.004)||reflected>2.5){
      gl_Position=vec4(2.,2.,2.,1.);
      gl_PointSize=1.;
      return;
    }
    float f=min(1.,age/flight);
    float u=age*velocity;
    float y=.784+age*(rise-4.905*age);
    float grain=position.y;
    float phase=position.z*6.283185;
    float wide=(.028+f*f*.281)*pow(grain,2.41);
    vec2 jitter=vec2(sin(phase),cos(phase))*wide;
    float foam=max(0.,splash);
    if(splash>.0){
      y=.544+foam*(.634+grain-4.905*foam);
      u=end+foam*.287;
      jitter+=foam*(1.4+.24*grain)*vec2(cos(phase*2.),sin(phase*2.));
    }else{
      y+=wide*sin(phase*3.72+u*2.);
    }
    vec3 site=vec3((9.158-u)*jet.x+jitter.x,max(y,.541),(9.158-u)*jet.y+jitter.y);
    vec4 view=modelViewMatrix*vec4(site,1.);
    float d=max(1.,-view.z);
    gl_Position=projectionMatrix*view;
    float w=.061+.084*grain+.249*foam;
    gl_PointSize=clamp(w*pixel*projectionMatrix[1][1]/d,.93,36.);
    vec3 day=mix(vec3(.285,.704,.898),vec3(.911,.932,1.),.341*grain+.62*f);
    vec3 lamp=mix(vec3(.124,.981,.883),vec3(.781,.487,1.),.5+.5*cos(t*.785398-.73*offset));
    light=mix(day,lamp,dark+.211*dusk);
    light+=step(.979,grain)*.411+foam*.417+.184*wave;
    light*=1.-.184*wet;
    alpha=mix(1.,back,aft)*(.511-.306*grain-.139*f+.784*foam)*(1.-smoothstep(183.,296.,d));
  }`;
const fragmentShader = `
  varying vec3 light;
  varying float alpha;
  void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float h=1.-dot(p,p);
    if(h<0.)discard;
    gl_FragColor=vec4(light*(.578+.324*h),alpha*smoothstep(0.,.637,h));
  }`;

export function irisJets(g: Grounds) {
  const count = 1024,
    random = dice(42403);
  const points = new Float32Array(count * 20 * 3),
    flow = new Float32Array(count * 20 * 4);
  let n = 0;
  for (const d of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const rear = i >= 6;
      const a = (TAU * d * (rear ? 105 + (i - 6) * 14 : 21 + i * 12)) / 360;
      const x = Math.sin(a),
        z = Math.cos(a);
      g.draw((k) => {
        const u = 9.158 * x,
          v = 9.158 * z;
        k.post(u, 0.52, v, 0.296, 0.112, 0x10335a, Fx.marble, 12, 0.238);
        k.post(u, 0.616, v, 0.243, 0.07, 0xffd965, Fx.lamp, 12);
        k.post(u, 0.681, v, 0.169, 0.107, 0xd89f41, Fx.chrome, 10, 0.116);
        k.post(u, 0.782, v, 0.079, 0.014, 0x74eeff, Fx.lamp, 10);
      });
      for (let j = 0; j < count; j++) {
        points.set([(j + random()) / count, random(), random()], 3 * n);
        flow.set([x, z, rear ? 9 - i : i, +rear], 4 * n);
        n++;
      }
    }
  }
  const { dark, dusk, wet, reflected } = g.s.view.light;
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(points, 3));
  geo.setAttribute("jet", new T.BufferAttribute(flow, 4));
  geo.boundingSphere = new T.Sphere(new T.Vector3(0, 2.431, 0), 11.9);
  const uniforms = { dark, dusk, wet, reflected, clock: { value: 0 }, pixel: { value: 0 } };
  const mat = new T.ShaderMaterial({ uniforms, vertexShader, fragmentShader, depthWrite: false, transparent: true });
  const jets = new T.Points(geo, mat);
  jets.position.set(g.x, 0, g.z);
  jets.renderOrder = 3;
  g.s.view.scene.add(jets);
  return (t: number) => {
    jets.visible = jets.position.distanceToSquared(g.s.view.camera.position) < 296 ** 2;
    if (!jets.visible) return;
    uniforms.clock.value = t % 32;
    uniforms.pixel.value = g.s.view.renderer.domElement.height;
  };
}
