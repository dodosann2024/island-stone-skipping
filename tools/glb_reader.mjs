
import fs from 'fs';
import * as THREE from 'three';
export { THREE };
export function loadGLB(path) {
  if (path.endsWith('.gltf')) {
    const j = JSON.parse(fs.readFileSync(path,'utf8'));
    const b = fs.readFileSync(path.replace(/[^/]+$/,'')+j.buffers[0].uri);
    let js = Buffer.from(JSON.stringify(j)); js = Buffer.concat([js, Buffer.alloc((4-js.length%4)%4, 32)]);
    const bb = Buffer.concat([b, Buffer.alloc((4-b.length%4)%4)]);
    const h = Buffer.alloc(20); h.writeUInt32LE(0x46546C67,0); h.writeUInt32LE(2,4); h.writeUInt32LE(28+js.length+bb.length,8); h.writeUInt32LE(js.length,12); h.writeUInt32LE(0x4E4F534A,16);
    const h2 = Buffer.alloc(8); h2.writeUInt32LE(bb.length,0); h2.writeUInt32LE(0x004E4942,4);
    return parse(Buffer.concat([h,js,h2,bb]));
  }
  return parse(fs.readFileSync(path));
}
function parse(buf) {
  const jl = buf.readUInt32LE(12);
  const json = JSON.parse(buf.subarray(20, 20+jl).toString());
  const binStart = 20+jl+8;
  const bin = buf.subarray(binStart);
  const NC = {SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
  const acc = (i) => {
    const a = json.accessors[i], bv = json.bufferViews[a.bufferView];
    const n = NC[a.type];
    const T = {5126:Float32Array,5123:Uint16Array,5121:Uint8Array,5122:Int16Array,5120:Int8Array,5125:Uint32Array}[a.componentType];
    const off = (bv.byteOffset||0)+(a.byteOffset||0);
    const stride = bv.byteStride || n*T.BYTES_PER_ELEMENT;
    const out = new Float32Array(a.count*n);
    const dv = new DataView(bin.buffer, bin.byteOffset, bin.byteLength);
    for (let k=0;k<a.count;k++) for (let c=0;c<n;c++) {
      const o = off+k*stride+c*T.BYTES_PER_ELEMENT;
      let v;
      if (T===Float32Array) v=dv.getFloat32(o,true);
      else if (T===Uint16Array) v=dv.getUint16(o,true)/(a.normalized?65535:1);
      else if (T===Int16Array) v=Math.max(-1,dv.getInt16(o,true)/(a.normalized?32767:1));
      else if (T===Uint8Array) v=dv.getUint8(o)/(a.normalized?255:1);
      else if (T===Int8Array) v=Math.max(-1,dv.getInt8(o)/(a.normalized?127:1));
      else v=dv.getUint32(o,true);
      out[k*n+c]=v;
    }
    return out;
  };
  const nodes = json.nodes.map(n => {
    const o = new THREE.Object3D();
    o.name = n.name || '';
    if (n.matrix) { new THREE.Matrix4().fromArray(n.matrix).decompose(o.position,o.quaternion,o.scale); }
    if (n.translation) o.position.fromArray(n.translation);
    if (n.rotation) o.quaternion.fromArray(n.rotation);
    if (n.scale) o.scale.fromArray(n.scale);
    o.userData.rest = {p:o.position.clone(), q:o.quaternion.clone(), s:o.scale.clone()};
    return o;
  });
  json.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>nodes[i].add(nodes[c])));
  const scene = new THREE.Object3D();
  for (const r of json.scenes[json.scene||0].nodes) scene.add(nodes[r]);
  scene.updateMatrixWorld(true);
  const byName = {};
  for (const o of nodes) byName[o.name.replace(/[:_]/g,'').replace(/^mixamorig\d*/,'')] = o;
  const U = {'DEF-hips':'Hips','DEF-spine.001':'Spine','DEF-spine.002':'Spine1','DEF-spine.003':'Spine2','DEF-neck':'Neck','DEF-head':'Head'};
  for (const [s,S] of [['L','Left'],['R','Right']]) {
    Object.assign(U, {['DEF-shoulder.'+s]:S+'Shoulder',['DEF-upper_arm.'+s]:S+'Arm',['DEF-forearm.'+s]:S+'ForeArm',['DEF-hand.'+s]:S+'Hand',['DEF-thigh.'+s]:S+'UpLeg',['DEF-shin.'+s]:S+'Leg',['DEF-foot.'+s]:S+'Foot',['DEF-toe.'+s]:S+'ToeBase'});
    for (const [f,F] of [['thumb','Thumb'],['f_index','Index'],['f_middle','Middle'],['f_ring','Ring'],['f_pinky','Pinky']]) for (let i=1;i<=3;i++) U['DEF-'+f+'.0'+i+'.'+s]=S+'Hand'+F+i;
  }
  for (const o of nodes) if (U[o.name]) byName[U[o.name]] = o;
  const anims = (json.animations||[]).map(a => {
    const tracks = a.channels.map(ch => {
      const s = a.samplers[ch.sampler];
      const times = acc(s.input), vals = acc(s.output);
      const path = ch.target.path;
      const I = path==='rotation' ? new THREE.QuaternionLinearInterpolant(times, vals, 4) : new THREE.LinearInterpolant(times, vals, 3);
      return { node: nodes[ch.target.node], path, times, vals, I };
    });
    const dur = Math.max(...tracks.map(t=>t.times[t.times.length-1]));
    return { name: a.name, dur, tracks };
  });
  const reset = () => { for (const o of nodes) { const r=o.userData.rest; o.position.copy(r.p); o.quaternion.copy(r.q); o.scale.copy(r.s);} scene.updateMatrixWorld(true); };
  const pose = (anim, t) => { reset(); for (const tr of anim.tracks) { const v = tr.I.evaluate(t); if (tr.path==='rotation') tr.node.quaternion.fromArray(v); else if (tr.path==='translation') tr.node.position.fromArray(v); else if (tr.path==='scale') tr.node.scale.fromArray(v);} scene.updateMatrixWorld(true); };
  return { json, nodes, scene, byName, anims, reset, pose, acc };
}
