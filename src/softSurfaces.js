import * as THREE from "three";
import { ERGONOMIC_STANDARDS, CABIN_LAYOUT } from "./worldScaleConfig.js";
import { softBodyManager, sampleSoftSurfaceHeight, getSoftBodyDiagnostics } from "./physics/softSurfaces.js";
export { softBodyManager, sampleSoftSurfaceHeight, getSoftBodyDiagnostics };

const tmpV = new THREE.Vector3();
const tmpW = new THREE.Vector3();

function canvasTex(draw, w = 512, h = 512, repeatX = 1, repeatY = 1) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

export function stripeCanvasTexture() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#f3ead6";
    ctx.fillRect(0, 0, w, h);
    const stripe = 46;
    for (let x = 0; x < w; x += stripe) {
      ctx.fillStyle = x % (stripe * 2) === 0 ? "#3f8f86" : "#f4efe2";
      ctx.fillRect(x, 0, stripe * 0.52, h);
    }
    ctx.globalAlpha = 0.12;
    for (let y = 0; y < h; y += 7) {
      ctx.fillStyle = y % 14 === 0 ? "#d9c8a4" : "#ffffff";
      ctx.fillRect(0, y, w, 1);
    }
    ctx.globalAlpha = 0.08;
    for (let i = 0; i < 180; i++) {
      ctx.fillStyle = i % 2 ? "#2f6f68" : "#fff8ea";
      ctx.fillRect((i * 47) % w, (i * 91) % h, 2, 2);
    }
    ctx.globalAlpha = 1;
  }, 512, 512, 1.15, 2.4);
}

export function linenTexture() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#f3ead8";
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 0.1;
    for (let y = 0; y < h; y += 3) {
      ctx.strokeStyle = y % 6 === 0 ? "#e2d3b4" : "#fffaf0";
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y + 1);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }, 256, 256, 2.4, 3.2);
}

export function quiltPatchTexture() {
  return canvasTex((ctx, w, h) => {
    const colors = ["#d96b5c", "#f0d7a4", "#3f8f86", "#f7efe0", "#c9844a"];
    const cell = 32;
    for (let y = 0; y < h; y += cell) {
      for (let x = 0; x < w; x += cell) {
        ctx.fillStyle = colors[((x + y) / cell) % colors.length];
        ctx.fillRect(x, y, cell, cell);
        ctx.strokeStyle = "rgba(90, 52, 28, 0.22)";
        ctx.strokeRect(x + 1.5, y + 1.5, cell - 3, cell - 3);
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        ctx.fillRect(x + 4, y + 4, cell - 8, 5);
      }
    }
  }, 256, 256, 3.2, 4.4);
}

export function driftwoodTexture() {
  return canvasTex((ctx, w, h) => {
    ctx.fillStyle = "#c4925c";
    ctx.fillRect(0, 0, w, h);
    const boards = 6;
    const bw = w / boards;
    for (let i = 0; i < boards; i++) {
      const x = i * bw;
      ctx.fillStyle = i % 2 ? "#d0a06a" : "#b7844e";
      ctx.fillRect(x, 0, bw - 1, h);
      ctx.strokeStyle = "rgba(90, 52, 24, 0.35)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + bw - 1, 0);
      ctx.lineTo(x + bw - 1, h);
      ctx.stroke();
      ctx.globalAlpha = 0.2;
      for (let g = 0; g < 7; g++) {
        ctx.strokeStyle = g % 2 ? "#8a5732" : "#e0b888";
        ctx.beginPath();
        const gx = x + 3 + g * (bw / 8);
        ctx.moveTo(gx, 0);
        ctx.bezierCurveTo(gx + 3, h * 0.3, gx - 3, h * 0.7, gx + 1, h);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }, 256, 256, 1.2, 2.2);
}

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

function gauss(dx, dz, rx, rz) {
  return Math.exp(-(dx * dx) / (rx * rx) - (dz * dz) / (rz * rz));
}

export function makeRoundedSoftBox(width, height, depth, radius, segX, segY, segZ) {
  const geo = new THREE.BoxGeometry(width, height, depth, segX, segY, segZ);
  const pos = geo.attributes.position;
  const hx = width * 0.5;
  const hy = height * 0.5;
  const hz = depth * 0.5;
  const r = Math.min(radius, hx * 0.48, hy * 0.48, hz * 0.48);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ix = clamp(x, -(hx - r), hx - r);
    const iy = clamp(y, -(hy - r), hy - r);
    const iz = clamp(z, -(hz - r), hz - r);
    let dx = x - ix;
    let dy = y - iy;
    let dz = z - iz;
    const len = Math.hypot(dx, dy, dz);
    if (len > 1e-6) {
      dx = (dx / len) * r;
      dy = (dy / len) * r;
      dz = (dz / len) * r;
    }
    pos.setXYZ(i, ix + dx, iy + dy, iz + dz);
  }
  geo.computeVertexNormals();
  return geo;
}

export function makePlumpPillow(width, height, depth, seg = 36) {
  const geo = new THREE.SphereGeometry(1, seg, Math.max(24, Math.round(seg * 0.72)));
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const ax = Math.abs(x);
    const az = Math.abs(z);
    const pinch = 1 - 0.16 * Math.pow(Math.max(ax, az), 2.4);
    y *= 0.92 + 0.18 * (1 - ax * ax) * (1 - az * az);
    x *= pinch;
    z *= pinch;
    const seam = Math.exp(-((y * y) / 0.018)) * 0.045;
    x *= 1 - seam * 0.35;
    z *= 1 - seam * 0.35;
    pos.setXYZ(i, x * width * 0.5, y * height * 0.5, z * depth * 0.5);
  }
  geo.computeVertexNormals();
  return geo;
}

