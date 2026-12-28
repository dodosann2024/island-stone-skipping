import * as THREE from 'three';
import { SCALE } from '../config/scale.js';
import { Heightfield } from '../world/heightfield.js';
import { blendPose, RIG_REST, solveLimb, rigQuat, rigEuler } from '../character/rig.js';
import { idlePose, gaitPose } from '../character/gait.js';
import { sitPose, seatedLife, climbPose, crossLegPose, supinePose, loungePose, handsOnThighs, loungeArms } from './poses.js';
import { Pose, GAITS, MOCAP, sampleClip } from '../character/clips.js';

const ease = (t) => { t = THREE.MathUtils.clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const SUPPORT = (b) => b === 'Pelvis' || b.startsWith('Thigh');
const _t = new THREE.Vector3();
const TORSO = (b) => b === 'Pelvis' || b === 'Spine' || b === 'Chest';

// 家具局部坐标系
function frameOf(obj) {
  obj.updateMatrixWorld(true);
  const pos = obj.getWorldPosition(new THREE.Vector3());
  const q = obj.getWorldQuaternion(new THREE.Quaternion());
  const yaw = new THREE.Euler().setFromQuaternion(q, 'YXZ').y;
  const m = new THREE.Matrix4().compose(pos, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw), new THREE.Vector3(1, 1, 1));
  return { pos, yaw, m, inv: m.clone().invert(), toWorld: (v) => v.clone().applyMatrix4(m) };
}

export class FurnitureSystem {
  constructor({ boy, island, cabin, hud }) {
    this.boy = boy; this.island = island; this.cabin = cabin; this.hud = hud;
    this.active = null;
    this.items = [];
    this.build();
  }

  build() {
    const { island, cabin } = this;
    const add = (id, label, kind, obj, space, extra = {}) => {
      const f = frameOf(obj);
      const field = new Heightfield(obj, { cell: 0.01, floor: -1, matrix: f.inv });
      const item = { id, label, kind, obj, space, f, field, ...extra };
      this.items.push(item);
      return item;
    };
    add('bench', '坐上长椅', 'seat', island.bench.holder, 'island', { probe: 0.04, backrest: true });
    add('log', '坐在原木上烤火', 'seat', island.log.holder, 'island', { probe: 0 });
    add('lounger', '躺上沙滩椅', 'lounge', island.lounger.holder, 'island');
    add('chair', '坐到书桌前', 'seat', cabin.chair, 'cabin', { probe: 0.04, side: cabin.chairSide ?? -0.5, backrest: true });
    add('bed', '上床睡觉', 'bed', cabin.bed, 'cabin');
    for (const s of island.expansion?.seats || []) add(s.id, s.label, 'seat', s.obj, 'island', { probe: s.probe, approachZ: s.approachZ });
    for (const it of this.items) this.solve(it);
    this.reset();
  }

  // 在家具坐标系中摆放角色
  stage(it, s) {
    const b = this.boy;
    b.root.position.copy(it.f.pos);
    b.root.rotation.set(0, it.f.yaw, 0);
    b.pivot.position.copy(s.pos);
    b.pivot.rotation.set(s.tilt || 0, s.yaw || 0, 0, 'YXZ');
    b.handShape = s.pose && s.pose.ThighL && Math.abs(s.pose.ThighL[0]) > 0.6 ? 'rest' : 'relax';
    b.setPose(s.pose);
    b.handShape = null;
    b.root.updateMatrixWorld(true);
  }

  localPoints(it, filter) {
    return this.boy.rig.points(filter, this.boy.hatWorn).map((v) => { v.applyMatrix4(it.f.inv); return v; });
  }

  minY(pts) { let m = Infinity; for (const p of pts) m = Math.min(m, p.y); return m; }

