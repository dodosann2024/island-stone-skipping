// Rest-support helpers (contact shadow + support-height sample).
// Moved out of legacy src/restContact.js (DEF-013); lounge sling comes directly from softSurfaces.js.
import * as THREE from "three";
import { createLoungeSling } from "../softSurfaces.js";

const ray = new THREE.Raycaster();
const down = new THREE.Vector3(0, -1, 0);
const origin = new THREE.Vector3();

export function sampleSupportY(root, x, z, fromY) {
  if (!root) return null;
  origin.set(x, fromY, z);
  ray.set(origin, down);
  const hits = ray.intersectObject(root, true);
  for (const hit of hits) {
    if (hit.object.isMesh && !hit.object.userData.skipSupport) return hit.point.y;
  }
  return null;
}

export function createContactShadow(scene) {
  const mat = new THREE.MeshBasicMaterial({
    color: 0x3a2a1c,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.16, 20), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.visible = false;
  mesh.renderOrder = 2;
  scene.add(mesh);
  let enabled = true;
  return {
    show(x, y, z, radius = 0.16, opacity = 0.22) {
      if (!enabled) {
        mesh.visible = false;
        mat.opacity = 0;
        return;
      }
      mesh.visible = true;
      mesh.position.set(x, y + 0.006, z);
      mesh.scale.setScalar(radius / 0.16);
      mat.opacity = opacity;
    },
    hide() {
      mesh.visible = false;
      mat.opacity = 0;
    },
    setEnabled(on) {
      enabled = Boolean(on);
      if (!enabled) {
        mesh.visible = false;
        mat.opacity = 0;
      }
    },
    isEnabled: () => enabled,
  };
}

// Compatibility alias for calibration harnesses that previously imported restContact.js.
export function createLoungeDeformer(loungeRoot) {
  return createLoungeSling(loungeRoot);
}
