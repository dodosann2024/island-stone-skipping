import * as THREE from 'three';
import { BONES, RIG_REST, rigQuat, FINGER_CURL, FINGERS } from './rig.js';
import { Pose, ankleFor, curve } from './clips.js';

const D = Math.PI / 180;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = (x = 0, y = 0, z = 0) => rigQuat([x, y, z]);
const mix = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.min(1, Math.max(0, t));
const smooth = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };

// 八阶段打水漂动作时间轴（参考真人视频 2.27s 基准）
// 蓄力慢、释放快、随动与恢复自然
export const THROW_TIMELINE = {
  duration: 2.27,
  fps: 60,
  stages: {
    prep: [0.00, 0.30],      // 阶段一：准备（侧身宽站距微屈膝）
    lower: [0.30, 0.60],     // 阶段二：降低重心（双膝深屈+前倾侧倾）
    coil: [0.60, 1.05],      // 阶段三：侧身蓄力（右肩后拉低位蓄力，重心偏右脚）
    drive: [1.05, 1.20],     // 阶段四：下肢与腰胯发力（后脚蹬地，骨盆先转，重心前移）
    sweep: [1.20, 1.40],     // 阶段五：低位侧手横扫（肩带臂沿低位水平弧线外侧甩出）
    release: 1.40,           // 阶段六：石片释放事件（手腕快拨+食指弹出，低位脱手）
    follow: [1.40, 1.75],    // 阶段七：自然随动（右臂惯性扫向体前左侧，后脚跟抬起）
    recover: [1.75, 2.27],   // 阶段八：恢复平衡（自然起身看水漂，无缝衔接 Idle）
  },
  release: 1.40,
};

