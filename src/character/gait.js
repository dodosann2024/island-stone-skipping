import { GAITS, idleAt, gaitPoseAt } from './clips.js';
import { blendPose } from './rig.js';

// 供家具过渡、进门与验收使用的姿态字典，均取自同一套关键帧动作
const IDLE = idleAt(0).toDict();
const WALK = Array.from({ length: 40 }, (_, i) => gaitPoseAt(GAITS.Walk, i / 40).toDict());
export function idlePose() { return { ...IDLE }; }
export function gaitPose(phase, _stride, amt = 1) {
  const f = (((phase % 1) + 1) % 1) * WALK.length, i = Math.floor(f);
  const w = blendPose(WALK[i % WALK.length], WALK[(i + 1) % WALK.length], f - i);
  return amt >= 1 ? w : blendPose(IDLE, w, Math.max(0, amt));
}