export function makePuffyQuilt(width, depth, thickness, segX, segZ) {
  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const hx = width * 0.5;
  const hz = depth * 0.5;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const u = x / hx;
    const v = z / hz;
    const edge = Math.max(Math.abs(u), Math.abs(v));
    const drape = Math.pow(clamp((edge - 0.78) / 0.22, 0, 1), 1.35);
    const puff =
      0.018 +
      0.012 * Math.sin((x + hx) * 18.0) * Math.sin((z + hz) * 16.0) +
      0.006 * Math.cos(x * 9.0 + z * 7.0);
    const y = thickness * 0.5 + puff * (1 - drape * 0.55) - drape * (thickness * 0.72);
    const pull = drape * 0.018;
    pos.setXYZ(i, x * (1 - pull), y, z * (1 - pull));
    colors[i * 3] = 1;
    colors[i * 3 + 1] = 1;
    colors[i * 3 + 2] = 1;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function hideOriginalLounge(loungeRoot) {
  loungeRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    if (obj.userData.softSling || obj.userData.proceduralFrame) return;
    obj.visible = false;
    obj.userData.skipSupport = true;
    obj.raycast = () => {};
  });
}

function markFrame(mesh) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.proceduralFrame = true;
  mesh.userData.skipSupport = true;
  return mesh;
}

function addLimb(group, a, b, radiusA, radiusB, mat, segs = 12) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = Math.max(0.02, dir.length());
  const mesh = markFrame(new THREE.Mesh(new THREE.CylinderGeometry(radiusB, radiusA, len, segs, 1), mat));
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  group.add(mesh);
  return mesh;
}

function addDowel(group, pos, mat, length = 0.078) {
  const mesh = markFrame(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, length, 10), mat));
  mesh.position.copy(pos);
  mesh.rotation.z = Math.PI / 2;
  group.add(mesh);
  return mesh;
}

function buildDriftwoodLoungeFrame(loungeRoot) {
  const wood = new THREE.MeshStandardMaterial({
    map: driftwoodTexture(),
    color: 0xf0d2a4,
    roughness: 0.84,
    metalness: 0,
  });
  const dowelMat = new THREE.MeshStandardMaterial({
    map: driftwoodTexture(),
    color: 0x8a5732,
    roughness: 0.8,
    metalness: 0,
  });
  const frame = new THREE.Group();
  frame.name = "lounge_driftwood_frame";

  const railX = 0.458;
  const headY = 1.092;
  const footY = 0.518;
  const headZ = -0.792;
  const footZ = 0.772;
  const railDrop = 0.052;
  const headL = new THREE.Vector3(-railX, headY - railDrop, headZ);
  const headR = new THREE.Vector3(railX, headY - railDrop, headZ);
  const footL = new THREE.Vector3(-railX, footY - railDrop, footZ);
  const footR = new THREE.Vector3(railX, footY - railDrop, footZ);
  const barHeadL = new THREE.Vector3(-railX, headY, headZ);
  const barHeadR = new THREE.Vector3(railX, headY, headZ);
  const barFootL = new THREE.Vector3(-railX, footY, footZ);
  const barFootR = new THREE.Vector3(railX, footY, footZ);

  addLimb(frame, headL, footL, 0.03, 0.028, wood, 14);
  addLimb(frame, headR, footR, 0.03, 0.028, wood, 14);
  addLimb(frame, barHeadL, barHeadR, 0.03, 0.03, wood, 14);
  addLimb(frame, barFootL, barFootR, 0.028, 0.028, wood, 14);
  addLimb(frame, barHeadL, headL, 0.024, 0.024, wood, 10);
  addLimb(frame, barHeadR, headR, 0.024, 0.024, wood, 10);
  addLimb(frame, barFootL, footL, 0.022, 0.022, wood, 10);
  addLimb(frame, barFootR, footR, 0.022, 0.022, wood, 10);

  const rearFootL = new THREE.Vector3(-railX, 0.018, -0.56);
  const rearFootR = new THREE.Vector3(railX, 0.018, -0.56);
  const frontFootL = new THREE.Vector3(-railX, 0.018, 0.54);
  const frontFootR = new THREE.Vector3(railX, 0.018, 0.54);
  const rearJointL = new THREE.Vector3(-railX, 0.78, -0.42);
  const rearJointR = new THREE.Vector3(railX, 0.78, -0.42);
  const frontJointL = new THREE.Vector3(-railX, 0.58, 0.42);
  const frontJointR = new THREE.Vector3(railX, 0.58, 0.42);

  addLimb(frame, headL, rearFootL, 0.028, 0.026, wood);
  addLimb(frame, headR, rearFootR, 0.028, 0.026, wood);
  addLimb(frame, frontJointL, frontFootL, 0.026, 0.024, wood);
  addLimb(frame, frontJointR, frontFootR, 0.026, 0.024, wood);
  addLimb(frame, rearJointL, frontFootL, 0.024, 0.022, wood);
  addLimb(frame, rearJointR, frontFootR, 0.024, 0.022, wood);
  addLimb(frame, frontJointL, rearFootL, 0.024, 0.022, wood);
  addLimb(frame, frontJointR, rearFootR, 0.024, 0.022, wood);

  addLimb(frame, rearFootL, rearFootR, 0.02, 0.02, wood, 10);
  addLimb(frame, frontFootL, frontFootR, 0.02, 0.02, wood, 10);
  addLimb(
    frame,
    new THREE.Vector3(-railX, 0.34, -0.02),
    new THREE.Vector3(railX, 0.34, -0.02),
    0.018,
    0.018,
    wood,
    10
  );

  const dowels = [
    barHeadL, barHeadR, barFootL, barFootR,
    rearJointL, rearJointR, frontJointL, frontJointR,
    new THREE.Vector3(-railX, 0.4, -0.08),
    new THREE.Vector3(railX, 0.4, -0.08),
  ];
  for (const p of dowels) addDowel(frame, p, dowelMat);

  loungeRoot.add(frame);
  return { frame, railX, headY, footY, headZ, footZ };
}

