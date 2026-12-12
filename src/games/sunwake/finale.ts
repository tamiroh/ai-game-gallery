import * as T from "three";
import { lighting, random } from "./environment";
import { channel, speed } from "./coast";

function swarm(count: number) {
  const rng = random(count);
  const g = new T.InstancedBufferGeometry();
  const quad = new T.PlaneGeometry(2, 2);
  g.instanceCount = count;
  g.setAttribute("position", quad.getAttribute("position"));
  g.setIndex(quad.index);
  g.setAttribute("seed", new T.InstancedBufferAttribute(Float32Array.from({ length: count * 4 }, rng), 4));
  return g;
}

const flags = { depthWrite: false, transparent: true, blending: T.AdditiveBlending };
export function finale(scene: T.Scene) {
  const time = { value: 0 };
  const air = new T.Mesh(
    swarm(520),
    new T.ShaderMaterial({
      ...flags,
      uniforms: { ...lighting, time },
      vertexShader: `
    attribute vec4 seed;
    uniform float time,dusk,night;
    varying vec2 coord;
    varying vec4 tint;
    void main(){
     float z=mod(time*68.+seed.z*144.,144.)-144.;
     vec3 p=vec3((seed.x-.5)*204.,seed.y*95.,cameraPosition.z+z);
     p.x+=2.*sin(time*1.3+seed.z*54.);
     vec4 eye=viewMatrix*vec4(p,1.);
     float r=length(eye.xy);
     vec2 dir=eye.xy/max(.1,r);
     float scale=.038+.13*pow(seed.w,3.);
     eye.xy+=scale*(position.y*vec2(-dir.y,dir.x)+position.x*dir*(1.+7.*smoothstep(.22,.81,r/max(1.,-eye.z))));
     coord=position.xy;
     float fade=smoothstep(2.,19.,-z)*(1.-smoothstep(39.,132.,-z));
     vec3 color=mix(vec3(.86,.93,1.),vec3(1.,.52,.17),dusk);
     color=mix(color,vec3(.4,.83,1.),night);
     tint=vec4(color,fade*(.52+dusk));
     gl_Position=projectionMatrix*eye;
    }`,
      fragmentShader: `
    varying vec2 coord; varying vec4 tint;
    void main(){gl_FragColor=vec4(tint.rgb,tint.w*exp(-dot(coord,coord)*4.));}
   `,
    }),
  );
  air.frustumCulled = false;
  air.layers.set(1);
  scene.add(air);
  const sparks = swarm(640);
  const bursts = Array.from({ length: 10 }, (_, i) => {
    const start = 95.96 + 0.25 * Math.floor(i / 2);
    const color = [0xffb64c, 0x55ceff, 0xff72b1, 0xffd493, 0x7beaff][(i * 3) % 5];
    const mesh = new T.Mesh(
      sparks,
      new T.ShaderMaterial({
        ...flags,
        uniforms: { time, start: { value: start }, color: { value: new T.Color(color).convertLinearToSRGB() } },
        vertexShader: `
    attribute vec4 seed;
    uniform float time,start;
    varying float energy;
    varying vec2 coord;
    void main(){
     float t=max(0.,time-start-seed.z*.054);
     float a=seed.x*6.283185;
     float z=seed.y*2.-1.;
     vec3 axis=vec3(cos(a)*sqrt(1.-z*z),sin(a)*sqrt(1.-z*z),z);
     float radius=(1.-exp(-2.4*t))*(24.+15.*seed.w);
     vec3 p=axis*radius;
     p.y-=t*t*9.;
     vec4 eye=modelViewMatrix*vec4(p,1.);
     vec3 v=mat3(viewMatrix)*(axis*exp(-2.4*t)*84.-vec3(0.,18.*t,0.));
     vec2 dir=normalize(v.xy);
     eye.xy+=dir*position.x*(.42+.074*length(v.xy))+vec2(-dir.y,dir.x)*position.y*.42;
     energy=(1.-smoothstep(.31,1.37+seed.w*.26,t))*smoothstep(0.,.033,t)*(.89+.32*cos(seed.w*108.+54.*t));
     coord=position.xy;
     gl_Position=projectionMatrix*eye;
    }`,
        fragmentShader: `
     varying float energy; varying vec2 coord; uniform vec3 color;
     void main(){
      float f=exp(-coord.y*coord.y*4.)*(1.-abs(coord.x));
      gl_FragColor=vec4(color+f*.38,energy*f*1.6);
     }`,
      }),
    );
    const distance = (start + 2.7) * speed;
    mesh.position.set(
      channel(distance) + (i % 2 === 0 ? 1 : -1) * (29 + i * 3.8),
      51 + Math.sin(i * 3.9) * 17,
      -distance,
    );
    mesh.frustumCulled = false;
    scene.add(mesh);
    return { mesh, start };
  });
  return (t: number) => {
    time.value = t;
    air.visible = t > 0;
    for (const { mesh, start } of bursts) mesh.visible = t > start && t < start + 1.73;
  };
}
