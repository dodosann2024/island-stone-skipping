import * as THREE from "three";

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

function isFabricTexel(r, g, b) {
  const teal = g > r + 16 && b > r + 2 && g > 86 && r < 176;
  const cream = r > 188 && g > 182 && b > 160 && Math.abs(r - g) < 30 && r - b < 52;
  return teal || cream;
}

function classifyFabric(mesh) {
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const fabric = new Uint8Array(pos.count);
  const map = mesh.material?.map;
  const img = map?.image;
  if (!img || !uv || !img.width) {
    return null;
  }
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    const x = Math.min(canvas.width - 1, Math.max(0, Math.floor(u * canvas.width)));
    const y = Math.min(canvas.height - 1, Math.max(0, Math.floor((1 - v) * canvas.height)));
    const p = (y * canvas.width + x) * 4;
    fabric[i] = isFabricTexel(data[p], data[p + 1], data[p + 2]) ? 1 : 0;
  }
  return fabric;
}

function hideLoungeFabric(mesh) {
  mesh.geometry = mesh.geometry.clone();
  const geo = mesh.geometry;
  const fabric = classifyFabric(mesh);
  const src = geo.index ? geo.index.array : null;
  const pos = geo.attributes.position;
  const triCount = src ? src.length / 3 : pos.count / 3;
  const kept = [];
  for (let t = 0; t < triCount; t++) {
    const a = src ? src[t * 3] : t * 3;
    const b = src ? src[t * 3 + 1] : t * 3 + 1;
    const c = src ? src[t * 3 + 2] : t * 3 + 2;
    const votes = fabric ? fabric[a] + fabric[b] + fabric[c] : 0;
    const cx = (pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3;
    const cy = (pos.getY(a) + pos.getY(b) + pos.getY(c)) / 3;
    const cz = (pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3;
    const planeY = 0.704 - 0.4365 * cz;
    const onSling = Math.abs(cx) < 0.48 && cy > 0.28 && cy < 1.24 && Math.abs(cy - planeY) < 0.11;
    if (votes >= 2 || onSling) continue;
    kept.push(a, b, c);
  }
  geo.setIndex(kept);
  geo.computeVertexNormals();
  return true;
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
  let woodMesh = null;
  loungeRoot.traverse((obj) => {
    if (obj.isMesh && obj.geometry?.attributes?.position && !obj.userData.softSling) woodMesh = obj;
  });
  if (!woodMesh) {
    return { setLoad() {}, setBody() {}, update() {}, loaded: () => 0, mesh: null };
  }

  let hidden = hideLoungeFabric(woodMesh);
  const segsX = 28;
  const segsZ = 48;
  const geo = new THREE.PlaneGeometry(1, 1, segsX, segsZ);
  const pos = geo.attributes.position;
  const rest = new Float32Array(pos.count * 3);
  const depth = new Float32Array(pos.count);
  const colors = new Float32Array(pos.count * 3);
  colors.fill(1);
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const head = new THREE.Vector3(0.0, 1.075, -0.785);
  const foot = new THREE.Vector3(0.0, 0.505, 0.768);
  const along = foot.clone().sub(head);
  const length = along.length();
  along.normalize();
  const across = new THREE.Vector3(1, 0, 0);
  const normal = new THREE.Vector3().crossVectors(across, along).normalize();
  if (normal.y < 0) normal.negate();
  const halfW = 0.405;

  function emptyPoint(u, v, out) {
    const x = u * halfW;
    const catenary = 0.034 * Math.sin(Math.PI * v) * (1 - 0.18 * u * u);
    const side = 0.01 * u * u * Math.sin(Math.PI * v);
    out.copy(head).addScaledVector(along, v * length);
    out.x += x;
    out.addScaledVector(normal, -(catenary + side));
    return out;
  }

  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2;
    const v = pos.getY(i) + 0.5;
    emptyPoint(u, v, tmpV);
    pos.setXYZ(i, tmpV.x, tmpV.y, tmpV.z);
    rest[i * 3] = tmpV.x;
    rest[i * 3 + 1] = tmpV.y;
    rest[i * 3 + 2] = tmpV.z;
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

  const probe = mesh.clone();
  probe.geometry = geo.clone();
  const probePos = probe.geometry.attributes.position;
  for (let i = 0; i < probePos.count; i++) {
    probePos.setXYZ(i, rest[i * 3], rest[i * 3 + 1], rest[i * 3 + 2]);
  }
  probe.material = new THREE.MeshBasicMaterial({ visible: false });
  probe.visible = true;
  probe.userData.skipSupport = false;
  probe.userData.softSling = true;
  probe.name = "lounge_canvas_probe";
  loungeRoot.add(probe);

  let target = 0;
  let load = 0;
  let vel = 0;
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
    if (!hidden) hidden = hideLoungeFabric(woodMesh);
    loungeRoot.updateMatrixWorld(true);
    invRoot.copy(loungeRoot.matrixWorld).invert();
    const breath = body.ready ? Math.sin(elapsed * 1.55) * 0.0045 * amount : 0;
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
      tmpV.set(rest[ix], rest[ix + 1], rest[ix + 2]);
      const u = ((i % (segsX + 1)) / segsX) * 2 - 1;
      const v = Math.floor(i / (segsX + 1)) / segsZ;
      let sag = 0;
      if (amount > 0.001 && body.ready) {
        const hipW = gauss(tmpV.x - hip.x, tmpV.z - hip.z, 0.22, 0.28);
        const chestW = gauss(tmpV.x - chest.x, tmpV.z - chest.z, 0.24, 0.26);
        const headW = gauss(tmpV.x - headL.x, tmpV.z - headL.z, 0.2, 0.2);
        const calfW = Math.max(
          gauss(tmpV.x - calfL.x, tmpV.z - calfL.z, 0.16, 0.2),
          gauss(tmpV.x - calfR.x, tmpV.z - calfR.z, 0.16, 0.2)
        );
        sag =
          amount *
          (0.118 * hipW + 0.066 * chestW + 0.04 * headW + 0.036 * calfW + breath * (chestW + hipW));
        const pull = amount * 0.026 * hipW * Math.abs(u);
        tmpV.x -= Math.sign(u || 1) * pull;
      }
      tmpV.addScaledVector(normal, -sag);
      pos.array[ix] = tmpV.x;
      pos.array[ix + 1] = tmpV.y;
      pos.array[ix + 2] = tmpV.z;
      depth[i] = sag + 0.034 * Math.sin(Math.PI * v);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    shadeByDepth(geo, rest, depth, 0.14, 0.5);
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
      const stiff = target > load ? 38 : 26;
      const damp = target > load ? 9.5 : 7.2;
      vel += (target - load) * stiff * dt;
      vel *= Math.exp(-damp * dt);
      load = clamp(load + vel * dt, 0, 1.04);
      if (Math.abs(target - load) < 0.002 && Math.abs(vel) < 0.01) {
        load = target;
        vel = 0;
      }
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
  const mattress = new THREE.Mesh(
    makeRoundedSoftBox(1.78, 0.18, 2.24, 0.055, 32, 8, 48),
    new THREE.MeshStandardMaterial({ map: linenTexture(), color: 0xf6efe2, roughness: 0.94, vertexColors: true })
  );
  mattress.name = "bed_mattress";
  mattress.position.y = 0.43;
  mattress.castShadow = true;
  mattress.receiveShadow = true;
  mattress.userData.skipSupport = true;

  const quilt = new THREE.Mesh(
    makePuffyQuilt(1.72, 1.42, 0.085, 44, 60),
    new THREE.MeshStandardMaterial({
      map: quiltPatchTexture(),
      roughness: 0.92,
      vertexColors: true,
      side: THREE.DoubleSide,
    })
  );
  quilt.name = "bed_quilt";
  quilt.position.set(0, 0.538, 0.34);
  quilt.castShadow = true;
  quilt.receiveShadow = true;
  quilt.userData.skipSupport = true;

  const pillow = new THREE.Mesh(
    makePlumpPillow(0.78, 0.16, 0.42, 36),
    new THREE.MeshStandardMaterial({ map: linenTexture(), color: 0xfff8ee, roughness: 0.93, vertexColors: true })
  );
  pillow.name = "bed_pillow";
  pillow.position.set(0.0, 0.575, -0.84);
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
          d = amount * 0.062 * bowl * top;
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
          const hipD = kind === "quilt" ? 0.086 : 0.07;
          const chestD = kind === "quilt" ? 0.052 : 0.046;
          const calfD = kind === "quilt" ? 0.036 : 0.03;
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
    shadeByDepth(mesh.geometry, rest, depth, kind === "pillow" ? 0.06 : 0.08, 0.58);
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