function ensureVertexColors(geo) {
  if (!geo.attributes.color) {
    const colors = new Float32Array(geo.attributes.position.count * 3);
    colors.fill(1);
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  }
}

function shadeByDepth(geo, rest, depth, maxDepth, ao = 0.42) {
  ensureVertexColors(geo);
  const col = geo.attributes.color;
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const d = Math.max(0, depth[i] || 0);
    const t = clamp(d / maxDepth, 0, 1);
    const shade = 1 - ao * t * t;
    col.setXYZ(i, shade, shade * 0.985, shade * 0.96);
  }
  col.needsUpdate = true;
}

function fitVintageProbeToVisibleCanvas(loungeRoot, probe, rest) {
  loungeRoot.updateMatrixWorld(true);
  probe.updateMatrixWorld(true);
  const vis = [];
  const tmp = new THREE.Vector3();
  loungeRoot.traverse((obj) => {
    if (!obj.isMesh || obj === probe || !obj.geometry?.attributes?.position) return;
    const attr = obj.geometry.attributes.position;
    for (let i = 0; i < attr.count; i++) {
      tmp.fromBufferAttribute(attr, i).applyMatrix4(obj.matrixWorld);
      vis.push(tmp.x, tmp.y, tmp.z);
    }
  });
  if (!vis.length) return;
  const pos = probe.geometry.attributes.position;
  const world = new THREE.Vector3();
  const local = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    world.fromBufferAttribute(pos, i).applyMatrix4(probe.matrixWorld);
    let bestD = Infinity;
    let bestY = null;
    let fallbackD = Infinity;
    let fallbackY = world.y;
    for (let k = 0; k < vis.length; k += 3) {
      const dx = vis[k] - world.x;
      const dz = vis[k + 2] - world.z;
      const d = dx * dx + dz * dz;
      if (d < fallbackD) {
        fallbackD = d;
        fallbackY = vis[k + 1];
      }
      // Prefer the canvas under the old over-high probe, not the side rails.
      if (vis[k + 1] <= world.y + 0.01 && d < bestD) {
        bestD = d;
        bestY = vis[k + 1];
      }
    }
    const hitY = bestY != null && bestD < 0.012 ? bestY : (fallbackD < 0.012 ? fallbackY : null);
    if (hitY == null) continue;
    world.y = hitY;
    local.copy(world);
    probe.worldToLocal(local);
    pos.setY(i, local.y);
    rest[i * 3 + 1] = local.y;
  }
  pos.needsUpdate = true;
  probe.geometry.computeVertexNormals();
}

