import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = new Map();

export function loadModel(name) {
  if (!cache.has(name)) cache.set(name, loader.loadAsync(`./models/${name}.glb`));
  return cache.get(name);
}

export function loadTexture(file, srgb = true) {
  return new THREE.TextureLoader().loadAsync(`./models/${file}`).then((t) => {
    t.flipY = false;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  });
}

// 统一材质：去掉金属感，柔化法线，贴近水彩手绘质感
export function styleObject(root, { cast = true, receive = true } = {}) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = cast;
    o.receiveShadow = receive;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    for (const m of mats) {
      m.metalness = 0;
      m.metalnessMap = null;
      m.roughness = 0.92;
      if (m.normalScale) m.normalScale.set(0.45, 0.45);
      if (m.map) m.map.anisotropy = 4;
    }
  });
  return root;
}

// 在物体局部空间（已含缩放）采样网格顶点
export function localPoints(obj) {
  obj.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(obj.matrixWorld).invert();
  const pts = [];
  const v = new THREE.Vector3();
  obj.traverse((o) => {
    if (!o.isMesh) return;
    const m = new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld);
    const p = o.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m);
      pts.push(v.x, v.y, v.z);
    }
  });
  return new Float32Array(pts);
}
