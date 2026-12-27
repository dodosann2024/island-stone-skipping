import * as THREE from 'three';

// 角色哑光材质。roughnessMap 通道：R 高光强度，G 粗糙度，B 绒光强度
function applyRegions(shader) {
  shader.fragmentShader = shader.fragmentShader.replace('#include <lights_physical_fragment>',
    THREE.ShaderChunk.lights_physical_fragment
      .replace('float specularIntensityFactor = specularIntensity;',
        'float specularIntensityFactor = specularIntensity * texelRoughness.r;')
      .replace('material.sheenColor = sheenColor;',
        'material.sheenColor = sheenColor * texelRoughness.b * mix(vec3(1.0), diffuseColor.rgb * 1.6, 0.55);'));
}

export function matteMaterial(src, { sheen = 0xf2b49a, sheenRoughness = 0.88, normal = 0.45 } = {}) {
  const m = new THREE.MeshPhysicalMaterial({
    name: src.name,
    map: src.map,
    color: src.color,
    normalMap: src.normalMap,
    roughnessMap: src.roughnessMap,
    roughness: 1,
    metalness: 0,
    specularIntensity: 1,
    clearcoat: 0,
    sheen: 1,
    sheenRoughness,
    sheenColor: new THREE.Color(sheen),
    envMapIntensity: 0.28,
    side: src.side,
    transparent: src.transparent,
    opacity: src.opacity,
    alphaTest: src.alphaTest,
  });
  m.normalScale.set(normal, normal);
  if (m.map) m.map.anisotropy = 4;
  m.onBeforeCompile = applyRegions;
  m.customProgramCacheKey = () => 'boy-matte-v7';
  return m;
}

export function cloneMatte(src) {
  const m = src.clone();
  m.onBeforeCompile = applyRegions;
  m.customProgramCacheKey = () => 'boy-matte-v7';
  return m;
}

export function leatherMaterial(src) {
  const m = new THREE.MeshPhysicalMaterial({
    name: src.name, map: src.map, color: src.color, normalMap: src.normalMap,
    roughness: 0.76, metalness: 0, specularIntensity: 0.3, clearcoat: 0,
    sheen: 0.1, sheenRoughness: 0.85, sheenColor: new THREE.Color(0xc89a70),
    envMapIntensity: 0.28, side: src.side,
  });
  m.normalScale.set(0.45, 0.45);
  return m;
}