// 角色空间约定：+X 左侧，+Y 上，+Z 朝目标水面
// 8 个阶段核心关键姿态参数（经真人视频 ref1 3/4后视 + X 侧视 + 教学视频握持校正）
// 固定双脚栈桥落点（左脚在前指向水面，右脚在后近垂直水面），确保支撑脚零滑步
const KEYFRAMES = [
  // t=0.00: 阶段一起点 — 刚进入准备（侧身错步站稳）
  {
    t: 0.00,
    knee: 34, hip: -26, chest: -32, lean: 14, side: 5, shift: -0.02, heel: 0.0,
    shR: [0, 0, 0.04],
    ru: [-0.34, -0.90, -0.18], rf: [-0.14, -0.82, 0.50],
    lu: [0.34, -0.86, 0.34], lf: [0.16, -0.62, 0.74],
    palmR: [0.30, 0.55, 0.10], handDirR: [-0.10, -0.55, 0.82],
    headYaw: 0, headPitch: 0.08,
    finger: 0.0, // 0=三指稳握石片, 1=食指弹出释放, 2=放松
  },
  // t=0.30: 阶段一末 / 阶段二起 — 稳定准备姿态，视线盯水
  {
    t: 0.30,
    knee: 48, hip: -34, chest: -44, lean: 24, side: 10, shift: -0.04, heel: 0.0,
    shR: [0.02, -0.05, 0.08],
    ru: [-0.42, -0.84, -0.28], rf: [-0.22, -0.78, 0.48],
    lu: [0.38, -0.76, 0.50], lf: [0.14, -0.44, 0.88],
    palmR: [0.22, 0.78, 0.05], handDirR: [-0.16, -0.45, 0.88],
    headYaw: 0, headPitch: 0.10,
    finger: 0.0,
  },
  // t=0.60: 阶段二末 — 显著屈膝降低重心（髋/膝/踝协同下沉，躯干前倾+右侧倾）
  {
    t: 0.60,
    knee: 80, hip: -42, chest: -56, lean: 38, side: 18, shift: -0.07, heel: 0.02,
    shR: [0.04, -0.10, 0.14],
    ru: [-0.48, -0.78, -0.44], rf: [-0.34, -0.74, 0.22],
    lu: [0.36, -0.68, 0.64], lf: [0.10, -0.34, 0.93],
    palmR: [0.12, 0.90, -0.05], handDirR: [-0.28, -0.38, 0.88],
    headYaw: 0, headPitch: 0.12,
    finger: 0.0,
  },
  // t=1.05: 阶段三末 — 充分侧身低位蓄力（重心压向右后脚，右肘低屈于右髋后方，绝不举过头顶）
  {
    t: 1.05,
    knee: 92, hip: -54, chest: -84, lean: 44, side: 24, shift: -0.11, heel: 0.05,
    shR: [0.06, -0.22, 0.18],
    ru: [-0.54, -0.74, -0.58], rf: [-0.42, -0.72, -0.26],
    lu: [0.32, -0.62, 0.72], lf: [0.04, -0.26, 0.96],
    palmR: [0.05, 0.95, -0.10], handDirR: [-0.42, -0.34, 0.84],
    headYaw: 0, headPitch: 0.14,
    finger: 0.0,
  },
  // t=1.20: 阶段四末 — 下肢与腰胯爆发启动（后脚蹬地，骨盆率先打开，胸腔与右臂滞后形成拉弓）
  {
    t: 1.20,
    knee: 96, hip: 6, chest: -38, lean: 49, side: 31, shift: 0.02, heel: 0.24,
    shR: [0.05, -0.14, 0.26],
    ru: [-0.55, -0.78, -0.42], rf: [-0.44, -0.76, -0.08],
    lu: [0.48, -0.68, 0.42], lf: [0.24, -0.44, 0.82],
    palmR: [0.02, 0.97, -0.05], handDirR: [-0.42, -0.26, 0.87],
    headYaw: 0, headPitch: 0.15,
    finger: 0.0,
  },
  // t=1.32: 阶段五中段 — 低位侧手水平弧线加速横扫（右臂贴体侧外展低平掠过，手高约0.40m，绝不穿躯干）
  {
    t: 1.32,
    knee: 94, hip: 18, chest: -4, lean: 51, side: 34, shift: 0.06, heel: 0.34,
    shR: [0.07, 0.06, 0.28],
    ru: [-0.50, -0.84, 0.22], rf: [-0.26, -0.68, 0.68],
    lu: [0.56, -0.74, -0.04], lf: [0.26, -0.56, 0.74],
    palmR: [0.00, 0.98, 0.05], handDirR: [-0.48, -0.30, 0.82],
    headYaw: 0, headPitch: 0.14,
    finger: 0.0,
  },
  // t=1.40: 阶段六 — 石片释放瞬间（峰值水平手速、手腕快拨、食指弹出，右手低位掠过前腿外侧）
  {
    t: 1.40,
    knee: 90, hip: 24, chest: 18, lean: 48, side: 32, shift: 0.09, heel: 0.42,
    shR: [0.08, 0.18, 0.24],
    ru: [-0.34, -0.84, 0.42], rf: [-0.02, -0.48, 0.88],
    lu: [0.52, -0.78, -0.26], lf: [0.22, -0.60, 0.72],
    palmR: [0.00, 0.99, 0.05], handDirR: [0.14, -0.08, 0.98],
    headYaw: 0, headPitch: 0.12,
    finger: 1.0, // 食指弹出释放！
  },
  // t=1.56: 阶段七中段 — 惯性自然随动（右臂顺势向前内侧挥过体前，不穿胸，重心压在前左脚）
  {
    t: 1.56,
    knee: 66, hip: 32, chest: 42, lean: 32, side: 14, shift: 0.12, heel: 0.56,
    shR: [0.08, 0.24, 0.06],
    ru: [-0.06, -0.62, 0.78], rf: [0.56, -0.24, 0.79],
    lu: [0.48, -0.82, -0.34], lf: [0.18, -0.64, 0.72],
    palmR: [-0.30, 0.90, 0.20], handDirR: [0.68, 0.05, 0.73],
    headYaw: 0, headPitch: 0.08,
    finger: 1.4,
  },
  // t=1.75: 阶段七末 — 随动减速缓冲，躯干开始自然起身，目送石片
  {
    t: 1.75,
    knee: 52, hip: 26, chest: 36, lean: 22, side: 6, shift: 0.10, heel: 0.44,
    shR: [0.04, 0.14, 0.02],
    ru: [0.12, -0.66, 0.74], rf: [0.70, -0.26, 0.66],
    lu: [0.42, -0.86, -0.24], lf: [0.16, -0.72, 0.66],
    palmR: [-0.45, 0.80, 0.25], handDirR: [0.78, -0.10, 0.62],
    headYaw: 0, headPitch: 0.06,
    finger: 1.8,
  },
  // t=2.02: 阶段八中段 — 恢复平衡，后脚跟落平，双臂自然垂落
  {
    t: 2.02,
    knee: 24, hip: 10, chest: 14, lean: 9, side: 2, shift: 0.04, heel: 0.10,
    shR: [0, 0.04, 0],
    ru: [-0.16, -0.94, 0.28], rf: [-0.04, -0.92, 0.38],
    lu: [0.24, -0.95, 0.06], lf: [0.12, -0.92, 0.34],
    palmR: [0.82, -0.50, 0.25], handDirR: [-0.05, -0.92, 0.38],
    headYaw: 0, headPitch: 0.04,
    finger: 2.0,
  },
  // t=2.27: 阶段八末 — 稳定放松站立，目视水面，准备无缝过渡到 Idle
  {
    t: 2.27,
    knee: 12, hip: 0, chest: 0, lean: 3, side: 0, shift: 0.0, heel: 0.0,
    shR: [0, 0, 0],
    ru: [-0.22, -0.97, 0.04], rf: [-0.14, -0.97, 0.18],
    lu: [0.22, -0.97, 0.04], lf: [0.14, -0.97, 0.18],
    palmR: [0.95, -0.25, 0.10], handDirR: [-0.10, -0.98, 0.16],
    headYaw: 0, headPitch: 0.03,
    finger: 2.0,
  },
];

