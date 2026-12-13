import * as T from "three";
import type { Kit, V } from "../kit";
import type { Stage } from "./stage";

const up = new T.Vector3(0, 1, 0);
export class Ensemble {
  private count = 0;
  private parts: T.InstancedMesh;
  private matrix = new T.Matrix4();
  private at = new T.Vector3();
  private rotation = new T.Quaternion();
  private euler = new T.Euler(0, 0, 0, "YXZ");
  private size = new T.Vector3();
  private axis = new T.Vector3();
  constructor(s: Stage, limit: number, build: (k: Kit) => void, parent: T.Object3D = s.scene) {
    const pivot = new T.Matrix4();
    this.parts = s.copies(build, Array(limit).fill(pivot), parent);
    this.parts.frustumCulled = false;
    this.parts.instanceMatrix.setUsage(T.DynamicDrawUsage);
    this.parts.count = 0;
  }
  noShadow() {
    this.parts.layers.set(1);
    return this;
  }
  put(x: number, y: number, z: number, w = 1, h = w, d = w, yaw = 0, pitch = 0, roll = 0) {
    this.at.set(x, y, z);
    this.size.set(w, h, d);
    this.rotation.setFromEuler(this.euler.set(pitch, yaw, roll));
    this.send();
  }
  limb(a: V, b: V, r: number) {
    const v = this.axis.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const d = v.length();
    if (d < 0.0001) return;
    this.at.fromArray(a);
    this.rotation.setFromUnitVectors(up, v.multiplyScalar(1 / d));
    this.size.set(r, d, r);
    this.send();
  }
  private send() {
    this.parts.setMatrixAt(this.count++, this.matrix.compose(this.at, this.rotation, this.size));
  }
  flush() {
    this.parts.count = this.count;
    this.parts.instanceMatrix.needsUpdate = true;
    this.count = 0;
  }
}
