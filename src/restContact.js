import * as THREE from "three";

const tmpV = new THREE.Vector3();
const tmpW = new THREE.Vector3();
const ray = new THREE.Raycaster();
const down = new THREE.Vector3(0, -1, 0);
const origin = new THREE.Vector3();

export function sampleSupportY(root, x, z, fromY) {
  if (!root) return null;
  origin.set(x, fromY, z);
  ray.set(origin, down);
  const hits = ray.intersectObject(root, true);
  for (const hit of hits) {
    if (hit.object.isMesh) return hit.point.y;
  }
  return null;
}

function isFabricTexel(r, g, b) {
  const teal = g > r + 12 && b > r - 4 && g > 70;
  const pale = r > 168 && g > 168 && b > 150 && Math.abs(r - g) < 36;
  return teal || pale;
}

export function createLoungeDeformer(loungeRoot) {
  let mesh = null;
  loungeRoot.traverse((obj) => {
    if (obj.isMesh && obj.geometry?.attributes?.position) mesh = obj;
  });
  if (!mesh) {
    return { setLoad() {}, update() {}, loaded: () => 0 };
  }

  mesh.geometry = mesh.geometry.clone();
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const rest = pos.array.slice();
  const fabric = new Uint8Array(pos.count);
  const map = mesh.material?.map;
  const img = map?.image;
  let classified = false;

  function classify() {
    if (classified) return;
    if (!img || !uv) {
      for (let i = 0; i < pos.count; i++) fabric[i] = 1;
      classified = true;
      return;
    }
    const canvas = document.createElement("canvas");
    const w = img.width || 0;
    const h = img.height || 0;
    if (!w || !h) return;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, w, h).data;
    for (let i = 0; i < pos.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      const x = Math.min(w - 1, Math.max(0, Math.floor(u * w)));
      const y = Math.min(h - 1, Math.max(0, Math.floor((1 - v) * h)));
      const p = (y * w + x) * 4;
      fabric[i] = isFabricTexel(data[p], data[p + 1], data[p + 2]) ? 1 : 0;
    }
    classified = true;
  }

  let target = 0;
  let load = 0;
  const anchors = [];

  function apply(amount) {
    classify();
    if (!classified) return;
    mesh.updateMatrixWorld(true);
    const inv = mesh.matrixWorld.clone().invert();
    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3;
      if (!fabric[i] || amount < 0.001 || anchors.length === 0) {
        pos.array[ix] = rest[ix];
        pos.array[ix + 1] = rest[ix + 1];
        pos.array[ix + 2] = rest[ix + 2];
        continue;
      }
      tmpV.set(rest[ix], rest[ix + 1], rest[ix + 2]);
      tmpW.copy(tmpV).applyMatrix4(mesh.matrixWorld);
      let sag = 0;
      for (const a of anchors) {
        const dx = tmpW.x - a.x;
        const dz = tmpW.z - a.z;
        const d2 = dx * dx + dz * dz;
        sag = Math.max(sag, a.w * Math.exp(-d2 / (a.r * a.r)));
      }
      tmpW.y -= sag * amount;
      tmpV.copy(tmpW).applyMatrix4(inv);
      pos.array[ix] = tmpV.x;
      pos.array[ix + 1] = tmpV.y;
      pos.array[ix + 2] = tmpV.z;
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  }

  return {
    setAnchors(points) {
      anchors.length = 0;
      for (const p of points) anchors.push(p);
    },
    setLoad(on) {
      target = on ? 1 : 0;
    },
    update(dt) {
      const next = THREE.MathUtils.lerp(load, target, Math.min(1, dt * 5.5));
      if (Math.abs(next - load) > 0.002 || (target === 0 && load > 0)) {
        load = next < 0.01 && target === 0 ? 0 : next;
        apply(load);
      } else if (!classified) {
        classify();
      }
    },
    loaded: () => load,
  };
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
  return {
    show(x, y, z, radius = 0.16, opacity = 0.22) {
      mesh.visible = true;
      mesh.position.set(x, y + 0.006, z);
      mesh.scale.setScalar(radius / 0.16);
      mat.opacity = opacity;
    },
    hide() {
      mesh.visible = false;
      mat.opacity = 0;
    },
  };
}
