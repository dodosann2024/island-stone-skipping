import * as THREE from "three";

/**
 * Flat-ground world-space grid test arena for pure geometry & biomechanical gait review.
 * Active ONLY when ?gaitArena=1 is present in the URL. Zero impact on normal gameplay.
 *
 * Floor sits at exact y = 0.000 m, spans 24 m x 24 m ([-12, +12] on X and Z):
 *  - 0.25 m minor grid lines
 *  - 1.00 m major grid lines
 *  - Bold X / Z origin axes and crisp meter tick markers so any foot slide is immediately visible
 */

function createGridTexture(sizeMeters = 24, pxPerMeter = 128) {
  const dim = 2048;
  const canvas = document.createElement("canvas");
  canvas.width = dim;
  canvas.height = dim;
  const ctx = canvas.getContext("2d");

  // Clean neutral warm-studio floor so dark shoes, knees, and silhouette contrast crisply
  ctx.fillStyle = "#e9e5dc";
  ctx.fillRect(0, 0, dim, dim);

  const half = sizeMeters / 2;
  const toPx = (m) => ((m + half) / sizeMeters) * dim;

  // 0.25 m minor grid
  ctx.strokeStyle = "#cbc5b8";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let m = -half; m <= half + 1e-6; m += 0.25) {
    if (Math.abs(m - Math.round(m)) < 1e-3) continue;
    const p = toPx(m);
    ctx.moveTo(p, 0);
    ctx.lineTo(p, dim);
    ctx.moveTo(0, p);
    ctx.lineTo(dim, p);
  }
  ctx.stroke();

  // 1.0 m major grid
  ctx.strokeStyle = "#6b7280";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let m = -half; m <= half; m += 1) {
    const p = toPx(m);
    ctx.moveTo(p, 0);
    ctx.lineTo(p, dim);
    ctx.moveTo(0, p);
    ctx.lineTo(dim, p);
  }
  ctx.stroke();

  // Origin axes: X = terracotta red, Z = teal blue
  const mid = toPx(0);
  ctx.strokeStyle = "#c04b3b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, mid);
  ctx.lineTo(dim, mid);
  ctx.stroke();

  ctx.strokeStyle = "#2c7a7b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(mid, 0);
  ctx.lineTo(mid, dim);
  ctx.stroke();

  // Meter tick markers along X and Z axes and every 2 m across the grid
  ctx.fillStyle = "#374151";
  ctx.font = "bold 18px monospace";
  ctx.textBaseline = "top";
  for (let mx = -half + 1; mx <= half - 1; mx += 1) {
    const px = toPx(mx);
    // Tick along Z = 0
    ctx.fillText(`${mx}m`, px + 4, mid + 5);
    // Secondary labels at Z = -2, +2
    if (mx % 2 === 0) {
      ctx.fillText(`${mx}m`, px + 4, toPx(2) + 5);
      ctx.fillText(`${mx}m`, px + 4, toPx(-2) + 5);
    }
  }
  for (let mz = -half + 1; mz <= half - 1; mz += 1) {
    if (mz === 0) continue;
    const pz = toPx(mz);
    ctx.fillText(`z${mz}m`, mid + 6, pz + 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function createGaitArena(scene) {
  const group = new THREE.Group();
  group.name = "GaitTestArena";

  const size = 24;
  const tex = createGridTexture(size);
  const floorGeo = new THREE.PlaneGeometry(size, size);
  floorGeo.rotateX(-Math.PI / 2);
  const floorMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.92,
    metalness: 0.0,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.name = "gait_arena_floor";
  floor.position.set(0, 0, 0);
  floor.receiveShadow = false;
  floor.castShadow = false;
  group.add(floor);

  // Subtle vertical height reference poles at z = -2.2 m (every 2 m along X) with 0.25 m height bands
  const poleMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8 });
  const bandMat = new THREE.MeshBasicMaterial({ color: 0x475569 });
  for (let x = -4; x <= 4; x += 2) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.5, 8), poleMat);
    pole.position.set(x, 0.75, -2.2);
    group.add(pole);
    for (const h of [0.25, 0.5, 0.75, 1.0, 1.25]) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.018, 8), bandMat);
      band.position.set(x, h, -2.2);
      group.add(band);
    }
  }

  scene.add(group);
  return {
    group,
    floor,
    size,
    halfSize: size / 2,
    sampleY: () => 0,
  };
}
