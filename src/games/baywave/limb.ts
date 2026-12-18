import * as T from "three";

const up = new T.Vector3(0, 1, 0);
export function limb(first: T.Object3D, second: T.Object3D, len: number, pivot = 0.5, minBendSquared = 0) {
  const direction = new T.Vector3(),
    hint = new T.Vector3(),
    axis = new T.Vector3();
  return (from: T.Vector3, to: T.Vector3, x: number, y: number, z: number) => {
    const half = direction.subVectors(to, from).length() * pivot;
    direction.normalize();
    hint.set(x, y, z);
    hint.addScaledVector(direction, -direction.dot(hint)).normalize();
    first.position.copy(from);
    second.position
      .copy(from)
      .addScaledVector(direction, half)
      .addScaledVector(hint, Math.sqrt(Math.max(minBendSquared, len * len - half * half)));
    axis.subVectors(second.position, from);
    first.scale.y = axis.length();
    first.quaternion.setFromUnitVectors(up, axis.normalize());
    axis.subVectors(to, second.position);
    second.scale.y = axis.length();
    second.quaternion.setFromUnitVectors(up, axis.normalize());
  };
}