  solve(it) {
    const b = this.boy;
    if (it.kind === 'seat') {
      // 座面高度（忽略木条缝隙）
      const seatAt = (z) => { let h = -1; for (let x = -0.15; x <= 0.15; x += 0.03) h = Math.max(h, it.field.at(x, z)); return h; };
      const seatY = seatAt(it.probe);
      let front = it.probe, back = it.probe;
      for (let z = it.probe; z < 1; z += 0.01) {
        const h = seatAt(z);
        if (Math.abs(h - seatY) < 0.05) front = z;
        else if (z - front > 0.08) break;
      }
      for (let z = it.probe; z > -1; z -= 0.01) {
        const h = seatAt(z);
        if (h > seatY + 0.08) break;
        if (Math.abs(h - seatY) < 0.05) back = z;
        else if (back - z > 0.08) break;
      }
      const s = { pos: new THREE.Vector3(0, seatY, 0), pose: sitPose(it.backrest ? -0.12 : 0.02), yaw: 0 };
      const seatOn = () => {
        this.stage(it, s);
        const knee = b.rig.bonePos('ShinL').applyMatrix4(it.f.inv);
        // 膝盖落在座面前沿，小腿自然垂下
        s.pos.z += front + (it.backrest ? 0.0 : 0.025) - knee.z;
        this.stage(it, s);
        const sup = this.localPoints(it, SUPPORT).filter((p) => p.z < front - 0.01 && p.z > back);
        s.pos.y += seatY - 0.004 - this.minY(sup.length ? sup : this.localPoints(it, SUPPORT));
        this.stage(it, s);
        // 小腿若碰到座面前沿，再向前挪
        for (let i = 0; i < 10; i++) {
          const hit = this.localPoints(it, (n) => n.startsWith('Shin') || n.startsWith('Foot')).some((p) => p.z < front + 0.005 && p.y > seatY - 0.08 && p.y < seatY + 0.01);
          if (!hit) break;
          s.pos.z += 0.01;
          this.stage(it, s);
        }
      };
      seatOn();
      if (it.backrest) {
        // 量出椅背前表面，让后背轻轻靠上
        const rest = this.backrestProfile(it, seatY);
        const gap = () => {
          let g = Infinity;
          for (const p of this.localPoints(it, (n) => n === 'Spine' || n === 'Chest' || n === 'Pelvis')) {
            const z = rest(p.y);
            if (z != null) g = Math.min(g, p.z - z);
          }
          return g;
        };
        let lean = -0.12;
        for (let i = 0; i < 8; i++) {
          const g = gap();
          if (!isFinite(g) || Math.abs(g - 0.005) < 0.006) break;
          const next = THREE.MathUtils.clamp(lean - g * 2.2, -0.3, 0.05);
          if (Math.abs(next - lean) < 1e-4) break;
          lean = next;
          s.pose = sitPose(lean);
          seatOn();
        }
        let gFinal = gap();
        if (isFinite(gFinal) && gFinal < 0.008) {
          s.pos.z += (0.014 - gFinal);
          this.stage(it, s);
          const sup = this.localPoints(it, SUPPORT).filter((p) => p.z < front - 0.01 && p.z > back);
          if (sup.length) {
            s.pos.y += seatY - 0.004 - this.minY(sup);
            this.stage(it, s);
          }
          gFinal = gap();
        }
        it.backGap = gFinal;
      }
      this.plantFeet(it, s);
      this.restHands(it, s);
      it.seat = s;
      it.back = back;
      it.seatY = seatY;
      it.front = front;
      it.approach = it.f.toWorld(it.approachZ != null ? new THREE.Vector3(0, 0, it.approachZ) : it.side ? new THREE.Vector3(it.side, 0, 0.05) : new THREE.Vector3(0, 0, front + 0.32));
      it.approach.y = (it.space === 'cabin' ? this.cabin : this.island).getTerrainHeight(it.approach.x, it.approach.z);
    } else if (it.kind === 'lounge') {
      this.solveLounge(it);
    } else if (it.kind === 'bed') {
      this.solveBed(it);
    }
  }

