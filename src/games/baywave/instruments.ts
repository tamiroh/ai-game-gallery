import * as T from "three";
import { Fx, Kit, type V } from "./kit";
import { clamp, TAU } from "./map";
import type { View } from "./renderer";

const metal = 0xc4c4bb,
  ink = 0x222639;
function grips(k: Kit) {
  for (const side of [-1, 1]) {
    const here = (x: number, y: number, z: number): V => [side * x, y, z];
    const wrist = here(0.318, 1.127, -0.346);
    k.rod(here(0.313, 1.064, -0.042), wrist, 0.109, 0xf45e27, Fx.white, 12, 0.072);
    k.rod(here(0.316, 1.112, -0.265), wrist, 0.093, 0x982f2c, Fx.paint, 12, 0.083);
    k.rod(here(0.317, 1.121, -0.288), here(0.318, 1.124, -0.306), 0.091, 0xffcf77, Fx.paint, 12, 0.09);
    k.rod(wrist, here(0.325, 1.161, -0.446), 0.057, 0xffb37a, Fx.paint, 12, 0.047);
    k.oval(side * 0.327, 1.161, -0.446, 0.151, 0.113, 0.163, ink, Fx.rubber, 16, 9, 0.11, 0, -0.072, 0.651);
    k.oval(side * 0.328, 1.207, -0.434, 0.102, 0.024, 0.094, 0x474764, Fx.rubber, 12, 6, 0.205);
    k.oval(side * 0.328, 1.215, -0.428, 0.071, 0.017, 0.071, 0x2b394d, Fx.paint, 11, 6, 0.182);
    k.oval(side * 0.274, 1.125, -0.436, 0.048, 0.069, 0.116, 0xd88656, Fx.paint, 12, 7, 0.267, side * 0.188);
    for (let i = 0; i < 4; i++) {
      const x = 0.277 + 0.033 * i;
      k.rod(here(x, 1.184, -0.469), here(x, 1.166, -0.496), 0.019, 0x292436, Fx.paint, 8, 0.016);
      k.oval(side * x, 1.157, -0.497, 0.031, 0.036, 0.044, 0xd38d62, Fx.paint, 9, 6, 0.138);
    }
    k.rod(here(0.203, 1.114, -0.517), here(0.404, 1.139, -0.564), 0.008, metal, Fx.chrome, 6);
    k.oval(side * 0.41, 1.137, -0.557, 0.025, 0.024, 0.024, metal, Fx.chrome, 7, 5);
    k.oval(side * 0.411, 1.136, -0.464, 0.034, 0.063, 0.065, ink, Fx.rubber, 10, 6);
    k.box(side * 0.237, 1.162, -0.457, 0.057, 0.094, 0.114, ink);
    k.box(side * 0.237, 1.177, -0.399, 0.028, 0.021, 0.014, side > 0 ? 0xff4938 : 0xfcbb3e, Fx.lamp);
  }
}
function mirrors(view: View, root: T.Group) {
  for (const side of [-1, 1]) {
    const pane = new T.Mesh(
      new T.CircleGeometry(1, 48),
      new T.ShaderMaterial({
        uniforms: { image: { value: view.rear.texture }, side: { value: side } },
        vertexShader: `
        varying vec2 coord;
        void main(){
          coord=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,
        fragmentShader: `
        varying vec2 coord;
        uniform sampler2D image;
        uniform float side;
        void main(){
          vec2 v=coord-.5;
          float r=dot(v,v);
          vec2 uv=.5+(v+v*r*.34)*vec2(-.455,.819)-vec2(.206*side,.018);
          vec3 silver=texture2D(image,uv).rgb;
          vec3 col=silver*vec3(.84,.906,.978)+vec3(.023,.042,.058);
          col=mix(col,vec3(.164,.172,.203),smoothstep(.195,.226,r));
          col=mix(col,vec3(.673,.694,.69)*(.694+v.y*.51),smoothstep(.224,.236,r));
          gl_FragColor=vec4(col,1.);
        }
      `,
      }),
    );
    pane.position.set(0.41 * side, 1.441, -0.513);
    pane.rotation.set(-0.139, -0.166 * side, 0, "YXZ");
    pane.scale.set(0.086, 0.059, 1);
    root.add(pane);
  }
}
function needle(c: CanvasRenderingContext2D, speed: number, afloat: boolean) {
  const bg = c.createLinearGradient(0, 0, 0, 224);
  bg.addColorStop(0, "#131228");
  bg.addColorStop(1, "#162a38");
  c.fillStyle = bg;
  c.fillRect(0, 0, 384, 256);
  c.save();
  c.translate(192, 147);
  c.scale(1, 0.779);
  const sweep = (n: number) => TAU * (-0.565 + 0.63 * n);
  c.save();
  c.translate(0, -25);
  c.strokeStyle = afloat ? "#ff7442" : "#6ce9cd";
  c.lineWidth = 7;
  c.beginPath();
  c.ellipse(0, 0, 185, 151, 0, 0, TAU);
  c.stroke();
  c.restore();
  for (let j = 0; j <= 40; j++) {
    const a = sweep(j / 40);
    const x = Math.cos(a),
      y = Math.sin(a);
    c.strokeStyle = j > 32 ? "#ff5344" : "#fff4c9";
    c.lineWidth = j % 4 ? 2.2 : 5.3;
    c.beginPath();
    c.moveTo(x * 154, y * 152);
    const r = j % 4 ? 143 : 137;
    c.lineTo(x * r, y * r);
    c.stroke();
    if (j % 8 === 0) {
      c.fillStyle = c.strokeStyle;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "bold 23px sans-serif";
      c.fillText(String((j / 8) * 20), x * 114, y * 114);
    }
  }
  const t = sweep(clamp(speed / 100));
  c.rotate(t);
  c.fillStyle = "#ff572b";
  c.beginPath();
  c.moveTo(151, 0);
  c.lineTo(-23, 7);
  c.lineTo(-23, -7);
  c.closePath();
  c.fill();
  c.fillStyle = "#ffdc98";
  c.beginPath();
  c.arc(0, 0, 13, 0, TAU);
  c.fill();
  c.restore();
  c.fillStyle = "#83ffdc";
  c.font = "900 27px sans-serif";
  c.textAlign = "center";
  c.fillText("BAYWAVE", 192, 202);
  c.fillStyle = "#b6b6bf";
  c.font = "bold 16px sans-serif";
  c.fillText("KM / H", 192, 222);
}
export class Instruments {
  readonly root = new T.Group();
  private road = new T.Group();
  private canvas = document.createElement("canvas");
  private context = this.canvas.getContext("2d")!;
  private gauge = new T.CanvasTexture(this.canvas);
  private last = -1;
  private afloat = false;
  constructor(view: View, material: T.Material) {
    this.canvas.width = 384;
    this.canvas.height = 256;
    const k = new Kit();
    grips(k);
    k.oval(0, 1.211, -0.391, 0.26, 0.169, 0.106, metal, Fx.chrome, 24, 12, -0.642, 0, 0, 0.82);
    k.oval(0, 1.219, -0.378, 0.25, 0.165, 0.097, ink, Fx.rubber, 24, 12, -0.642, 0, 0, 0.815);
    const housing = k.mesh(material);
    this.root.add(housing);
    this.root.add(this.road);
    mirrors(view, this.road);
    const rim = new T.Mesh(new T.CircleGeometry(1, 48), new T.MeshBasicMaterial({ map: this.gauge }));
    rim.position.set(0, 1.249, -0.338);
    rim.scale.set(0.116, 0.072, 1);
    rim.rotation.x = -0.642;
    this.root.add(rim);
    this.root.position.set(0, -1.135, 0.481);
  }
  update(show: boolean, speed: number, water: boolean) {
    this.root.visible = show;
    if (!show) return;
    this.road.visible = !water;
    const v = Math.round(speed * 3.6);
    if (v === this.last && this.afloat === water) return;
    this.last = v;
    this.afloat = water;
    needle(this.context, v, water);
    this.gauge.needsUpdate = true;
  }
  dispose() {
    this.gauge.dispose();
  }
}
