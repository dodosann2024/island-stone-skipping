import * as THREE from "three";
import { ERGONOMIC_STANDARDS, CABIN_LAYOUT } from "./worldScaleConfig.js";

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

    // Measured center Z-Y contour of lounge_chair_s0.glb (z from -0.72 head to +0.68 foot)
    const zKnots = [-0.72, -0.58, -0.32, -0.02, 0.24, 0.52, 0.68];
    const yKnots = [0.715, 0.655, 0.435, 0.285, 0.242, 0.248, 0.268];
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
    probe.visible = true;
    probe.userData.skipSupport = false;
    probe.userData.softSling = true;
    loungeRoot.add(probe);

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
  const mattressTopY = floorTop + B.mattressTopHeightM; // 0.06 + 0.28 = 0.34 m
  const mattressCenterY = mattressTopY - B.mattressThicknessM * 0.5; // 0.28 m

  const mattress = new THREE.Mesh(
    makeRoundedSoftBox(B.mattressWidthM, B.mattressThicknessM, B.mattressLengthM, 0.036, 28, 6, 40),
    new THREE.MeshStandardMaterial({ map: linenTexture(), color: 0xf6efe2, roughness: 0.94, vertexColors: true })
  );
  mattress.name = "bed_mattress";
  mattress.position.y = mattressCenterY;
  mattress.castShadow = true;
  mattress.receiveShadow = true;
  mattress.userData.skipSupport = true;

  const quilt = new THREE.Mesh(
    makePuffyQuilt(B.quiltWidthM, B.quiltLengthM, 0.048, 36, 48),
    new THREE.MeshStandardMaterial({
      map: quiltPatchTexture(),
      roughness: 0.92,
      vertexColors: true,
      side: THREE.DoubleSide,
    })
  );
  quilt.name = "bed_quilt";
  quilt.position.set(0, mattressTopY + 0.018, 0.20);
  quilt.castShadow = true;
  quilt.receiveShadow = true;
  quilt.userData.skipSupport = true;

  const pillow = new THREE.Mesh(
    makePlumpPillow(B.pillowWidthM, B.pillowHeightM, B.pillowDepthM, 32),
    new THREE.MeshStandardMaterial({ map: linenTexture(), color: 0xfff8ee, roughness: 0.93, vertexColors: true })
  );
  pillow.name = "bed_pillow";
  pillow.position.set(0.0, mattressTopY + B.pillowHeightM * 0.46, -B.mattressLengthM * 0.5 + B.pillowDepthM * 0.92);
  pillow.castShadow = true;
  pillow.receiveShadow = true;
  pillow.userData.skipSupport = true;

  copyRest(mattress);
  copyRest(quilt);
  copyRest(pillow);

  function makeProbe(src, name) {
    const probe = src.clone();
    probe.geometry = src.geometry.clone();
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

  let load = 0;
  let target = 0;
  let vel = 0;
  const body = {
    head: new THREE.Vector3(),
    chest: new THREE.Vector3(),
    pelvis: new THREE.Vector3(),
    calfL: new THREE.Vector3(),
    calfR: new THREE.Vector3(),
    ready: false,
  };
  function deformMesh(mesh, bedGroup, kind, amount, elapsed) {
    restoreRest(mesh);
    const pos = mesh.geometry.attributes.position;
    const rest = mesh.userData.rest;
    const depth = mesh.userData.depth;
    mesh.updateMatrixWorld(true);
    const inv = mesh.matrixWorld.clone().invert();
    const breath = Math.sin(elapsed * 1.35) * 0.003 * amount;

    const head = tmpW.copy(body.head).applyMatrix4(inv);
    const chest = new THREE.Vector3().copy(body.chest).applyMatrix4(inv);
    const pelvis = new THREE.Vector3().copy(body.pelvis).applyMatrix4(inv);
    const calfL = new THREE.Vector3().copy(body.calfL).applyMatrix4(inv);
    const calfR = new THREE.Vector3().copy(body.calfR).applyMatrix4(inv);

    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3;
      let x = rest[ix];
      let y = rest[ix + 1];
      let z = rest[ix + 2];
      let d = 0;
      if (amount > 0.001 && body.ready) {
        if (kind === "pillow") {
          const hx = body.ready ? head.x : 0;
          const hz = body.ready ? head.z : 0;
          const bowl = gauss(x - hx, z - hz, 0.17, 0.15);
          const ring = gauss(x - hx, z - hz, 0.3, 0.24) * (1 - bowl);
          const top = y > 0.01 ? 1 : 0.25;
          d = amount * 0.046 * bowl * top;
          y -= d;
          y += amount * 0.026 * ring * top;
          const outward = ring * amount * 0.022;
          x += Math.sign(x - head.x || 1) * outward;
          z += Math.sign(z - head.z || 1) * outward * 0.7;
        } else {
          const hipW = Math.max(
            gauss(x - pelvis.x, z - pelvis.z, 0.22, 0.26),
            gauss(x, z - 0.02, 0.2, 0.24)
          );
          const chestW = Math.max(
            gauss(x - chest.x, z - chest.z, 0.22, 0.24),
            gauss(x, z + 0.28, 0.2, 0.22)
          );
          const calfW = Math.max(
            gauss(x - calfL.x, z - calfL.z, 0.16, 0.2),
            gauss(x - calfR.x, z - calfR.z, 0.16, 0.2),
            gauss(x, z - 0.42, 0.18, 0.2)
          );
          const top = y > -0.01 ? 1 : 0.2;
          const hipD = kind === "quilt" ? 0.052 : 0.042;
          const chestD = kind === "quilt" ? 0.036 : 0.030;
          const calfD = kind === "quilt" ? 0.024 : 0.020;
          d = amount * top * (hipD * hipW + chestD * chestW + calfD * calfW + breath * chestW);
          y -= d;
          const ridge = amount * top * 0.016 * gauss(x - pelvis.x, z - pelvis.z, 0.34, 0.38) * (1 - hipW);
          y += ridge;
        }
      }
      pos.array[ix] = x;
      pos.array[ix + 1] = y;
      pos.array[ix + 2] = z;
      depth[i] = d;
    }
    pos.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
    shadeByDepth(mesh.geometry, rest, depth, kind === "pillow" ? 0.07 : 0.09, 0.76);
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
      body.ready = true;
    },
    getLoad: () => load,
    update(bedGroup, elapsed, dt) {
      const stiff = target > load ? 22 : 14;
      const damp = 6.4;
      vel += (target - load) * stiff * dt;
      vel *= Math.exp(-damp * dt);
      load = clamp(load + vel * dt, 0, 1.03);
      if (Math.abs(target - load) < 0.002 && Math.abs(vel) < 0.012) {
        load = target;
        vel = 0;
      }
      deformMesh(pillow, bedGroup, "pillow", load, elapsed);
      deformMesh(quilt, bedGroup, "quilt", load, elapsed);
      deformMesh(mattress, bedGroup, "mattress", load * 0.92, elapsed);
    },
  };
}
