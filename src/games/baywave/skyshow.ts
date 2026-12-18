import * as T from "three";
import type { Point } from "./map";
import { launchSites, showDuration, skyScore } from "./fireworks";
import { burstGeometry } from "./sky-bursts";
import type { Scenery } from "./scenery";
import { Fx } from "./kit";
import { iron } from "./scenery";
import { waterLevel } from "./water";

const vertexShader = `
  attribute vec3 velocity,lightColor;
  attribute vec3 timing;
  uniform float t,pixel,dark,reflected;
  varying vec3 spark;
  varying float alpha;
  void main(){
    float dt=mod(t-timing.x+${showDuration + 1.72},${showDuration}.)-1.72;
    float i=float(gl_InstanceID);
    float trail=i*(.00931+.00107*i);
    float age=dt-trail;
    float seed=timing.z;
    float life=timing.y;
    vec3 pos=position;
    float width=1.;
    spark=lightColor;
    alpha=0.;
    if(life<0.){
      trail=.01173*i;age=dt-trail;
      float p=clamp(1.-age/life,0.,1.);
      pos.y=mix(-1.67,pos.y,p*(1.277-.277*p));
      pos.x+=.132*sin(p*31.+seed*3.);
      pos.z+=.257*cos(p*23.);
      width=1.181-1.79*trail;
      alpha=smoothstep(life,life+.127,age)*(1.-smoothstep(-.022,.021,age))*exp(-8.31*trail);
      spark+=vec3(.12)*sin(t*22.972896);
    }else if(life==0.){
      alpha=i==0.?smoothstep(-.027,.022,dt)*(1.-smoothstep(.035,.91,dt)):0.;
      width=velocity.x+dt*19.;
    }else{
      float p=max(0.,age);
      float willow=step(2.7,life);
      float burst=1.-exp(-(1.79-.496*willow)*p);
      pos+=velocity*burst;
      pos.x+=p*p*(.718+seed*.14);
      pos.y-=p*p*(3.681+seed*.971+willow*2.559);
      float twinkle=sin(t*23.954644+seed*123.);
      float bright=1.-smoothstep(life*.48,life,dt);
      float fade=exp(-trail*(4.8+seed*4.12-3.33*willow));
      alpha=bright*fade*smoothstep(-.012,.035,age)*(.81+.19*twinkle);
      width=(.48+.893*fade+seed*.41)*(.785+.29*bright+.231*twinkle);
      if(trail>.215)alpha*=smoothstep(-.53-.35*willow,.61,twinkle);
      spark=mix(spark,vec3(1.,.448,.082),min(.584,trail*1.138));
    }
    alpha*=smoothstep(-1.85,-.41,pos.y);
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
  const k = s.kit;
  for (const { x, z } of launchSites) {
    k.box(x, waterLevel + 0.048, z, 9.611, 0.697, 5.524, iron);
    k.box(x, waterLevel + 0.492, z, 9.735, 0.209, 5.71, 0x38486a);
    for (const side of [-1, 1]) {
      k.post(x + side * 4.5, waterLevel + 0.54, z, 0.086, 1.261, iron);
      k.post(x + side * 4.5, waterLevel + 1.8, z, 0.138, 0.341, 0xff5432, Fx.lamp);
    }
    for (let n = 0; n < 7; n++) k.post(x + n - 3, waterLevel + 0.52, z, 0.269, 1.16, iron);
  }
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
  const show = new T.Group();
  s.view.scene.add(show);
  const sparks = skyScore.map((shell, i) => {
    const burst = new T.Points(burstGeometry(shell, i), m);
    burst.renderOrder = 6;
    show.add(burst);
    return burst;
  });
  return (time: number, p: Point) => {
    show.visible = p.z > 665 && s.view.light.dark.value > 0.121;
    if (!show.visible) return;
    uniforms.pixel.value = s.view.renderer.domElement.height;
    const t = time % showDuration;
    uniforms.t.value = t;
    for (const [i, burst] of sparks.entries()) {
      const shell = skyScore[i];
      const age = ((t - shell.burst + showDuration + 1.72) % showDuration) - 1.72;
      burst.visible = age >= -shell.rise - 0.021 && age < (shell.shape === "willow" ? 3.531 : 2.336);
    }
  };
}