  // 座面较低时把小腿向前伸出，让脚掌落在地面上而不是穿进地里
  plantFeet(it, s) {
    const b = this.boy, world = it.space === 'cabin' ? this.cabin : this.island;
    this.stage(it, s);
    const f = b.rig.bonePos('FootL');
    const ground = world.getTerrainHeight(f.x, f.z);
    const ah = RIG_REST.FootL.y;
    if (f.y - ah >= ground - 0.01) return;
    const inv = b.pivot.matrixWorld.clone().invert();
    for (const [side, sg] of [['L', 1], ['R', -1]]) {
      const hip = b.rig.bonePos('Thigh' + side).applyMatrix4(inv);
      const knee = b.rig.bonePos('Shin' + side).applyMatrix4(inv);
      const gy = ground - it.f.pos.y - s.pos.y + ah;
      const shin = RIG_REST.ShinL.distanceTo(RIG_REST.FootL);
      const dy = THREE.MathUtils.clamp(knee.y - gy, 0.05, shin * 0.98);
      // 小腿尽量竖直下落，脚掌平踩地面
      const fwd = Math.sqrt(Math.max(0, shin * shin - dy * dy));
      const tgt = new THREE.Vector3(knee.x + sg * 0.02, gy, knee.z + Math.min(fwd, 0.12) * 0.8);
      const pq = rigQuat(s.pose.Pelvis || [0, 0, 0]);
      const ik = solveLimb(RIG_REST['Thigh' + side], RIG_REST['Shin' + side], RIG_REST['Foot' + side], hip, tgt, new THREE.Vector3(sg * 0.15, 0.7, 1), new THREE.Vector3(0, 0, 1));
      s.pose['Thigh' + side] = rigEuler(pq.clone().invert().multiply(ik.q1));
      s.pose['Shin' + side] = rigEuler(ik.q1.clone().invert().multiply(ik.q2));
      s.pose['Foot' + side] = rigEuler(ik.q2.clone().invert().multiply(rigQuat([0, sg * 0.1, 0])));
    }
    s.planted = true;
    this.stage(it, s);
  }

