import * as T from "three";
import type { Stage } from "./stage";

const vertex = `
varying vec2 st;
varying vec3 toCam, slope;
void main(){
  st=uv;
  vec4 view=modelViewMatrix*vec4(position,1.);
  toCam=-view.xyz;
  slope=normalMatrix*normal;
  gl_Position=projectionMatrix*view;
}`;
const fragment = `
varying vec2 st;
varying vec3 toCam, slope;
uniform float t,gain;
uniform vec3 tint;
void main(){
  float x=st.y;
  float rim=clamp(dot(normalize(toCam),normalize(slope)),0.,1.);
  float line=st.x*6.283185;
  float fan=.86+.081*cos(line*31.+.6*sin(t))+.064*sin(line*137.+t*.35);
  float dust=sin(line*91.-x*13.+t)*sin(line*32.+x*42.+t*.521);
  float reach=1.-smoothstep(.124,1.,x);
  float fade=.74*sqrt(rim)+.26*rim*rim*rim;
  float scatter=fade*reach*(fan+dust*.108)*gain/(1.+6.*x);
  gl_FragColor=vec4(tint,scatter*smoothstep(.781,4.,length(toCam)));
}`;
export function shaft(
  s: Stage,
  parent: T.Object3D,
  length: number,
  mouth: number,
  radius: number,
  color: number,
  gain: number,
) {
  const material = new T.ShaderMaterial({
    uniforms: {
      t: { value: 0 },
      gain: { value: gain },
      tint: { value: new T.Vector3((color >> 16) / 255, ((color >> 8) & 255) / 255, (color & 255) / 255) },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: vertex,
    fragmentShader: fragment,
  });
  const shape = new T.CylinderGeometry(radius, mouth, length, 32, 6, true);
  shape.rotateX(Math.PI / 2);
  shape.translate(0, 0, length * 0.5);
  const light = s.effect(shape, material, parent);
  s.each((a) => {
    material.uniforms.t.value = a.t;
  });
  return light;
}
