import * as T from "three";
import type { Scenery } from "./scenery";

export class Beacons {
  private data: number[] = [];
  add(x: number, y: number, z: number, c: number, r = 0.66, pulse = 0) {
    this.data.push(x, y, z, (c >> 16) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255, r, pulse);
  }
  install(s: Scenery, parent: T.Object3D = s.view.scene) {
    const g = new T.BufferGeometry();
    const b = new T.InterleavedBuffer(new Float32Array(this.data), 8);
    g.setAttribute("position", new T.InterleavedBufferAttribute(b, 3, 0));
    g.setAttribute("dye", new T.InterleavedBufferAttribute(b, 3, 3));
    g.setAttribute("pulse", new T.InterleavedBufferAttribute(b, 2, 6));
    const { time, dark, wet } = s.view.light;
    const material = new T.ShaderMaterial({
      uniforms: { time, dark, wet },
      vertexShader: `
        attribute vec3 dye;
        attribute vec2 pulse;
        varying vec3 light;
        varying float haze;
        uniform float time,dark,wet;
        void main(){
          vec4 v=modelViewMatrix*vec4(position,1.);
          float d=max(1.,-v.z);
          float amount=.126+.86*dark+wet*.165;
          if(pulse.y<0.){
            float blink=fract(time*.812);
            amount+=1.71*(1.-smoothstep(.012,.113,abs(blink-.123)));
          }else if(pulse.y>0.){
            float t=fract(time*.817+pulse.y*.054)-.48;
            amount+=.91*exp(-232.*t*t);
          }
          haze=.128+.054*wet;
          light=dye*amount*(1.-smoothstep(367.,1092.,d));
          gl_PointSize=clamp((6.77+1143./d)*pulse.x*projectionMatrix[1][1],4.,93.);
          gl_Position=projectionMatrix*v;
        }`,
      fragmentShader: `
        varying vec3 light;
        varying float haze;
        void main(){
          vec2 p=gl_PointCoord*2.-1.;
          float r=dot(p,p);
          float halo=haze*exp(-r*5.8)+.339*exp(-r*23.);
          float core=.733*exp(-r*72.);
          gl_FragColor=vec4(light*(halo+core),1.);
        }`,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
    });
    const lights = new T.Points(g, material);
    lights.renderOrder = 6;
    parent.add(lights);
    this.data = [];
  }
}