// 固定栈桥双脚站位（宽大前后错步，整个投掷过程双脚贴地零滑动）
const STANCE = { stride: 0.27, wide: 0.15 };

// Catmull-Rom 关键帧样条插值（非匀速、起止平滑、无硬折角）
const SCALAR_KEYS = ['knee', 'hip', 'chest', 'lean', 'side', 'shift', 'heel', 'headYaw', 'headPitch'];
const VEC_KEYS = ['shR', 'ru', 'rf', 'lu', 'lf', 'palmR', 'handDirR'];

const CURVES = {};
{
  const dur = THROW_TIMELINE.duration;
  for (const name of SCALAR_KEYS) {
    CURVES[name] = KEYFRAMES.map((k) => [k.t / dur, k[name]]);
  }
  for (const name of VEC_KEYS) {
    CURVES[name] = [0, 1, 2].map((i) => KEYFRAMES.map((k) => [k.t / dur, k[name][i]]));
  }
}

function evalParamsAt(tSec) {
  const u = clamp01(tSec / THROW_TIMELINE.duration);
  const k = {};
  for (const name of SCALAR_KEYS) k[name] = curve(CURVES[name], u, false);
  for (const name of VEC_KEYS) k[name] = CURVES[name].map((c) => curve(c, u, false));
  k.knee = Math.max(8, Math.min(104, k.knee));
  k.heel = Math.max(0, Math.min(0.65, k.heel));
  // 手指释放精确时间窗：1.37s 开始快速拨指，约 1.44s 完全展开，随后过渡到放松
  if (tSec < 1.37) k.finger = 0;
  else if (tSec < 1.44) k.finger = smooth((tSec - 1.37) / 0.07);
  else if (tSec < 1.75) k.finger = 1 + smooth((tSec - 1.44) / 0.31);
  else k.finger = 2;
  // 蓄腕保持到横扫末段，再在释放前约 80ms 内快速摔腕（手腕从后扣突然甩直）
  {
    const cock = [-0.95, -0.25, 0.15];
    const snap = [0.16, -0.06, 0.98];
    const hold = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
    if (tSec >= 1.02 && tSec < 1.33) {
      const w = smooth((tSec - 1.02) / 0.05);
      k.handDirR = hold(k.handDirR, cock, w);
    } else if (tSec >= 1.33 && tSec < 1.42) {
      const w = smooth((tSec - 1.33) / 0.09);
      k.handDirR = hold(cock, snap, w);
    } else if (tSec >= 1.42 && tSec < 1.56) {
      const w = smooth((tSec - 1.42) / 0.14);
      k.handDirR = hold(snap, k.handDirR, w);
    }
  }
  return k;
}