export function createLoungeSling(loungeRoot) {
  if (loungeRoot?.userData?.isVintageGlbLounger) {
    // Preserve the 100% authentic vintage Tripo lounge_chair_s0.glb visual mesh,
    // and attach a smooth invisible support probe matching its measured ergonomic contour.
    const segsX = 12;
    const segsZ = 28;
    const slingW = 0.54;
    const geo = new THREE.PlaneGeometry(slingW, 1, segsX, segsZ);
    const pos = geo.attributes.position;
    const rest = new Float32Array(pos.count * 3);

    // Exact measured center Z-Y contour of lounge_chair_s0.glb along its principal axis (head -0.80 to foot +0.80)
    const zKnots = [-0.80, -0.60, -0.40, -0.20, 0.00, 0.20, 0.40, 0.60, 0.80];
    const yKnots = [0.950, 0.830, 0.660, 0.510, 0.410, 0.360, 0.336, 0.346, 0.380];
    function evalVintageProfile(v) {
      const z = THREE.MathUtils.lerp(zKnots[0], zKnots[zKnots.length - 1], v);
      for (let k = 0; k < zKnots.length - 1; k++) {
        if (z <= zKnots[k + 1] || k === zKnots.length - 2) {
          const t = clamp((z - zKnots[k]) / (zKnots[k + 1] - zKnots[k]), 0, 1);
          return [z, THREE.MathUtils.lerp(yKnots[k], yKnots[k + 1], t)];
        }
      }
      return [z, 0.245];
    }

    for (let i = 0; i < pos.count; i++) {
      const uNorm = ((i % (segsX + 1)) / segsX) * 2 - 1;
      const v = Math.floor(i / (segsX + 1)) / segsZ;
      const [z, y] = evalVintageProfile(v);
      const x = uNorm * slingW * 0.5;
      pos.setXYZ(i, x, y, z);
      rest[i * 3] = x;
      rest[i * 3 + 1] = y;
      rest[i * 3 + 2] = z;
    }
    geo.computeVertexNormals();

    const probe = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide }));
    probe.name = "lounge_canvas_probe";
    probe.rotation.y = -0.0637; // align with measured principal axis of lounge_chair_s0.glb
    probe.visible = true;
    probe.userData.skipSupport = false;
    probe.userData.softSling = true;
    loungeRoot.add(probe);
    // yKnots were authored in unscaled GLB space. The live chair is scaled, so
    // snap the support probe onto the rendered canvas instead of floating above it.
    fitVintageProbeToVisibleCanvas(loungeRoot, probe, rest);

    let target = 0;
    let load = 0;
    return {
      mesh: probe,
      setLoad(on) { target = on ? 1 : 0; },
      setBody() {},
      update(dt) {
        const rate = target > load ? 8.0 : 6.0;
        load = clamp(load + (target - load) * (1 - Math.exp(-rate * dt)), 0, 1);
        for (let i = 0; i < pos.count; i++) {
          const v = Math.floor(i / (segsX + 1)) / segsZ;
          const sag = load * 0.014 * Math.sin(Math.PI * v);
          pos.array[i * 3 + 1] = rest[i * 3 + 1] - sag;
        }
        pos.needsUpdate = true;
      },
      loaded: () => load,
    };
  }
  if (loungeRoot?.userData?.isErgonomicLounger && loungeRoot.userData.ergonomics?.profileZY) {
    const ergo = loungeRoot.userData.ergonomics;
    const oldSling = loungeRoot.getObjectByName("lounger_redesigned_sling");
    if (oldSling) oldSling.parent.remove(oldSling);

    const segsX = 20;
    const segsZ = 40;
    const slingW = ergo.usableSlingWidthM;
    const geo = new THREE.PlaneGeometry(slingW, 1, segsX, segsZ);
    const pos = geo.attributes.position;
    const rest = new Float32Array(pos.count * 3);
    const depth = new Float32Array(pos.count);
    const colors = new Float32Array(pos.count * 3);
    colors.fill(1);
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    function evalErgonomicPoint(uNorm, v, amount, elapsed, hip, chest, calfL, calfR, out) {
      const x = uNorm * slingW * 0.5;
      const [z, yBase] = ergo.profileZY(v);
      const emptySag = (1 - uNorm * uNorm) * 0.012 * Math.sin(Math.PI * v);
      let sag = emptySag;
      if (amount > 0.001) {
        const span = Math.sin(Math.PI * v);
        const across = 1 - 0.35 * uNorm * uNorm;
        const hipBias = Math.exp(-((v - 0.56) * (v - 0.56)) / 0.055);
        const breath = Math.sin(elapsed * 1.55) * 0.002 * amount;
        sag += amount * (0.014 * span + 0.022 * hipBias + breath * hipBias) * across;
        if (hip) {
          const hipW = gauss(x - hip.x, z - hip.z, 0.16, 0.22);
          const chestW = chest ? gauss(x - chest.x, z - chest.z, 0.18, 0.22) : 0;
          const calfW = (calfL && calfR)
            ? Math.max(gauss(x - calfL.x, z - calfL.z, 0.12, 0.18), gauss(x - calfR.x, z - calfR.z, 0.12, 0.18))
            : 0;
          sag += amount * (0.012 * hipW + 0.009 * chestW + 0.006 * calfW);
        }
      }
      out.set(x, yBase + 0.012 - sag, z);
      return sag;
    }

    for (let i = 0; i < pos.count; i++) {
      const uNorm = ((i % (segsX + 1)) / segsX) * 2 - 1;
      const v = Math.floor(i / (segsX + 1)) / segsZ;
      const sag = evalErgonomicPoint(uNorm, v, 0, 0, null, null, null, null, tmpV);
      pos.setXYZ(i, tmpV.x, tmpV.y, tmpV.z);
      rest[i * 3] = tmpV.x;
      rest[i * 3 + 1] = tmpV.y;
      rest[i * 3 + 2] = tmpV.z;
      depth[i] = sag;
    }
    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      map: stripeCanvasTexture(),
      roughness: 0.88,
      metalness: 0,
      side: THREE.DoubleSide,
      vertexColors: true,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = "lounge_canvas_sling";
    mesh.userData.softSling = true;
    mesh.userData.skipSupport = true;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    loungeRoot.add(mesh);

    const probe = mesh.clone();
    probe.geometry = geo.clone();
    probe.material = new THREE.MeshBasicMaterial({ visible: false });
    probe.visible = true;
    probe.userData.skipSupport = false;
    probe.userData.softSling = true;
    probe.name = "lounge_canvas_probe";
    loungeRoot.add(probe);
    const probePos = probe.geometry.attributes.position;
    const slingXpbd = softBodyManager.register("lounge_sling", {
      mode: "heightfield",
      nx: 10,
      nz: 18,
      width: slingW,
      depth: 1.55,
      restTopY: 0.0,
      maxDepression: 0.055,
      structuralCompliance: 0.0007,
      bendingCompliance: 0.003,
      anchorCompliance: 0.0025,
      pinEdges: true,
      iterations: 3,
      mesh,
      topThreshold: -10,
    });

    let target = 0;
    let load = 0;
    const body = {
      pelvis: new THREE.Vector3(),
      chest: new THREE.Vector3(),
      head: new THREE.Vector3(),
      calfL: new THREE.Vector3(),
      calfR: new THREE.Vector3(),
      ready: false,
    };
    const invRoot = new THREE.Matrix4();
    const localOf = (world, out) => out.copy(world).applyMatrix4(invRoot);

    function apply(amount, elapsed) {
      loungeRoot.updateMatrixWorld(true);
      invRoot.copy(loungeRoot.matrixWorld).invert();
      const hip = new THREE.Vector3();
      const chest = new THREE.Vector3();
      const calfL = new THREE.Vector3();
      const calfR = new THREE.Vector3();
      if (body.ready) {
        localOf(body.pelvis, hip);
        localOf(body.chest, chest);
        localOf(body.calfL, calfL);
        localOf(body.calfR, calfR);
      }
      for (let i = 0; i < pos.count; i++) {
        const ix = i * 3;
        const uNorm = ((i % (segsX + 1)) / segsX) * 2 - 1;
        const v = Math.floor(i / (segsX + 1)) / segsZ;
        const sag = evalErgonomicPoint(
          uNorm, v, amount, elapsed,
          body.ready ? hip : null,
          body.ready ? chest : null,
          body.ready ? calfL : null,
          body.ready ? calfR : null,
          tmpV
        );
        depth[i] = sag;
        pos.array[ix] = tmpV.x;
        pos.array[ix + 1] = tmpV.y;
        pos.array[ix + 2] = tmpV.z;
        probePos.array[ix] = tmpV.x;
        probePos.array[ix + 1] = tmpV.y;
        probePos.array[ix + 2] = tmpV.z;
      }
      pos.needsUpdate = true;
      probePos.needsUpdate = true;
      geo.computeVertexNormals();
      probe.geometry.computeVertexNormals();
      probe.geometry.computeBoundingSphere();
      shadeByDepth(geo, rest, depth, 0.08, 0.62);
    }

    return {
      mesh,
      setLoad(on) { target = on ? 1 : 0; },
      setBody(points) {
        if (!points) { body.ready = false; return; }
        body.pelvis.copy(points.pelvis);
        body.chest.copy(points.chest);
        body.head.copy(points.head);
        body.calfL.copy(points.calfL);
        body.calfR.copy(points.calfR);
        body.ready = true;
      },
      update(dt, elapsed = 0) {
        const rate = target > load ? 8.2 : 6.0;
        load = clamp(load + (target - load) * (1 - Math.exp(-rate * dt)), 0, 1);
        if (Math.abs(target - load) < 0.002) load = target;
        apply(load, elapsed);
      },
      loaded: () => load,
    };
  }
  hideOriginalLounge(loungeRoot);
  const built = buildDriftwoodLoungeFrame(loungeRoot);
  const segsX = 28;
  const segsZ = 48;
  const geo = new THREE.PlaneGeometry(1, 1, segsX, segsZ);
  const pos = geo.attributes.position;
  const rest = new Float32Array(pos.count * 3);
  const depth = new Float32Array(pos.count);
  const colors = new Float32Array(pos.count * 3);
  colors.fill(1);
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const barR = 0.03;
  const head = new THREE.Vector3(0.0, built.headY + barR * 0.15, built.headZ);
  const foot = new THREE.Vector3(0.0, built.footY + barR * 0.15, built.footZ);
  const along = foot.clone().sub(head);
  const length = along.length();
  along.normalize();
  const across = new THREE.Vector3(1, 0, 0);
  const normal = new THREE.Vector3().crossVectors(across, along).normalize();
  if (normal.y < 0) normal.negate();
  const halfW = 0.428;

  function wrapAroundBar(u, v, out) {
    const end = v < 0.045 ? 0 : v > 0.955 ? 1 : -1;
    if (end < 0) return;
    const t = end === 0 ? 1 - v / 0.045 : (v - 0.955) / 0.045;
    const ang = t * 1.15;
    const bar = end === 0 ? head : foot;
    const radial = tmpW.copy(normal).multiplyScalar(Math.cos(ang) * barR);
    const tangent = new THREE.Vector3().copy(along).multiplyScalar((end === 0 ? -1 : 1) * Math.sin(ang) * barR);
    out.copy(bar);
    out.x = u * halfW;
    out.add(radial).add(tangent);
  }

  function slingPoint(u, v, amount, elapsed, hip, chest, headL, calfL, calfR, out) {
    const x = u * halfW;
    const span = Math.sin(Math.PI * v);
    const acrossHold = 1 - 0.22 * u * u;
    const hipBias = Math.exp(-((v - 0.5) * (v - 0.5)) / 0.06);
    const empty = 0.062 * span * acrossHold;
    let sag = empty;
    if (amount > 0.001) {
      const breath = Math.sin(elapsed * 1.55) * 0.0035 * amount;
      const uCurve =
        amount * (0.052 * span + 0.064 * hipBias + breath * hipBias) * acrossHold;
      sag += uCurve;
      if (hip) {
        const hipW = gauss(x - hip.x, 0, 0.24, 1);
        const chestW = gauss(x - chest.x, 0, 0.26, 1);
        sag += amount * (0.018 * hipW * hipBias + 0.01 * chestW * Math.exp(-((v - 0.32) * (v - 0.32)) / 0.04));
      }
    }
    out.copy(head).addScaledVector(along, v * length);
    out.x += x;
    out.addScaledVector(normal, -sag);
    wrapAroundBar(u, v, out);
    return sag;
  }

  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2;
    const v = pos.getY(i) + 0.5;
    const sag = slingPoint(u, v, 0, 0, null, null, null, null, null, tmpV);
    pos.setXYZ(i, tmpV.x, tmpV.y, tmpV.z);
    rest[i * 3] = tmpV.x;
    rest[i * 3 + 1] = tmpV.y;
    rest[i * 3 + 2] = tmpV.z;
    depth[i] = sag;
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    map: stripeCanvasTexture(),
    roughness: 0.9,
    metalness: 0,
    side: THREE.DoubleSide,
    vertexColors: true,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = "lounge_canvas_sling";
  mesh.userData.softSling = true;
  mesh.userData.skipSupport = true;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  loungeRoot.add(mesh);

  const wrapMat = mat.clone();
  wrapMat.vertexColors = false;
  for (const bar of [head, foot]) {
    const wrap = new THREE.Mesh(
      new THREE.CylinderGeometry(barR + 0.008, barR + 0.008, halfW * 2.02, 16, 1, true, Math.PI * 0.15, Math.PI * 1.15),
      wrapMat
    );
    wrap.rotation.z = Math.PI / 2;
    wrap.position.copy(bar);
    wrap.userData.softSling = true;
    wrap.userData.skipSupport = true;
    wrap.castShadow = true;
    wrap.receiveShadow = true;
    wrap.name = "lounge_canvas_wrap";
    loungeRoot.add(wrap);
  }

  const probe = mesh.clone();
  probe.geometry = geo.clone();
  probe.material = new THREE.MeshBasicMaterial({ visible: false });
  probe.visible = true;
  probe.userData.skipSupport = false;
  probe.userData.softSling = true;
  probe.name = "lounge_canvas_probe";
  loungeRoot.add(probe);
  const probePos = probe.geometry.attributes.position;

  let target = 0;
  let load = 0;
  const body = {
    pelvis: new THREE.Vector3(),
    chest: new THREE.Vector3(),
    head: new THREE.Vector3(),
    calfL: new THREE.Vector3(),
    calfR: new THREE.Vector3(),
    ready: false,
  };
  const invRoot = new THREE.Matrix4();

  function localOf(world, out) {
    return out.copy(world).applyMatrix4(invRoot);
  }

  function apply(amount, elapsed) {
    hideOriginalLounge(loungeRoot);
    loungeRoot.updateMatrixWorld(true);
    invRoot.copy(loungeRoot.matrixWorld).invert();
    const hip = new THREE.Vector3();
    const chest = new THREE.Vector3();
    const headL = new THREE.Vector3();
    const calfL = new THREE.Vector3();
    const calfR = new THREE.Vector3();
    if (body.ready) {
      localOf(body.pelvis, hip);
      localOf(body.chest, chest);
      localOf(body.head, headL);
      localOf(body.calfL, calfL);
      localOf(body.calfR, calfR);
    }

    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3;
      const u = ((i % (segsX + 1)) / segsX) * 2 - 1;
      const v = Math.floor(i / (segsX + 1)) / segsZ;
      const sag = slingPoint(
        u,
        v,
        amount,
        elapsed,
        body.ready ? hip : null,
        body.ready ? chest : null,
        body.ready ? headL : null,
        body.ready ? calfL : null,
        body.ready ? calfR : null,
        tmpV
      );
      if (amount > 0.001 && body.ready) {
        const hipW = gauss(tmpV.x - hip.x, tmpV.z - hip.z, 0.22, 0.3);
        const chestW = gauss(tmpV.x - chest.x, tmpV.z - chest.z, 0.24, 0.28);
        const calfW = Math.max(
          gauss(tmpV.x - calfL.x, tmpV.z - calfL.z, 0.16, 0.22),
          gauss(tmpV.x - calfR.x, tmpV.z - calfR.z, 0.16, 0.22)
        );
        const pocket = amount * (0.016 * hipW + 0.012 * chestW + 0.01 * calfW);
        tmpV.addScaledVector(normal, -pocket);
        depth[i] = sag + pocket;
      } else {
        depth[i] = sag;
      }
      pos.array[ix] = tmpV.x;
      pos.array[ix + 1] = tmpV.y;
      pos.array[ix + 2] = tmpV.z;
      probePos.array[ix] = tmpV.x;
      probePos.array[ix + 1] = tmpV.y;
      probePos.array[ix + 2] = tmpV.z;
    }
    pos.needsUpdate = true;
    probePos.needsUpdate = true;
    geo.computeVertexNormals();
    probe.geometry.computeVertexNormals();
    probe.geometry.computeBoundingSphere();
    shadeByDepth(geo, rest, depth, 0.18, 0.74);
  }

  return {
    mesh,
    setLoad(on) {
      target = on ? 1 : 0;
    },
    setBody(points) {
      if (!points) {
        body.ready = false;
        return;
      }
      body.pelvis.copy(points.pelvis);
      body.chest.copy(points.chest);
      body.head.copy(points.head);
      body.calfL.copy(points.calfL);
      body.calfR.copy(points.calfR);
      body.ready = true;
    },
    update(dt, elapsed = 0) {
      const rate = target > load ? 8.2 : 6.0;
      load = clamp(load + (target - load) * (1 - Math.exp(-rate * dt)), 0, 1);
      if (Math.abs(target - load) < 0.002) load = target;
      apply(load, elapsed);
    },
    loaded: () => load,
  };
}

