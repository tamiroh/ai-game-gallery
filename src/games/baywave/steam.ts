import * as T from "three";
import { dice } from "./map";
import type { Scenery } from "./scenery";

export class Vapour {
  private matrices: T.Matrix4[] = [];
  private random = dice(21377);
  add(x: number, y: number, z: number, size: number, count: number, width = size, depth = size) {
    const r = this.random;
    for (let j = 0; j < count; j++) {
      const m = new T.Matrix4();
      m.makeScale(size * (0.641 + 0.783 * r()), 0.131 + 0.196 * r(), r());
      m.setPosition(x + width * (r() - 0.5), y, z + depth * (r() - 0.5));
      this.matrices.push(m);
    }
  }
  finish(s: Scenery) {
    const material = new T.ShaderMaterial({
      uniforms: s.view.light,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        uniform float time;
        varying vec2 st;
        varying float id,power;
        void main(){
          id=instanceMatrix[2][2];
          float period=fract(time*instanceMatrix[1][1]+id);
          float scale=instanceMatrix[0][0];
          vec3 source=(modelMatrix*instanceMatrix[3]).xyz;
          float w=scale*(.647+period*1.55);
          vec3 offset=vec3(sin(id*30.+time*.786)+.63*period,period*2.11,cos(id*143.+time*.723));
          offset.xz*=period*.646;
          vec4 mv=viewMatrix*vec4(source+scale*offset,1.);
          mv.xy+=position.xy*w;
          st=uv;
          power=smoothstep(.0,.182,period)*(1.-smoothstep(.25,1.,period))*smoothstep(.05,.6,-mv.z);
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader: `
        varying vec2 st;
        varying float id,power;
        uniform float time,dark,dusk,reflected;
        uniform sampler2D noiseImage;
        void main(){
          if(reflected>.5)discard;
          vec2 q=st-.5;
          float falloff=max(0.,1.-dot(q,q)*4.);
          vec2 drift=vec2(.018,-.013)*time;
          vec4 wisps=texture2D(noiseImage,st*.197+drift+id);
          float warm=.41*wisps.g+.57*wisps.b+.43*wisps.a-.22;
          float alpha=power*falloff*falloff*warm*.477;
          vec3 color=mix(vec3(.98,.981,1.),vec3(1.,.878,.854),dusk);
          color=mix(color,vec3(.791,.824,1.),dark);
          gl_FragColor=vec4(color*.72,alpha);
        }`,
    });
    const instances = new T.InstancedMesh(new T.PlaneGeometry(1, 1), material, this.matrices.length);
    for (let i = 0; i < this.matrices.length; i++) instances.setMatrixAt(i, this.matrices[i]);
    instances.renderOrder = 4;
    instances.computeBoundingSphere();
    instances.boundingSphere!.radius += 7;
    s.view.scene.add(instances);
    return instances;
  }
}