// 构造单帧全身骨骼姿态（仅修改骨骼四元数与骨盆位移，绝不改变骨骼长度）
function buildPose(k) {
  const p = new Pose();
  const R = RIG_REST;
  const L1 = R.LeftUpLeg.distanceTo(R.LeftLeg);
  const L2 = R.LeftLeg.distanceTo(R.LeftFoot);
  const reach = Math.sqrt(L1 * L1 + L2 * L2 + 2 * L1 * L2 * Math.cos(k.knee * D));
  const body = (lean, yaw, side) => Q(lean * D, 0, side * D).multiply(Q(0, yaw * D, 0));

  // 骨盆朝向
  p.setWorld('Hips', body(k.lean * 0.36, k.hip, k.side * 0.22));

  // 固定双脚落点：左脚在前指向水面，右脚在后近垂直，后脚跟抬起时绕前脚掌（BALL.z）旋转，鞋底绝不滑动
  const feet = {
    Left: { x: R.LeftUpLeg.x + STANCE.wide, z: STANCE.stride, yaw: -0.20, pitch: 0 },
    Right: { x: R.RightUpLeg.x - STANCE.wide, z: -STANCE.stride, yaw: -0.90 + k.heel * 0.50, pitch: k.heel },
  };
  const ank = {};
  for (const S of ['Left', 'Right']) {
    const f = feet[S];
    ank[S] = ankleFor(V(f.x, 0, f.z), f.pitch, f.yaw);
  }
  p.off.set(0, 0, k.shift);

  // 由双膝弯曲角与双脚固定落点协同解算骨盆自然下沉量（严禁根节点直接下移悬空）
  let drop = 0;
  for (const S of ['Left', 'Right']) {
    const h = p.wp(S + 'UpLeg');
    const hz = Math.hypot(ank[S].x - h.x, ank[S].z - h.z);
    const want = ank[S].y + Math.sqrt(Math.max(0.015, reach * reach - hz * hz));
    drop = Math.min(drop, want - h.y);
  }
  p.off.y = drop;

  // 脊柱逐节自然前倾、拧转与右侧倾（保持自然脊柱曲线）
  const chain = [['Spine', 0.30], ['Spine1', 0.66], ['Chest', 1.0]];
  for (const [b, frac] of chain) {
    p.setWorld(
      b,
      body(
        k.lean * mix(0.36, 1.0, frac),
        mix(k.hip, k.chest, frac),
        k.side * mix(0.22, 1.0, frac),
      ),
    );
  }

  // 右锁骨微调：低位横扫时自然下沉前送，避免肩部扭曲
  p.q.RightShoulder.copy(Q(k.shR[0], k.shR[1], k.shR[2]));

  // 头部与视线稳定盯向目标水面与飞出的石片
  const look = Q(k.headPitch, k.headYaw, 0);
  const c = p.wq('Chest');
  const rel = c.clone().invert().multiply(look);
  const half = new THREE.Quaternion().slerp(rel, 0.48);
  p.q.Neck.copy(half);
  p.q.Head.copy(half.clone().invert().multiply(rel));

  // 双腿两段式 IK：严格贴合木栈桥固定脚位，膝盖朝脚尖外侧自然弯曲（绝不反弯）
  for (const [S, s] of [['Left', 1], ['Right', -1]]) {
    const f = feet[S];
    const pole = V(Math.sin(f.yaw) + s * 0.24, 0, Math.cos(f.yaw));
    p.leg(S, ank[S], Q(f.pitch, f.yaw, 0), pole);
    p.set(S + 'ToeBase', -f.pitch * 0.85);
  }

  // 右臂：低位侧手弧线（带手掌朝向与手指方向控制，确保石片水平且手腕释放有清晰拨动）
  p.armDirs('Right', V(...k.ru), V(...k.rf), V(...k.palmR), V(...k.handDirR));
  // 左臂：平衡配重
  p.armDirs('Left', V(...k.lu), V(...k.lf), V(-1, -0.45, 0));

  return p;
}