function copyRest(mesh) {
  mesh.geometry = mesh.geometry.clone();
  const pos = mesh.geometry.attributes.position;
  mesh.userData.rest = pos.array.slice();
  mesh.userData.depth = new Float32Array(pos.count);
  ensureVertexColors(mesh.geometry);
}

function restoreRest(mesh) {
  const pos = mesh.geometry.attributes.position;
  pos.array.set(mesh.userData.rest);
  pos.needsUpdate = true;
}

export function createBedSoftBodies() {
  const B = ERGONOMIC_STANDARDS.bed;
  const floorTop = CABIN_LAYOUT.floorTopY; // 0.06 m
  const mattressTopY = floorTop + B.mattressTopHeightM; // 0.06 + 0.45 = 0.51 m (Scheme C)
  const mattressCenterY = mattressTopY - B.mattressThicknessM * 0.5;

  const mattress = new THREE.Mesh(
    makeRoundedSoftBox(B.mattressWidthM, B.mattressThicknessM, B.mattressLengthM, 0.036, 16, 4, 22),
    new THREE.MeshStandardMaterial({ map: linenTexture(), color: 0xf6efe2, roughness: 0.94, vertexColors: true })
  );
  mattress.name = "bed_mattress";
  mattress.position.y = mattressCenterY;
  mattress.castShadow = true;
  mattress.receiveShadow = true;
  mattress.userData.skipSupport = true;

  const quilt = new THREE.Mesh(
    makePuffyQuilt(B.quiltWidthM, 1.58, 0.056, 18, 24),
    new THREE.MeshStandardMaterial({
      map: quiltPatchTexture(),
      roughness: 0.92,
      vertexColors: true,
      side: THREE.DoubleSide,
    })
  );
  quilt.name = "bed_quilt";
  quilt.position.set(0, mattressTopY + 0.034, 0.06);
  quilt.castShadow = true;
  quilt.receiveShadow = true;
  quilt.userData.skipSupport = true;

  const pillow = new THREE.Mesh(
    makePlumpPillow(B.pillowWidthM, B.pillowHeightM, B.pillowDepthM, 18),
    new THREE.MeshStandardMaterial({ map: linenTexture(), color: 0xfff8ee, roughness: 0.93, vertexColors: true })
  );
  pillow.name = "bed_pillow";
  pillow.position.set(0.0, mattressTopY + B.pillowHeightM * 0.46, -B.mattressLengthM * 0.5 + B.pillowDepthM * 0.68);
  pillow.castShadow = true;
  pillow.receiveShadow = true;
  pillow.userData.skipSupport = true;

  copyRest(mattress);
  copyRest(quilt);
  copyRest(pillow);

  function makeProbe(srcMesh, name) {
    const probe = srcMesh.clone();
    probe.geometry = srcMesh.geometry.clone();
    probe.material = new THREE.MeshBasicMaterial({ visible: false });
    probe.name = name;
    probe.userData.skipSupport = false;
    probe.castShadow = false;
    probe.receiveShadow = false;
    return probe;
  }
  const mattressProbe = makeProbe(mattress, "bed_mattress_probe");
  const quiltProbe = makeProbe(quilt, "bed_quilt_probe");
  const pillowProbe = makeProbe(pillow, "bed_pillow_probe");

  // Register unified XPBD grids (shared state for visual mesh + sampleSoftSurfaceHeight collision)
  const mattressGrid = softBodyManager.register("bed_mattress", {
    mode: "heightfield",
    nx: 12,
    nz: 20,
    width: B.mattressWidthM,
    depth: B.mattressLengthM,
    restTopY: B.mattressThicknessM * 0.5,
    maxDepression: 0.052,
    structuralCompliance: 0.0009,
    bendingCompliance: 0.0038,
    anchorCompliance: 0.0020,
    iterations: 3,
    mesh: mattress,
    topThreshold: B.mattressThicknessM * 0.5 - 0.018,
  });

  const pillowGrid = softBodyManager.register("bed_pillow", {
    mode: "heightfield",
    nx: 10,
    nz: 8,
    width: B.pillowWidthM,
    depth: B.pillowDepthM,
    restTopY: B.pillowHeightM * 0.5,
    maxDepression: 0.048,
    structuralCompliance: 0.0012,
    bendingCompliance: 0.0045,
    anchorCompliance: 0.0018,
    iterations: 3,
    mesh: pillow,
    topThreshold: 0.01,
  });

  const quiltGrid = softBodyManager.register("bed_quilt", {
    mode: "drape",
    nx: 14,
    nz: 18,
    width: B.quiltWidthM,
    depth: 1.58,
    restTopY: 0.036,
    maxDepression: 0.035,
    maxLift: 0.18,
    structuralCompliance: 0.0006,
    bendingCompliance: 0.0028,
    anchorCompliance: 0.0024,
    iterations: 3,
    mesh: quilt,
    topThreshold: -0.01,
  });

  let load = 0;
  let target = 0;
  let vel = 0;
  const body = {
    head: new THREE.Vector3(),
    chest: new THREE.Vector3(),
    pelvis: new THREE.Vector3(),
    calfL: new THREE.Vector3(),
    calfR: new THREE.Vector3(),
    footL: new THREE.Vector3(),
    footR: new THREE.Vector3(),
    ready: false,
  };
  const invMat = new THREE.Matrix4();
  const localHead = new THREE.Vector3();
  const localChest = new THREE.Vector3();
  const localPelvis = new THREE.Vector3();
  const localCalfL = new THREE.Vector3();
  const localCalfR = new THREE.Vector3();
  const localFootL = new THREE.Vector3();
  const localFootR = new THREE.Vector3();

  function syncProbe(srcMesh, probeMesh) {
    const sPos = srcMesh.geometry.attributes.position.array;
    const pPos = probeMesh.geometry.attributes.position;
    pPos.array.set(sPos);
    pPos.needsUpdate = true;
  }

  function updateBedXPBD(elapsed, dt) {
    const breath = Math.sin(elapsed * 1.35) * 0.004 * load;

    // 1. Pillow XPBD colliders
    pillow.updateMatrixWorld(true);
    invMat.copy(pillow.matrixWorld).invert();
    if (load > 0.001) {
      if (body.ready) {
        localHead.copy(body.head).applyMatrix4(invMat);
      } else {
        localHead.set(0, 0, 0);
      }
      pillowGrid.setColliders([{ x: localHead.x, y: 0, z: localHead.z, rx: 0.17, rz: 0.15, depth: 0.044 }], load);
    } else {
      pillowGrid.setColliders([], 0);
    }
    softBodyManager.stepSurface("bed_pillow", dt, elapsed, true);
    syncProbe(pillow, pillowProbe);

    // 2. Mattress XPBD colliders
    mattress.updateMatrixWorld(true);
    invMat.copy(mattress.matrixWorld).invert();
    if (load > 0.001) {
      if (body.ready) {
        localPelvis.copy(body.pelvis).applyMatrix4(invMat);
        localChest.copy(body.chest).applyMatrix4(invMat);
        localCalfL.copy(body.calfL).applyMatrix4(invMat);
        localCalfR.copy(body.calfR).applyMatrix4(invMat);
      } else {
        localPelvis.set(0, 0, 0.02);
        localChest.set(0, 0, -0.26);
        localCalfL.set(-0.09, 0, 0.42);
        localCalfR.set(0.09, 0, 0.42);
      }
      mattressGrid.setColliders(
        [
          { x: localPelvis.x, y: 0, z: localPelvis.z, rx: 0.22, rz: 0.26, depth: 0.042 },
          { x: localChest.x, y: 0, z: localChest.z, rx: 0.22, rz: 0.24, depth: 0.030 + breath },
          { x: localCalfL.x, y: 0, z: localCalfL.z, rx: 0.15, rz: 0.20, depth: 0.018 },
          { x: localCalfR.x, y: 0, z: localCalfR.z, rx: 0.15, rz: 0.20, depth: 0.018 },
        ],
        load * 0.94
      );
    } else {
      mattressGrid.setColliders([], 0);
    }
    softBodyManager.stepSurface("bed_mattress", dt, elapsed, true);
    syncProbe(mattress, mattressProbe);

    // 3. Quilt XPBD drape colliders (drapes softly OVER child torso/legs when lying, relaxes flat when empty)
    quilt.updateMatrixWorld(true);
    invMat.copy(quilt.matrixWorld).invert();
    if (load > 0.001) {
      if (body.ready) {
        localPelvis.copy(body.pelvis).applyMatrix4(invMat);
        localChest.copy(body.chest).applyMatrix4(invMat);
        localCalfL.copy(body.calfL).applyMatrix4(invMat);
        localCalfR.copy(body.calfR).applyMatrix4(invMat);
        localFootL.copy(body.footL).applyMatrix4(invMat);
        localFootR.copy(body.footR).applyMatrix4(invMat);
      } else {
        localPelvis.set(0, 0, -0.10);
        localChest.set(0, 0, -0.35);
        localCalfL.set(-0.09, 0, 0.26);
        localCalfR.set(0.09, 0, 0.26);
        localFootL.set(-0.09, 0, 0.46);
        localFootR.set(0.09, 0, 0.46);
      }
      quiltGrid.setColliders(
        [
          { x: localPelvis.x, y: 0, z: localPelvis.z, rx: 0.24, rz: 0.28, depth: 0.095 },
          { x: localChest.x, y: 0, z: localChest.z, rx: 0.24, rz: 0.25, depth: 0.082 + breath * 1.5 },
          { x: localCalfL.x, y: 0, z: localCalfL.z, rx: 0.16, rz: 0.22, depth: 0.058 },
          { x: localCalfR.x, y: 0, z: localCalfR.z, rx: 0.16, rz: 0.22, depth: 0.058 },
          { x: localFootL.x, y: 0, z: localFootL.z, rx: 0.16, rz: 0.22, depth: 0.118 },
          { x: localFootR.x, y: 0, z: localFootR.z, rx: 0.16, rz: 0.22, depth: 0.118 },
        ],
        load
      );
    } else {
      quiltGrid.setColliders([], 0);
    }
    softBodyManager.stepSurface("bed_quilt", dt, elapsed, true);
    syncProbe(quilt, quiltProbe);
  }

  return {
    mattress,
    quilt,
    pillow,
    mattressProbe,
    quiltProbe,
    pillowProbe,
    setLoad(on) {
      target = on ? 1 : 0;
    },
    snapLoad(on) {
      target = on ? 1 : 0;
      load = target;
      vel = 0;
      for (let i = 0; i < 40; i++) updateBedXPBD(i * 0.016, 0.016);
    },
    setBody(points) {
      if (!points) {
        body.ready = false;
        return;
      }
      body.head.copy(points.head);
      body.chest.copy(points.chest);
      body.pelvis.copy(points.pelvis);
      body.calfL.copy(points.calfL);
      body.calfR.copy(points.calfR);
      if (points.footL) body.footL.copy(points.footL);
      else body.footL.copy(points.calfL);
      if (points.footR) body.footR.copy(points.footR);
      else body.footR.copy(points.calfR);
      body.ready = true;
    },
    getLoad: () => load,
    update(_bedGroup, elapsed, dt) {
      const stiff = target > load ? 22 : 14;
      const damp = 6.4;
      vel += (target - load) * stiff * dt;
      vel *= Math.exp(-damp * dt);
      load = clamp(load + vel * dt, 0, 1.03);
      if (Math.abs(target - load) < 0.002 && Math.abs(vel) < 0.012) {
        load = target;
        vel = 0;
      }
      updateBedXPBD(elapsed, dt);
    },
  };
}