  // 椅背前表面：按高度返回最靠前的 z
  backrestProfile(it, seatY) {
    const rows = new Map();
    const v = new THREE.Vector3();
    it.obj.updateMatrixWorld(true);
    it.obj.traverse((o) => {
      if (!o.isMesh) return;
      const m = new THREE.Matrix4().multiplyMatrices(it.f.inv, o.matrixWorld);
      const p = o.geometry.attributes.position, idx = o.geometry.index;
      const n = idx ? idx.count : p.count;
      const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
      const get = (i, out) => out.fromBufferAttribute(p, idx ? idx.getX(i) : i).applyMatrix4(m);
      for (let i = 0; i < n; i += 3) {
        get(i, A); get(i + 1, B); get(i + 2, C);
        if (Math.max(A.y, B.y, C.y) < seatY + 0.04) continue;
        if (Math.min(A.x, B.x, C.x) > 0.14 || Math.max(A.x, B.x, C.x) < -0.14) continue;
        const steps = Math.min(12, Math.max(1, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / 0.02)));
        for (let u = 0; u <= steps; u++) for (let w = 0; w <= steps - u; w++) {
          v.copy(A).addScaledVector(_t.copy(B).sub(A), u / steps).addScaledVector(_t.copy(C).sub(A), w / steps);
          if (Math.abs(v.x) > 0.14 || v.y < seatY + 0.04) continue;
          const k = Math.round(v.y / 0.02);
          rows.set(k, Math.max(rows.get(k) ?? -Infinity, v.z));
        }
      }
    });
    return (y) => {
      const k = Math.round(y / 0.02);
      let z = -Infinity;
      for (let d = -1; d <= 1; d++) if (rows.has(k + d)) z = Math.max(z, rows.get(k + d));
      return isFinite(z) ? z : null;
    };
  }

  // 把手臂摆到大腿上方，手掌自然搭在腿上
  restHands(it, s) {
    const p = Pose.from(s.pose);
    handsOnThighs(p);
    s.pose = p.toDict();
    this.stage(it, s);
  }

  solveLounge(it) {
    const b = this.boy;
    const prof = (z) => {
      let h = -1;
      for (const x of [-0.1, -0.05, 0, 0.05, 0.1]) h = Math.max(h, it.field.at(x, z));
      return h;
    };
    // 臀部放在椅面由斜转平的位置
    const k = SCALE.lounger.length / 1.92;
    const hipZ = 0.02 * k;
    const hipY = prof(hipZ);
    const back = hipZ - 0.4 * k;
    const slope = Math.atan2(prof(back) - hipY, hipZ - back);
    const tilt = -(Math.PI / 2 - slope);
    const fz = hipZ + 0.32 * k;
    const legSlope = Math.atan2(hipY - prof(fz), fz - hipZ);
    const s = { pos: new THREE.Vector3(0, hipY, hipZ), tilt, pose: loungePose(slope - legSlope), yaw: 0 };
    this.stage(it, s);
    const pel = b.rig.bonePos('Pelvis').applyMatrix4(it.f.inv);
    s.pos.y += hipY + 0.08 - pel.y;
    s.pos.z += hipZ - pel.z;
    this.stage(it, s);
    const gapOf = (filter) => {
      let g = Infinity;
      for (const p of this.localPoints(it, filter)) { const h = prof(p.z); if (h > 0) g = Math.min(g, p.y - h); }
      return g;
    };
    s.pos.y -= gapOf((n) => TORSO(n)) + 0.005;
    this.stage(it, s);
    // 头部轻靠椅背
    for (let i = 0; i < 15; i++) {
      const g = gapOf((n) => n === 'Head');
      if (Math.abs(g) < 0.006) break;
      s.pose.Neck[0] = THREE.MathUtils.clamp(s.pose.Neck[0] - g * 3, -0.1, 0.3);
      this.stage(it, s);
    }
    // 双腿贴合椅面
    for (let i = 0; i < 15; i++) {
      const g = gapOf((n) => n.startsWith('Shin') || n.startsWith('Foot'));
      if (Math.abs(g) < 0.006) break;
      const v = THREE.MathUtils.clamp(s.pose.ThighL[0] + g * 2.5, -1.2, 0.1);
      s.pose.ThighL[0] = v; s.pose.ThighR[0] = v;
      this.stage(it, s);
    }
    const lp = Pose.from(s.pose);
    loungeArms(lp);
    s.pose = lp.toDict();
    this.stage(it, s);
    it.seat = s;
    it.approach = it.f.toWorld(new THREE.Vector3(SCALE.lounger.width / 2 + 0.3, 0, 0.2));
    it.approach.y = this.island.getTerrainHeight(it.approach.x, it.approach.z);
  }

  solveBed(it) {
    const b = this.boy, B = SCALE.bed, top = B.mattressTop;
    b.setBarefoot(true);
    b.setHatWorn(false);
    const edgeX = B.width / 2 - 0.04;
    const bs = this.cabin.bedSide || 1;
    // 床沿坐：面向床外侧
    const edge = { pos: new THREE.Vector3(bs * (edgeX - 0.1), top, 0.15), yaw: bs * Math.PI / 2, pose: sitPose(0.02) };
    this.stage(it, edge);
    const knee = b.rig.bonePos('ShinL').applyMatrix4(it.f.inv);
    edge.pos.x += bs * (edgeX + 0.05) - knee.x;
    this.stage(it, edge);
    edge.pos.y += top - this.minY(this.localPoints(it, SUPPORT).filter((p) => p.x * bs < edgeX - 0.01));
    this.stage(it, edge);
    this.restHands(it, edge);
    // 盘坐
    const cross = { pos: new THREE.Vector3(0, top, -0.05), yaw: 0, pose: crossLegPose() };
    this.stage(it, cross);
    cross.pos.y += top - this.minY(this.localPoints(it, (n) => SUPPORT(n) || n.startsWith('Shin') || n.startsWith('Foot')));

    // 仰卧
    const pillow = this.cabin.pillow;
    const pz = pillow.position.z;
    const lie = { pos: new THREE.Vector3(0, top, 0), tilt: -Math.PI / 2, yaw: 0, pose: supinePose() };
    this.stage(it, lie);
    const head = b.rig.bonePos('Head').applyMatrix4(it.f.inv);
    lie.pos.z += pz + 0.1 - head.z;
    this.stage(it, lie);
    lie.pos.y += top - this.minY(this.localPoints(it, TORSO)) - 0.01;
    this.stage(it, lie);
    // 后脑贴枕：上身微微抬起，枕头适度下陷
    lie.pose.Neck = [0.3, 0, 0];
    lie.pose.Head = [0.1, 0, 0];
    lie.tilt = -Math.PI / 2 + 0.03;
    this.stage(it, lie);
    lie.pos.y += top - 0.02 - this.minY(this.localPoints(it, TORSO));
    this.stage(it, lie);
    const headPts = this.localPoints(it, (n) => n === 'Head');
    const low = this.minY(headPts);
    let hz = 0, cnt = 0;
    for (const p of headPts) if (p.y < low + 0.02) { hz += p.z; cnt++; }
    hz /= cnt;
    const base = top - 0.02, wantTop = low + 0.018;
    it.pillowRest = { y: pillow.position.y, z: pz, s: 1 };
    it.pillowPressed = { y: (base + wantTop) / 2, z: hz, s: (wantTop - base) / 0.13 };
    // 腿部贴床
    for (let i = 0; i < 15; i++) {
      const g = this.minY(this.localPoints(it, (n) => n.startsWith('Shin') || n.startsWith('Foot'))) - (top - 0.005);
      if (Math.abs(g) < 0.005) break;
      lie.pose.ThighL[0] += g * 2.5; lie.pose.ThighR[0] += g * 2.5;
      this.stage(it, lie);
    }
    it.edge = edge; it.cross = cross; it.seat = lie;

    // 被子高度场
    const pts = this.localPoints(it, (n) => n !== 'Head' && n !== 'Neck' && n !== 'Root');
    const chest = b.rig.bonePos('Chest').applyMatrix4(it.f.inv);
    const z0 = chest.z + 0.02;
    const z1 = B.length / 2 - 0.08;
    const C = 0.02, X0 = -0.5, NX = 51, NZ = Math.ceil((z1 - z0) / C) + 1;
    const raw = new Float32Array(NX * NZ);
    for (const p of pts) {
      const i = Math.round((p.x - X0) / C), j = Math.round((p.z - z0) / C);
      if (i < 0 || j < 0 || i >= NX || j >= NZ) continue;
      raw[j * NX + i] = Math.max(raw[j * NX + i], p.y + 0.03);
    }
    // 膨胀后平滑，保证覆盖
    const dil = new Float32Array(NX * NZ);
    const floor = top + 0.04;
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      let m = floor;
      for (let dj = -9; dj <= 9; dj++) for (let di = -9; di <= 9; di++) {
        const a = i + di, c = j + dj;
        if (a < 0 || c < 0 || a >= NX || c >= NZ) continue;
        const v = raw[c * NX + a];
        if (v) m = Math.max(m, v + 0.02 - Math.max(0, Math.hypot(di, dj) - 2) * 0.012);
      }
      dil[j * NX + i] = m;
    }
    let sm = dil;
    for (let pass = 0; pass < 8; pass++) {
      const n = new Float32Array(NX * NZ);
      for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
        let s = 0, w = 0;
        for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
          const a = i + di, c = j + dj;
          if (a < 0 || c < 0 || a >= NX || c >= NZ) continue;
          s += sm[c * NX + a]; w++;
        }
        n[j * NX + i] = pass < 7 ? Math.max(s / w, raw[j * NX + i] + 0.01) : Math.max(s / w, raw[j * NX + i]);
      }
      sm = n;
    }
    it.quilt = {
      z0, z1,
      at: (x, z) => {
        const fx = THREE.MathUtils.clamp((x - X0) / C, 0, NX - 1.001), fz = THREE.MathUtils.clamp((z - z0) / C, 0, NZ - 1.001);
        const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * NX + i;
        const h = (sm[k] * (1 - u) + sm[k + 1] * u) * (1 - v) + (sm[k + NX] * (1 - u) + sm[k + NX + 1] * u) * v;
        return Math.max(h, raw[Math.round(fz) * NX + Math.round(fx)]);
      },
    };
    it.approach = it.f.toWorld(new THREE.Vector3(bs * (B.width / 2 + 0.3), 0, 0.15));
    b.setHatWorn(true);
    b.setBarefoot(false);
  }

  reset() {
    this.active = null;
    this.undress(false);
    this.boy.setEyesClosed(false);
    const bed = this.items.find((i) => i.kind === 'bed');
    if (bed?.pillowRest) this.sleep(bed, false);
    this.cabin.foldQuilt();
    this.boy.locked = false;
  }

  undress(on) {
    const b = this.boy, c = this.cabin;
    b.setBarefoot(on);
    b.setHatWorn(!on);
    b.sandals.visible = on;
    b.hatProp.visible = on;
    if (on) {
      b.sandals.position.copy(c.sandalAnchor);
      b.sandals.rotation.set(0, (c.yaw || 0) + (c.bedSide || 1) * Math.PI / 2 + 0.2, 0);
      b.hatProp.position.copy(c.hatAnchor);
      b.hatProp.rotation.set(0, (c.yaw || 0) + 0.4, 0);
    }
  }

  nearest(space) {
    let best = null, bd = 1.1;
    for (const it of this.items) {
      if (it.space !== space) continue;
      if (Math.abs(it.approach.y - this.boy.position.y) > 0.6) continue;
      const d = Math.hypot(it.approach.x - this.boy.position.x, it.approach.z - this.boy.position.z);
      if (d < bd) { bd = d; best = it; }
    }
    return best;
  }

  standStage(it) {
    const l = it.approach.clone().applyMatrix4(it.f.inv);
    const yaw = it.side ? (it.side < 0 ? Math.PI / 2 : -Math.PI / 2) : it.kind === 'seat' ? 0 : it.kind === 'bed' ? (this.cabin.bedSide || 1) * Math.PI / 2 : -Math.PI / 2;
    return { pos: l, yaw, tilt: 0, pose: idlePose(0) };
  }

  sequence(it) {
    const st = this.standStage(it);
    const mid = (a, c, pose) => ({ pos: a.pos.clone().lerp(c.pos, 0.55).add(new THREE.Vector3(0, 0.06, 0)), yaw: c.yaw, tilt: (c.tilt || 0) * 0.3, pose });
    if (it.kind === 'bed') {
      return [
        { s: st, t: 0 },
        { s: st, t: 0.8, on: () => this.undress(true), off: () => this.undress(false) },
        { s: mid(st, it.edge, climbPose()), t: 0.6 },
        { s: it.edge, t: 0.6 },
        { s: it.cross, t: 0.9 },
        { s: it.seat, t: 1.0 },
        { s: it.seat, t: 0.6, on: () => this.sleep(it, true), off: () => this.sleep(it, false) },
      ];
    }
    if (it.kind === 'lounge') {
      const clearPos = st.pos.clone().lerp(it.seat.pos, 0.55);
      clearPos.y = Math.max(st.pos.y, it.seat.pos.y) + 0.16;
      const sitEdge = { pos: new THREE.Vector3(it.seat.pos.x, it.seat.pos.y + 0.06, it.seat.pos.z + 0.05), yaw: it.seat.yaw, tilt: (it.seat.tilt || 0) * 0.35, pose: sitPose(-0.08) };
      return [
        { s: st, t: 0 },
        { s: { pos: clearPos, yaw: it.seat.yaw, tilt: 0, pose: climbPose() }, t: 0.5 },
        { s: sitEdge, t: 0.45 },
        { s: it.seat, t: 0.6 },
      ];
    }
    return [{ s: st, t: 0 }, { s: mid(st, it.seat, climbPose()), t: 0.55 }, { s: it.seat, t: 0.65 }];
  }

  sleep(it, on) {
    this.boy.setEyesClosed(on);
    const pp = on ? it.pillowPressed : it.pillowRest;
    this.cabin.pillow.position.y = pp.y;
    this.cabin.pillow.position.z = pp.z;
    this.cabin.pillow.scale.y = pp.s;
    if (on) this.cabin.drapeQuilt(it.quilt.at, it.quilt.z0, it.quilt.z1);
    else this.cabin.foldQuilt();
  }

  enter(it, instant = false) {
    this.boy.locked = true;
    this.boy.speed = 0;
    const seq = this.sequence(it);
    this.active = { it, seq, i: 0, t: 0, dir: 1 };
    if (!instant) {
      // 从当前位置自然走到家具前
      const from = { pos: this.boy.position.clone().applyMatrix4(it.f.inv), yaw: this.boy.yaw - it.f.yaw, tilt: 0, pose: this.boy.pose };
      const dist0 = Math.hypot(seq[0].s.pos.x - from.pos.x, seq[0].s.pos.z - from.pos.z);
      this.active.walk = { from, t: 0, d: Math.max(0.28, dist0 / 1.45), prevPos: from.pos.clone(), traveled: 0, phase: this.boy.phase || 0 };
    }
    if (instant) {
      for (const k of seq) k.on?.();
      this.active.i = seq.length - 1;
      this.stage(it, seq[seq.length - 1].s);
    }
  }

  exit() { if (this.active && this.active.dir === 1 && this.active.i === this.active.seq.length - 1) this.active.dir = -1; }

  toggle(space) {
    if (this.active) return this.exit();
    const it = this.nearest(space);
    if (it) this.enter(it);
  }

  update(dt) {
    const a = this.active;
    if (!a) return;
    const { seq, it } = a;
    if (a.walk) {
      a.walk.t += dt / a.walk.d;
      const w = a.walk, to = seq[0].s, u = Math.min(1, w.t);
      const dist = Math.hypot(to.pos.x - w.from.pos.x, to.pos.z - w.from.pos.z);
      if (dist > 0.15) {
        // 面朝前进方向走过去，到位后再转身
        const heading = Math.atan2(to.pos.x - w.from.pos.x, to.pos.z - w.from.pos.z);
        const turn = (f, t, k) => { const d = Math.atan2(Math.sin(t - f), Math.cos(t - f)); return f + d * k; };
        const yaw = u < 0.7 ? turn(w.from.yaw, heading, ease(u / 0.25)) : turn(heading, to.yaw, ease((u - 0.7) / 0.3));
        const eu = ease(u / 0.85);
        const pos = w.from.pos.clone().lerp(to.pos, eu);
        const stepDist = Math.hypot(pos.x - w.prevPos.x, pos.z - w.prevPos.z);
        w.prevPos.copy(pos);
        w.traveled += stepDist;
        const stride = (GAITS.Walk?.stride || 1.36) * 0.92;
        w.phase = (w.phase + stepDist / stride) % 1;
        const amt = Math.sin(Math.min(1, u / 0.85) * Math.PI);
        const world = it.space === 'cabin' ? this.cabin : this.island;
        const wp = it.f.toWorld(pos);
        pos.y = world.getTerrainHeight(wp.x, wp.z) - it.f.pos.y;
        const walkDict = MOCAP.Walk ? sampleClip(MOCAP.Walk, w.phase).toDict() : gaitPose(w.phase, 1.0, 1);
        const pose = blendPose(idlePose(0), walkDict, THREE.MathUtils.clamp(amt * 1.15, 0, 1));
        this.stage(it, { pos, yaw, tilt: 0, pose });
      } else this.lerpStage(it, w.from, to, ease(u));
      if (a.walk.t >= 1) a.walk = null;
      return;
    }
    if (a.dir === 1 && a.i < seq.length - 1) {
      const from = seq[a.i].s, to = seq[a.i + 1];
      a.t += dt / to.t;
      this.lerpStage(it, from, to.s, ease(a.t));
      if (a.t >= 1) { to.on?.(); a.i++; a.t = 0; }
    } else if (a.dir === -1) {
      const from = seq[a.i], to = seq[a.i - 1].s;
      if (a.t === 0) from.off?.();
      a.t += dt / from.t;
      this.lerpStage(it, from.s, to, ease(a.t));
      if (a.t >= 1) {
        a.i--; a.t = 0;
        if (a.i === 0) {
          const st = seq[0].s;
          this.reset();
          this.boy.place(it.approach.x, it.approach.y, it.approach.z, it.f.yaw + st.yaw);
        }
      }
    } else {
      // 休息时的轻微呼吸
      const s = seq[a.i].s;
      a.rest = (a.rest || 0) + dt;
      const br = Math.sin(a.rest * 1.25) * 0.018;
      const drift = Math.sin(a.rest * 0.42) * 0.04;
      const ch = s.pose.Chest || [0, 0, 0];
      const hd = s.pose.Head || [0, 0, 0];
      const sp = s.pose.Spine || [0, 0, 0];
      const pose = it.kind === 'seat'
        ? seatedLife(s.pose, a.rest, s.planted)
        : {
            ...s.pose,
            Spine: [sp[0] + br * 0.45, sp[1] || 0, sp[2] || 0, sp[3] || 0],
            Chest: [ch[0] + br, ch[1] || 0, ch[2] || 0, ch[3] || 0],
            Head: [hd[0] - br * 0.35, (hd[1] || 0) + (it.kind === 'bed' ? drift * 0.3 : drift), hd[2] || 0, hd[3] || 0],
          };
      this.stage(it, { ...s, pose });
    }
  }

  lerpStage(it, a, c, t) {
    let dy = (c.yaw || 0) - (a.yaw || 0);
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    this.stage(it, {
      pos: a.pos.clone().lerp(c.pos, t),
      yaw: (a.yaw || 0) + dy * t,
      tilt: (a.tilt || 0) + ((c.tilt || 0) - (a.tilt || 0)) * t,
      pose: blendPose(a.pose, c.pose, t),
    });
  }

  focus() {
    return this.boy.rig.bonePos('Chest');
  }

  get(id) { return this.items.find((i) => i.id === id); }
}