// 右手打水漂三指握持 + 食指弹出释放（教学视频基准：中指托底、拇指压顶、食指包边并在释放瞬间弹开）
const FINGER_SHAPES = {
  // 蓄力与横扫握持：中指托住石片底面，拇指平压上面，食指包住外缘准备拨转
  stoneGrip: {
    Index: [24.3, 66.1, 46],
    Middle: [26.5, 15, 19.2],
    Ring: [42.6, 55.4, 34.1],
    Pinky: [46.9, 59.7, 35.8],
    Thumb: [3.5, 0, 5],
    opp: 10,
    spread: 0,
    // 各指根部绕掌心法线的外展与绕指骨轴向的少量旋转，单位：度
    abd: { Thumb: 4.9, Index: 10, Middle: -14, Ring: 4, Pinky: 6 },
    twist: { Thumb: 0.4, Index: -10 },
  },
  // 阶段六释放瞬间：食指主动弹直拨转石片，拇指/中指同步松开
  stoneRelease: {
    Index: [4, 6, 4],
    Middle: [14, 18, 12],
    Ring: [28, 34, 22],
    Pinky: [34, 40, 26],
    Thumb: [4, 6, 5],
    opp: 12,
    spread: 6,
  },
  // 阶段七/八自然放松
  stoneRelax: {
    Index: [18, 22, 15],
    Middle: [24, 28, 18],
    Ring: [30, 34, 22],
    Pinky: [36, 40, 25],
    Thumb: [10, 14, 12],
    opp: 14,
    spread: 0,
  },
};

const about = (axis, deg) => new THREE.Quaternion().setFromAxisAngle(axis, deg * D);

function buildFingerQuats(shapeName) {
  const c = FINGER_CURL.Right;
  if (!c) return null;
  const H = FINGER_SHAPES[shapeName];
  const out = {};
  FINGERS.forEach((f, fi) => {
    for (let i = 1; i <= 3; i++) {
      const s = c.segs[f + i];
      if (!s) continue;
      const toward = f === 'Thumb' ? c.palm.clone().addScaledVector(c.across, -0.8).normalize() : c.palm;
      const ax = new THREE.Vector3().crossVectors(s.d, toward).normalize();
      const q = about(ax, H[f][i - 1]);
      if (i === 1) {
        if (H.twist?.[f]) q.premultiply(about(s.d, H.twist[f]));
        if (H.abd?.[f]) q.premultiply(about(c.palm, H.abd[f]));
        if (f === 'Thumb') q.premultiply(about(c.dir, -H.opp));
        else if (H.spread) q.premultiply(about(c.palm, (fi - 2.5) * H.spread));
      }
      out['RightHand' + f + i] = q;
    }
  });
  return out;
}

// 握持石片在右手手骨局部空间的固定位置与朝向，按手掌坐标系 (across, palm, dir) 表示。
// 石片正面朝拇指一侧，拇指指腹压在近端上表面，食指绕过侧缘，中指托在下方。
const GRIP_CENTER = [0.0228, 0.0573, 0.119];
const GRIP_NORMAL = [0.8, 1, -0.4945];
const GRIP_ROLL = 0.5684;
export const STONE_THICKNESS = 0.68;
let _grip = null;
export function stoneGripTransform() {
  const c = FINGER_CURL.Right;
  if (!c) return null;
  if (_grip) return _grip;
  const local = ([a, p, d]) => V().addScaledVector(c.across, a).addScaledVector(c.palm, p).addScaledVector(c.dir, d);
  const n = V(...GRIP_NORMAL).normalize();
  const N = local([n.x, n.y, n.z]).normalize();
  const X = c.dir.clone().addScaledVector(N, -c.dir.dot(N)).normalize().applyAxisAngle(N, GRIP_ROLL);
  const Z = V().crossVectors(X, N).normalize();
  const quaternion = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, N, Z));
  return (_grip = { position: local(GRIP_CENTER), quaternion });
}

// 烘焙真正的 THREE.AnimationClip（60 Hz QuaternionKeyframeTrack + VectorKeyframeTrack，含手指骨骼）
let _cachedClip = null;
let _cachedSamplers = null;

