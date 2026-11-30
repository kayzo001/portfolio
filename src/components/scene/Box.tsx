import type * as THREE from "three";
import { unitBox } from "./materials";

type V3 = [number, number, number];

/** A scaled instance of the shared unit box. */
export function Box({
  size,
  position,
  rotation,
  material,
  shadows = true,
}: {
  size: V3;
  position: V3;
  rotation?: V3;
  material: THREE.Material;
  shadows?: boolean;
}) {
  return (
    <mesh
      geometry={unitBox}
      material={material}
      scale={size}
      position={position}
      rotation={rotation}
      castShadow={shadows}
      receiveShadow={shadows}
    />
  );
}
