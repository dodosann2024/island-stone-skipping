import { idleAt, gaitPoseAt } from './clips.js';
import { blendPose } from './rig.js';

// 供家具过渡、进门与验收使用的姿态字典，取自同一套动捕片段
let IDLE = null, WALK = null;
function ready() {
  if (IDLE) return;
  IDLE = idleAt(0).toDict();
  WALK = Array.from({ length: 40 }, (_, i) => gaitPoseAt('Walk', i / 40).toDict());
}
export function idlePose() { ready(); return { ...IDLE }; }
export function gaitPose(phase, _stride, amt = 1) {
  ready();
  const f = (((phase % 1) + 1) % 1) * WALK.length, i = Math.floor(f);
  const w = blendPose(WALK[i % WALK.length], WALK[(i + 1) % WALK.length], f - i);
  return amt >= 1 ? w : blendPose(IDLE, w, Math.max(0, amt));
}
