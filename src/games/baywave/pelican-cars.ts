import * as T from "three";
import type { Scenery } from "./scenery";
import type { Simulation } from "./simulation";
import { Kit, Fx } from "./kit";
import { coach } from "./pelican-body";
import { colors, gauge, pipe } from "./pelican-rail";
import {
  pelican,
  pelicanLength,
  boardingTime,
  pelicanRun,
  pelicanPose,
  trainTime,
  carDistance,
  carriage,
} from "./pelican-line";
import { coasterRider, head } from "./rider";
import { person } from "./citizens";
import { TAU, smooth } from "./map";

const { white, coral, navy, gold, silver, copper, cream, lagoon, ink } = colors;
const { x, z, cars, wheelbase } = pelican;
const r = 0.159,
  axleHeight = r + pipe + 0.009;
const wheelPhase = (TAU * Math.round(pelicanLength / (TAU * r))) / pelicanLength;
function wheels(k: Kit) {
  for (const d of [-1, 1]) {
    const part = (a: number, b: number, radius: number, c: number, fx: Fx, n = 14) => {
      k.rod([a * d, 0, 0], [b * d, 0, 0], radius, c, fx, n);
    };
    part(gauge - 0.097, gauge + 0.097, r, ink, Fx.rubber);
    part(gauge + 0.089, gauge + 0.105, 0.121, copper, Fx.chrome);
    part(gauge + 0.103, gauge + 0.124, 0.097, navy, Fx.lacquer);
    part(gauge + 0.121, gauge + 0.137, 0.041, silver, Fx.chrome, 9);
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 0.4;
      const y = 0.069 * Math.cos(a),
        z = 0.069 * Math.sin(a);
      k.rod([d * 0.896, y, z], [d * 0.915, y, z], 0.015, cream, Fx.chrome, 5);
    }
  }
}

function bogie(k: Kit) {
  k.box(0, 0.262, 0, 1.308, 0.145, 0.296, navy, Fx.lacquer);
  k.box(0, 0.364, 0, 1.254, 0.162, 0.261, silver, Fx.chrome);
  for (const d of [-1, 1]) {
    k.box(0.541 * d, 0.209, 0, 0.158, 0.326, 0.337, navy, Fx.lacquer);
    k.post(0.561 * d, -0.063, 0, 0.116, 0.102, ink, Fx.rubber, 10);
    k.post(0.561 * d, -0.081, 0, 0.076, 0.184, copper, Fx.chrome, 10);
    k.rod([0.49 * d, axleHeight, 0], [0.739 * d, axleHeight, 0], 0.073, silver, Fx.chrome, 8);
  }
}

function distant(k: Kit, c: number, lead: boolean) {
  k.oval(0, 0.743, 0, 1.926, 0.926, 2.392, c, Fx.lacquer, 8, 5, 0, 0, 0, 0.55);
  if (lead) {
    k.oval(0, 0.963, -1.135, 1.321, 0.834, 0.824, white, Fx.lacquer, 8, 4);
    k.oval(0, 0.957, -1.449, 0.962, 0.491, 0.835, gold, Fx.lacquer, 8, 4);
  }
  for (const d of [-1, 1]) {
    k.oval(0.44 * d, 1.358, 0.327, 0.778, 0.932, 0.543, navy, Fx.rubber, 7, 4);
    k.oval(0.44 * d, 1.852, 0.17, 0.433, 0.474, 0.443, ink, Fx.paint, 7, 4);
    k.oval(0.925 * d, 0.798, 0, 0.164, 0.356, 1.573, cream, Fx.lacquer, 6, 4, -0.127);
  }
}

function passengers(s: Scenery, j: number, id: number, body: T.Object3D) {
  const k = new Kit();
  return [-1, 1].map((d) => {
    const seed = 15043 + 661 * id + 1381 * j + 3541 * d;
    const cheer = (j === 1 && d > 0) || (j === 2 && d < 0) || (id === 2 && j === 0 && d > 0);
    const arms = cheer ? new Kit() : undefined;
    person(k, seed, "seated", false, undefined, arms);
    const actor = s.view.mesh(k, body);
    actor.position.set(d * 0.441, 0.194, 0.148);
    if (arms) {
      const pivot = new T.Group();
      actor.add(pivot);
      pivot.position.y = 1.309;
      s.view.mesh(arms, pivot).position.y = -1.309;
      return { actor, pivot };
    }
    return { actor };
  });
}
function playerSeat(s: Scenery, body: T.Object3D, lead: boolean) {
  const k = new Kit();
  coasterRider(k);
  const torso = s.view.mesh(k, body);
  torso.position.x = lead ? -0.441 : 0.441;
  head(k, false);
  const face = s.view.mesh(k, torso);
  face.position.set(0, 1.811, 0.163);
  return { torso, face };
}
function seats(s: Scenery, id: number, c: number, root: T.Object3D, axle: T.Object3D, link: T.Object3D) {
  const k = new Kit();
  let middle: T.Object3D;
  return Array.from({ length: cars }, (_, j) => {
    const lead = j === 0,
      last = j === cars - 1;
    const frame = new T.Group();
    root.add(frame);
    let body;
    if (j === 2) {
      body = middle.clone(false);
      frame.add(body);
    } else {
      coach(k, c, lead, last);
      body = s.view.mesh(k, frame);
      if (j === 1) middle = body;
    }
    const driver = id === 0 && (lead || last) ? playerSeat(s, body, lead) : undefined;
    const guests = passengers(s, j, id, body);
    distant(k, c, lead);
    const proxy = s.view.mesh(k, frame);
    const axles = [axle.clone(), axle.clone()];
    const coupler = last ? undefined : link.clone();
    root.add(...axles);
    if (coupler) root.add(coupler);
    return { frame, body, proxy, guests, axles, coupler, driver };
  });
}
const basis = new T.Matrix4(),
  back = new T.Vector3();
