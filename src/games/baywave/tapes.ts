import * as T from "three";
import { Fx, Kit } from "./kit";
import { dist, height, places, TAU, type Point } from "./map";
import type { View } from "./renderer";

const dark = 0x301b3c;
export function cassette(k: Kit, color: number) {
  k.oval(0, 0, 0, 1.316, 0.867, 0.212, color, Fx.neon, 18, 10, 0, 0, 0, 0.178);
  for (const side of [0, Math.PI]) {
    k.local(0, 0, 0, side, () => {
      k.box(0, 0.041, 0.112, 1.216, 0.633, 0.022, 0xfff5c3, Fx.white);
      k.box(0, 0.116, 0.132, 1.176, 0.399, 0.024, dark);
      k.box(0, 0.257, 0.147, 1.165, 0.067, 0.021, color, Fx.lamp);
      k.box(0, 0.031, 0.148, 0.377, 0.124, 0.02, 0xce6627);
      for (const d of [-1, 1]) {
        k.rod([d * 0.328, 0.053, 0.148], [d * 0.328, 0.053, 0.169], 0.135, 0xffeed5, Fx.lamp, 18);
        k.rod([d * 0.328, 0.053, 0.169], [d * 0.328, 0.053, 0.181], 0.071, dark, Fx.paint, 10);
        k.box(0, -0.342, 0.124, 0.744, 0.183, 0.05, dark);
        k.box(d * 0.217, -0.334, 0.156, 0.091, 0.086, 0.016, color, Fx.lamp);
      }
    });
  }
}
export function tapes(view: View) {
  const pieces = places.map((p, index) => {
    const group = new T.Group();
    group.position.set(p.x, height(p.x, p.z), p.z);
    view.scene.add(group);
    const k = new Kit();
    cassette(k, p.color);
    const tape = view.mesh(k, group);
    tape.layers.disable(1);
    const color = new T.Vector3((p.color >> 16) / 255, ((p.color >> 8) & 255) / 255, (p.color & 255) / 255);
    const mat = new T.ShaderMaterial({
      uniforms: { time: view.light.time, ink: { value: color } },
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide,
      vertexShader: `varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 st;uniform float time;uniform vec3 ink;
      void main(){
        float v=st.y;
        float f=sin(time*3.+st.x*37.699);
        float a=(1.-v)*(1.-v)*(.56+.12*f);
        a+=.89*(1.-smoothstep(.0,.057,v));
        a+=.4*(1.-smoothstep(0.,.027,abs(v-fract(time*.54))))*(1.-v);
        gl_FragColor=vec4(ink,a);
      }`,
    });
    const circle = new T.Mesh(new T.CylinderGeometry(2.394, 2.394, 1.243, 40, 1, true), mat);
    circle.position.y = 0.671;
    group.add(circle);
    const equalizer = new Kit();
    for (let i = 0; i < 18; i++) {
      const t = (TAU * i) / 18;
      const x = 1.637 * Math.sin(t),
        z = 1.637 * Math.cos(t);
      equalizer.box(
        x,
        0.189,
        z,
        0.071,
        0.105 + 0.886 * Math.sin(i * 41) ** 2,
        0.071,
        i % 2 ? p.color : 0xfff5dc,
        Fx.lamp,
      );
    }
    const bars = view.mesh(equalizer, group);
    bars.position.y = 0.25;
    bars.layers.disable(1);
    return { p, group, tape, bars, index };
  });
  return (player: Point, collected: Set<number>, time: number, hide: boolean) => {
    for (const { p, group, tape, bars, index } of pieces) {
      group.visible = !hide && !collected.has(index) && dist(player, p) < 134;
      if (!group.visible) continue;
      tape.position.y = 1.946 + 0.161 * Math.sin(time * 2.251 + index);
      tape.rotation.set(0.157, time * 1.26 + index, 0.163);
      bars.rotation.y = time * 0.354;
      bars.scale.y = 0.62 + 0.42 * Math.sin(time * 5.819);
    }
  };
}
