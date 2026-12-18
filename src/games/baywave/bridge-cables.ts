import * as T from "three";
import type { V } from "./kit";
import { palette } from "./light";
import { mix } from "./map";
import type { Scenery } from "./scenery";

export class BridgeCables {
  private positions: number[] = [];
  private directions: number[] = [];
  private colors: number[] = [];
  private sizes: number[] = [];
  private indices: number[] = [];
  constructor(private s: Scenery) {}
  add(a: V, b: V, r: number, color: number, lamp = false) {
    const offset = this.positions.length / 3;
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      dz = b[2] - a[2];
    for (const end of [a, b]) {
      for (const d of [-1, 1]) {
        this.positions.push(...end);
        this.directions.push(dx, dy, dz);
        this.colors.push(color >> 16, (color >> 8) & 255, color & 255);
        this.sizes.push(r * d, lamp ? 1 : 0);
      }
    }
    this.indices.push(offset, offset + 1, offset + 2, offset + 2, offset + 1, offset + 3);
    const count = Math.ceil(Math.hypot(dx, dz) / 4.5) || 1;
    for (let j = 0; j <= count; j++) {
      const t = j / count;
      this.s.airspace.reserve(mix(a[0], b[0], t), mix(a[2], b[2], t), mix(a[1], b[1], t) + r);
    }
  }

  finish() {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute("normal", new T.Float32BufferAttribute(this.directions, 3));
    geometry.setAttribute("uv", new T.Float32BufferAttribute(this.sizes, 2));
    geometry.setAttribute("paint", new T.Uint8BufferAttribute(this.colors, 3, true));
    geometry.setIndex(this.indices);
    geometry.computeBoundingSphere();
    geometry.boundingSphere!.radius += 2;
    const height = { value: 720 };
    const material = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      forceSinglePass: true,
      uniforms: { ...this.s.view.light, viewportHeight: height },
      vertexShader: `
        uniform float viewportHeight;
        attribute vec3 paint;
        varying vec3 world,tone;
        varying vec4 cable;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          vec3 axis=mat3(modelViewMatrix)*normal;
          vec3 side=cross(p.xyz,axis);
          side*=inversesqrt(max(.00001,dot(side,side)));
          float size=max(.0,-2.*p.z)/(viewportHeight*projectionMatrix[1][1]);
          float offset=uv.x+sign(uv.x)*1.16*size;
          p.xyz+=side*offset;
          world=position;
          tone=paint;
          cable=vec4(offset,abs(uv.x),size,uv.y);
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:
        palette +
        `
        varying vec3 world,tone;
        varying vec4 cable;
        void main(){
          vec3 eye=world-cameraPosition;
          float depth=length(eye);
          float r=cable.y,d=abs(cable.x),f=max(cable.z*.918,.00001);
          float alpha=sat(.5+(r-d)/f)-sat(.5-(r+d)/f);
          float roundness=sqrt(1.-sat(d/r)*sat(d/r));
          float level=(.744+.366*roundness)*(1.-.627*dark-.149*wet);
          vec3 color=tone*level+vec3(.159)*pow(roundness,16.)*(1.-dark);
          color+=tone*cable.w*(.27+.984*dark+.419*dusk);
          float gain=mix(1.,1.536,smoothstep(.44,1.6,f/r));
          gl_FragColor=vec4(.72*fog(color,eye/depth,depth,world.y),sat(gain*alpha)*(1.-smoothstep(829.,1118.,depth)));
        }`,
    });
    const net = new T.Mesh(geometry, material);
    const viewport = new T.Vector4();
    net.onBeforeRender = (renderer) => {
      height.value = Math.max(1, renderer.getCurrentViewport(viewport).w);
    };
    this.s.view.scene.add(net);
  }
}
