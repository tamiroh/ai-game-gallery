import * as T from "three";
import { beacon, colors, lighting } from "./environment";

export function falcon() {
  const group = new T.Group();
  const localSun = new T.Vector3(),
    inverse = new T.Matrix4();
  const paints = new Map<number, T.ShaderMaterial>();
  const red = 0xd10b0e,
    white = 0xfff5d8,
    gold = 0xffac24,
    navy = 0x182035,
    glass = 0x173c5e;
  function part(g: T.BufferGeometry, c: number, x = 0, y = 0, z = 0) {
    if (!paints.has(c))
      paints.set(
        c,
        new T.ShaderMaterial({
          side: T.DoubleSide,
          uniforms: {
            ...lighting,
            localSun: { value: localSun },
            paint: { value: new T.Color(c).convertLinearToSRGB() },
            glass: { value: c === glass ? 1 : 0 },
          },
          vertexShader: `
     varying vec3 n,pos,body;
     void main(){
      n=normalize(mat3(modelMatrix)*normal);
      body=position;
      pos=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
     }`,
          fragmentShader:
            colors +
            `
     varying vec3 n,pos,body;
     uniform vec3 paint;
     uniform float glass;
     uniform vec3 localSun;
     float line(float coord,float w){
       float width=max(fwidth(coord),.0001);
       return (1.-smoothstep(w,w+width*.65,abs(coord)))*min(1.,(w+.003)/width);
     }
     void main(){
      vec3 N=normalize(n);
      vec3 V=normalize(cameraPosition-pos);
      if(dot(N,V)<0.)N=-N;
      float facing=max(0.,dot(N,V));
      float span=abs(body.x);
      vec3 R=reflect(-V,N);
      float fres=pow(1.-facing,4.);
      float l=dot(N,keyLight);
      float contact=1.;
      float seam=0.,bolt=0.;
      if(span>.45&&body.z<1.){
       float along=body.z-.064*span;
       float u=fract(span*1.25)-.5;
       float v=fract(along*1.3)-.5;
       seam=max(line(u,.005),line(v,.005));
       bolt=max(line(u-.036,.011)*line(fract(along*12.)-.5,.11),line(v+.045,.01)*line(fract(span*12.)-.5,.11));
       float occlusion=length(body.xy+localSun.xy*max(0.,-body.x*localSun.x/max(.00001,localSun.x*localSun.x))*.52);
       contact=mix(.62,1.,smoothstep(.55,.86,occlusion));
       contact*=mix(.53,1.,smoothstep(.42,1.,span));
      }else{
       float u=fract(body.z*1.23)-.5;
       float v=fract(atan(body.y-.16,span)*1.9)-.5;
       seam=max(line(u,.005),line(v,.007));
       bolt=line(u-.031,.014)*line(fract(body.y*15.)-.5,.11);
       contact=mix(.56,1.,smoothstep(.0,.17,abs(body.y-.65)+max(0.,abs(body.z)-1.14)));
      }
      vec3 above=skyLight(R,2.3+abs(R.y)*.82);
      vec3 sea=vec3(.034,.18,.225)+max(0.,R.y+.51)*.34;
      float bank=sin(R.x*19.)*.058+.042*cos(R.z*41.);
      vec3 reflected=mix(sea,above,smoothstep(.04+bank,.19+bank,R.y));
      reflected*=palette(vec3(1.03,1.,.98),vec3(1.1,.64,.36),vec3(.26,.44,.77));
      float spec=max(dot(R,keyLight),.0);
      float sunSpec=max(dot(R,sun),.0);
      float flecks=noise(body.xz*158.+body.y*129.)-.5;
      vec3 ambient=palette(vec3(.43,.49,.59),vec3(.53,.38,.46),vec3(.34,.29,.52));
      vec3 direct=palette(vec3(.96,.84,.68),vec3(1.15,.63,.32),vec3(.39,.47,.69));
      vec3 base=paint*(1.-.44*seam-.6*bolt+.058*flecks);
      vec3 illumination=ambient*(.67+.34*N.y)+direct*max(l,0.);
      vec3 c=base*illumination*contact;
      c+=reflected*(.061+.21*pow(1.-facing,2.));
      c=mix(c,reflected,.68*fres);
      if(glass>0.){
       c=mix(vec3(.012,.051,.091),reflected,.20+.72*pow(1.-facing,2.3));
       c+=vec3(.075,.183,.258)*pow(max(R.y,0.),3.);
       c+=vec3(.4,.52,.68)*pow(max(0.,dot(R,normalize(vec3(-.53,.71,.36)))),58.);
      }
      c+=contact*direct*(.17*pow(spec,26.)+1.5*pow(spec,340.)+1.6*pow(sunSpec,190.)+.21*pow(sunSpec,24.));
      c+=vec3(.075,.104,.132)*max(0.,-N.y);
      gl_FragColor=vec4(c,1.);
     }
`,
        }),
      );
    const m = new T.Mesh(g, paints.get(c));
    m.position.set(x, y, z);
    group.add(m);
    return m;
  }
  function oval(c: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    return part(new T.SphereGeometry(1, 32, 20).scale(w, h, d), c, x, y, z);
  }
  type Slice = [number, number, number, number];
  function loft(stations: Slice[], color: number, axis = "z") {
    const pts: number[] = [],
      indices: number[] = [];
    const count = 48;
    stations.forEach(([s, r, h, o], i) => {
      for (let j = 0; j < count; j++) {
        const a = (Math.PI * 2 * j) / count;
        const u = Math.sin(a),
          v = Math.cos(a),
          k = i * count + j,
          t = i * count + ((j + 1) % count);
        if (axis === "z") pts.push(u * r, o + h * v, s);
        else if (axis === "y") pts.push(u * r, s, o + v * h);
        else pts.push(s, -0.16 + Math.abs(s) * 0.055 + h * v * (1 - u * 0.42), o + u * r);
        if (i) indices.push(k - count, t - count, k, t - count, t, k);
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return part(g, color);
  }
  function seam(path: number[][], r = 0.01, c = navy) {
    const curve = new T.CatmullRomCurve3(path.map((p) => new T.Vector3(...p)));
    part(new T.TubeGeometry(curve, 16, r, 5, false), c);
  }
  loft(
    [
      [-2.69, 0.66, 0.66, 0],
      [-2.48, 0.76, 0.75, 0],
      [-1.86, 0.78, 0.78, 0],
      [-1.62, 0.77, 0.77, 0],
      [-1, 0.72, 0.77, 0],
      [0, 0.66, 0.72, 0.04],
      [0.9, 0.54, 0.6, 0.12],
      [2.6, 0.31, 0.38, 0.22],
      [3.97, 0.166, 0.23, 0.28],
      [4.52, 0.05, 0.09, 0.32],
      [4.6, 0, 0, 0.33],
    ],
    red,
  );
  loft(
    [
      [-3.55, 0, 0, 0],
      [-3.47, 0.24, 0.24, 0],
      [-3.26, 0.42, 0.42, 0],
      [-2.99, 0.5, 0.5, 0],
      [-2.91, 0.5, 0.5, 0],
    ],
    red,
  );
  loft(
    [
      [-3, 0.507, 0.507, 0],
      [-2.9, 0.505, 0.505, 0],
      [-2.89, 0, 0, 0],
    ],
    white,
  );
  loft(
    [
      [-2.72, 0, 0, 0],
      [-2.719, 0.635, 0.635, 0],
      [-2.68, 0.676, 0.676, 0],
      [-2.52, 0.754, 0.754, 0],
    ],
    navy,
  );
  for (const [z, r, h, y, w, c] of [
    [-2.46, 0.77, 0.765, 0, 0.12, white],
    [-1.9, 0.79, 0.79, 0, 0.045, navy],
    [-1.77, 0.786, 0.785, 0, 0.05, gold],
    [2.47, 0.35, 0.412, 0.21, 0.26, white],
    [2.85, 0.3, 0.368, 0.23, 0.074, gold],
  ]) {
    const dr = z > 0 ? w * 0.128 : 0;
    loft(
      [
        [z, r, h, y],
        [z + w, r - dr, h - dr, y + dr * 0.4],
      ],
      c,
    );
  }
  oval(navy, 0, 0.632, 0.03, 0.512, 0.275, 1.26);
  oval(glass, 0, 0.678, 0.03, 0.492, 0.65, 1.223);
  for (const z of [-0.66, 0.59]) {
    const scale = Math.sqrt(1 - ((z - 0.03) / 1.22) ** 2);
    const arc = Array.from({ length: 19 }, (_, i) => {
      const a = (i / 18 - 0.5) * Math.PI;
      return [Math.sin(a) * 0.5 * scale, 0.669 + Math.cos(a) * 0.67 * scale, z];
    });
    seam(arc, 0.024, navy);
  }
  loft(
    [
      [0.26, 0.098, 0.2, 3.83],
      [0.68, 0.127, 0.8, 3.73],
      [1.67, 0.099, 0.53, 4.04],
      [1.96, 0.065, 0.38, 4.12],
      [2.05, 0.035, 0.28, 4.14],
      [2.09, 0, 0.01, 4.14],
    ],
    red,
    "y",
  );
  loft(
    [
      [1.69, 0.102, 0.543, 4.045],
      [1.81, 0.09, 0.485, 4.08],
    ],
    white,
    "y",
  );
  loft(
    [
      [1.84, 0.085, 0.46, 4.09],
      [1.89, 0.082, 0.441, 4.1],
    ],
    gold,
    "y",
  );
  const label = document.createElement("canvas");
  label.width = 256;
  label.height = 256;
  const ctx = label.getContext("2d")!;
  ctx.fillStyle = "#fff8df";
  ctx.font = "italic 900 118px Arial";
  ctx.textAlign = "center";
  ctx.fillText("0", 96, 173);
  ctx.fillText("7", 165, 173);
  const decal = new T.CanvasTexture(label);
  decal.colorSpace = T.SRGBColorSpace;

  for (const side of [-1, 1]) {
    const span = (p: Slice[], c: number, y = 0) => {
      const m = loft(
        p.map(([x, r, h, z]) => [x * side, r, h, z]),
        c,
        "x",
      );
      m.position.y = y;
    };
    span(
      [
        [0, 1.22, 0.19, -0.54],
        [1.45, 1.17, 0.17, -0.5],
        [3.6, 0.92, 0.135, -0.39],
        [4.82, 0.77, 0.104, -0.34],
        [5.39, 0.601, 0.086, -0.32],
        [5.65, 0.4, 0.066, -0.32],
        [5.78, 0.22, 0.044, -0.32],
        [5.83, 0, 0, -0.32],
      ],
      red,
    );
    span(
      [
        [3.56, 0.945, 0.145, -0.39],
        [4.05, 0.88, 0.135, -0.37],
      ],
      white,
    );
    span(
      [
        [4.17, 0.865, 0.131, -0.37],
        [4.28, 0.84, 0.127, -0.36],
      ],
      gold,
    );
    span(
      [
        [5.17, 0.69, 0.105, -0.33],
        [5.35, 0.636, 0.097, -0.32],
      ],
      white,
    );
    span(
      [
        [0, 0.68, 0.12, 3.66],
        [1.48, 0.52, 0.079, 3.77],
        [1.96, 0.36, 0.065, 3.79],
        [2.18, 0.14, 0.042, 3.79],
        [2.21, 0, 0, 3.79],
      ],
      red,
      0.49,
    );
    span(
      [
        [1.38, 0.548, 0.094, 3.765],
        [1.61, 0.5, 0.089, 3.776],
      ],
      white,
      0.49,
    );
    for (const [a, b] of [
      [0.92, 3.47],
      [3.55, 5.1],
    ]) {
      const line = (x: number) => [x * side, -0.16 + x * 0.055 + (0.18 - x * 0.014) * 0.53, 0.39 - x * 0.042];
      seam([line(a), line(b)], 0.009);
    }
    seam(
      [
        [side * 0.704, 0.15, -0.97],
        [side * 0.65, 0.21, 0.12],
        [side * 0.495, 0.263, 1.22],
        [side * 0.225, 0.31, 3.45],
      ],
      0.054,
      white,
    );
    for (let j = 0; j < 6; j++) oval(navy, 0.746 * side, 0.05, -1.59 + 0.12 * j, 0.044, 0.172, 0.038);
    oval(navy, 0.765 * side, -0.345, -1.33, 0.074, 0.071, 0.39);
    oval(side === 1 ? 0x19ffd3 : 0xff5555, 5.74 * side, 0.16, -0.42, 0.094, 0.06, 0.13);
    const nav = beacon(side === 1 ? 0x35ffc7 : 0xff2a0e, 1.67);
    nav.position.set(5.76 * side, 0.16, -0.42);
    group.add(nav);
    const number = new T.Mesh(
      new T.PlaneGeometry(0.98, 0.99),
      new T.MeshBasicMaterial({ map: decal, transparent: true, depthWrite: false }),
    );
    number.rotation.y = side * Math.PI * 0.5;
    number.position.set(side * 0.15, 1.19, 3.98);
    group.add(number);
  }
  const blur = new T.Mesh(
    new T.CircleGeometry(2.295, 64),
    new T.ShaderMaterial({
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      uniforms: lighting,
      vertexShader: `varying vec2 p; void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float clock;varying vec2 p;
   void main(){
    float r=length(p)*2.;
    float a=atan(p.y,p.x)+clock*35.;
    float f=pow(abs(sin(a)),4.)*.25+pow(abs(sin(a)),38.)*.44;
    gl_FragColor=vec4(mix(vec3(.11,.17,.22),vec3(1.,.91,.69),smoothstep(.89,.93,r)),(.044+f*.76)*(1.-smoothstep(.95,1.,r)));
   }`,
    }),
  );
  blur.position.z = -2.801;
  group.add(blur);
  group.traverse((m) => m.layers.set(1));
  return {
    group,
    update() {
      group.updateMatrix();
      localSun.copy(lighting.keyLight.value).transformDirection(inverse.copy(group.matrix).invert());
    },
  };
}