const a = new T.Vector3(),
  b = new T.Vector3();
const axis = new T.Vector3(0, 0, 1);
function place(target: T.Object3D, q: ReturnType<typeof carriage>) {
  target.position.copy(q.point);
  basis.makeBasis(q.right, q.normal, back.copy(q.f).negate());
  target.quaternion.setFromRotationMatrix(basis);
}
function run(train: ReturnType<typeof seats>, view: number, t: number, near: boolean) {
  const { at } = pelicanRun(t);
  const angles = train.map((car, j) => {
    const q = carriage(at, j);
    place(car.frame, q);
    car.body.visible = near;
    car.proxy.visible = !near;
    if (near) {
      const m = carDistance(at, j);
      const onboard = view >= 0 && (j === 0 ? view !== 1 : view === 1);
      if (car.driver) {
        car.driver.torso.visible = onboard;
        car.driver.face.visible = view === 3;
      }
      for (const [h, guest] of car.guests.entries()) {
        guest.actor.visible = !(car.driver && onboard && h === (j === 0 ? 0 : 1));
        if (guest.pivot) {
          const fall = smooth(94, 114, m) * smooth(156, 134, m);
          const turn = smooth(252, 277, m) * smooth(363, 341, m);
          guest.pivot.rotation.x = (fall + turn) * (1.896 + 0.19 * Math.sin(m * 0.673 + 3.223 * j));
        }
      }
    }
    for (let h = 0; h < 2; h++) {
      const bogie = car.axles[h];
      bogie.visible = near;
      if (!near) continue;
      const offset = carDistance(at, j) + (h - 0.5) * wheelbase;
      place(bogie, pelicanPose(offset));
      bogie.children[0].rotation.x = -offset * wheelPhase;
    }
    return q;
  });
  for (let j = 0; j < cars - 1; j++) {
    const link = train[j].coupler!;
    const head = angles[j],
      tail = angles[j + 1];
    a.copy(head.point).addScaledVector(head.normal, 0.431).addScaledVector(head.f, -0.914);
    b.copy(tail.point).addScaledVector(tail.normal, 0.431).addScaledVector(tail.f, 0.914);
    link.position.copy(a);
    link.scale.z = b.distanceTo(a);
    link.quaternion.setFromUnitVectors(axis, b.sub(a).normalize());
  }
}

export function trains(s: Scenery, gates: (t: number) => void) {
  const root = new T.Group();
  root.position.set(x, 0, z);
  s.view.scene.add(root);
  const k = new Kit();
  const template = new T.Group();
  bogie(k);
  const axle = s.view.mesh(k, template);
  wheels(k);
  s.view.mesh(k, axle).position.y = axleHeight;
  k.rod([0, 0, 0], [0, 0, 1], 0.101, navy, Fx.lacquer, 8);
  k.rod([0, 0, 0.36], [0, 0, 0.65], 0.124, gold, Fx.chrome, 9);
  const link = s.view.mesh(k, template);
  const fleet = [coral, lagoon, gold].map((c, id) => seats(s, id, c, root, axle, link));
  return (sim: Simulation, time: number) => {
    const eye = s.view.camera.position;
    const r = Math.hypot(x - eye.x, z - eye.z);
    root.visible = r < 446;
    if (!root.visible) return;
    const riding = sim.trip === "pelican";
    const phase = riding ? sim.tripTime - boardingTime : time - sim.pelicanLaunch;
    gates(phase);
    for (const [id, train] of fleet.entries()) {
      run(train, riding && id === 0 ? sim.seat : -1, trainTime(phase, id), r < (s.view.low ? 76 : 113));
    }
  };
}