export function getThrowClip() {
  if (_cachedClip) return _cachedClip;

  const dur = THROW_TIMELINE.duration;
  const steps = Math.round(dur * THROW_TIMELINE.fps); // 136 步 = 137 关键帧
  const times = [];
  const bodyBones = BONES.filter((b) => b !== 'Root');
  const qTracks = Object.fromEntries(bodyBones.map((b) => [b, []]));
  const hipPos = [];

  const qGrip = buildFingerQuats('stoneGrip');
  const qRel = buildFingerQuats('stoneRelease');
  const qRelax = buildFingerQuats('stoneRelax');
  const fingerBones = qGrip ? Object.keys(qGrip) : [];
  const fTracks = Object.fromEntries(fingerBones.map((b) => [b, []]));
  const tmpQ = new THREE.Quaternion();

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * dur;
    times.push(t);
    const k = evalParamsAt(t);
    const p = buildPose(k);

    for (const b of bodyBones) {
      const q = p.q[b];
      qTracks[b].push(q.x, q.y, q.z, q.w);
    }
    hipPos.push(
      RIG_REST.Hips.x + p.off.x,
      RIG_REST.Hips.y + p.off.y,
      RIG_REST.Hips.z + p.off.z,
    );

    for (const fb of fingerBones) {
      if (k.finger <= 1) tmpQ.slerpQuaternions(qGrip[fb], qRel[fb], k.finger);
      else tmpQ.slerpQuaternions(qRel[fb], qRelax[fb], k.finger - 1);
      fTracks[fb].push(tmpQ.x, tmpQ.y, tmpQ.z, tmpQ.w);
    }
  }

  const tracks = [new THREE.VectorKeyframeTrack('Hips.position', times, hipPos)];
  for (const b of bodyBones) {
    tracks.push(new THREE.QuaternionKeyframeTrack(b + '.quaternion', times, qTracks[b]));
  }
  for (const fb of fingerBones) {
    tracks.push(new THREE.QuaternionKeyframeTrack(fb + '.quaternion', times, fTracks[fb]));
  }

  _cachedClip = new THREE.AnimationClip('StoneSkipThrow', dur, tracks);
  _cachedSamplers = tracks.map((tr) => {
    const [bone, prop] = tr.name.split('.');
    return { bone, prop, isFinger: bone.startsWith('RightHand') && bone !== 'RightHand', interp: tr.createInterpolant() };
  });
  return _cachedClip;
}

// 从 THREE.AnimationClip 按秒采样身体姿态与右手手指四元数
export function sampleThrowClip(tSec) {
  const clip = getThrowClip();
  const t = Math.max(0, Math.min(clip.duration, tSec));
  const p = new Pose();
  const fingers = {};
  for (const s of _cachedSamplers) {
    const v = s.interp.evaluate(t);
    if (s.prop === 'position') {
      p.off.set(v[0] - RIG_REST.Hips.x, v[1] - RIG_REST.Hips.y, v[2] - RIG_REST.Hips.z);
    } else if (s.isFinger) {
      fingers[s.bone] = new THREE.Quaternion(v[0], v[1], v[2], v[3]).normalize();
    } else if (p.q[s.bone]) {
      p.q[s.bone].set(v[0], v[1], v[2], v[3]).normalize();
    }
  }
  return { pose: p, dict: p.toDict(), fingers };
}

// 应用采样的右手手指骨骼（含食指弹出释放动作）
export function applyThrowRightHand(rig, fingers) {
  if (!rig?.fingers || !fingers) return;
  for (const [name, q] of Object.entries(fingers)) {
    const b = rig.fingers[name];
    if (b) b.quaternion.copy(q);
  }
}

// 兼容导出（供 Animator.clips.Throw 或调试工具使用）
export function chargePose(power, t = 0) {
  const tSec = mix(0.30, 1.05, smooth(power));
  return sampleThrowClip(tSec).dict;
}
export function whipPose(power) {
  return sampleThrowClip(THROW_TIMELINE.release).dict;
}
export function followPose(power) {
  return sampleThrowClip(1.65).dict;
}
export function throwPose(power, u) {
  const tSec = mix(1.05, THROW_TIMELINE.release, clamp01(u));
  return sampleThrowClip(tSec).dict;
}
