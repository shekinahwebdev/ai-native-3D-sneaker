import * as THREE from "three";

export interface FitModelOptions {
  /** Largest bounding-box dimension the model should be scaled to, in scene units. */
  targetSize?: number;
  /** Recenter the model on its bounding-box center after scaling. */
  center?: boolean;
}

export interface FitModelResult {
  scale: number;
  size: THREE.Vector3;
  center: THREE.Vector3;
}

/**
 * Normalizes an object's scale (and optionally position) so its full bounding box
 * fits within `targetSize` scene units, regardless of the source asset's native scale.
 * Operates on the object's top-level transform only — child/mesh transforms inside
 * the hierarchy are left untouched.
 */
export function fitModelToView(
  object: THREE.Object3D,
  { targetSize = 2.2, center = true }: FitModelOptions = {}
): FitModelResult {
  object.scale.setScalar(1);
  object.position.set(0, 0, 0);
  object.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const boxCenter = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = targetSize / maxDim;

  object.scale.setScalar(scale);
  if (center) {
    object.position.set(-boxCenter.x * scale, -boxCenter.y * scale, -boxCenter.z * scale);
  }

  return { scale, size, center: boxCenter };
}
