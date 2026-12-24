import * as THREE from "three";
import { SKIN_OFFSETS } from "./sitSolver.js";

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function angLerp(a, b, t) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

export const SIT_DOWN_PHASES = [
  { id: 1, name: "approach",        t0: 0.00, t1: 0.22 },
  { id: 2, name: "turn",            t0: 0.22, t1: 0.38 },
  { id: 3, name: "stance",          t0: 0.38, t1: 0.46 },
  { id: 4, name: "hip_flex_lean",   t0: 0.46, t1: 0.56 },
  { id: 5, name: "knee_bend",       t0: 0.56, t1: 0.66 },
  { id: 6, name: "pelvis_descend",  t0: 0.66, t1: 0.76 },
  { id: 7, name: "seat_contact",    t0: 0.76, t1: 0.82 },
  { id: 8, name: "weight_transfer", t0: 0.82, t1: 0.88 },
  { id: 9, name: "upper_relax",     t0: 0.88, t1: 0.94 },
  { id: 10, name: "hands_settle",   t0: 0.94, t1: 1.00 },
];

export const STAND_UP_PHASES = [
  { id: 1, name: "foot_plant",    t0: 0.00, t1: 0.15 },
  { id: 2, name: "lean_forward",  t0: 0.15, t1: 0.30 },
  { id: 3, name: "com_shift",     t0: 0.30, t1: 0.44 },
  { id: 4, name: "seat_liftoff",  t0: 0.44, t1: 0.58 },
  { id: 5, name: "leg_extend",    t0: 0.58, t1: 0.76 },
  { id: 6, name: "recover_stand", t0: 0.76, t1: 0.90 },
  { id: 7, name: "exit_walk",     t0: 0.90, t1: 1.00 },
];

function phaseNameFor(list, p) {
  for (const ph of list) {
    if (p <= ph.t1 || ph === list[list.length - 1]) return ph.name;
  }
  return list[list.length - 1].name;
}

/**
 * Manages the full 10-step sit-down -> natural rest -> 7-step stand-up lifecycle.
 * Zero teleport, zero hover, zero yaw snap, zero pose pop.
 */
export function createSitStateMachine({ sitSolver, getBoy, applyWalkPose }) {
  let state = "idle"; // idle | sitting_down | seated | standing_up
  let desc = null;
  let progress = 0; // 0..1 within sitting_down or standing_up
  let restTime = 0;
  let sitDuration = 3.0;
  let standDuration = 1.9;
  let startPos = new THREE.Vector3();
  let startYaw = 0;
  let approachPos = new THREE.Vector3();
  let standingPelvisHeight = 0.4144; // boy standing Pelvis Y above ground
  let onStandComplete = null;
  let onSeatedComplete = null;

  function computeSeatAnchors(d) {
    const yaw = d.seatYaw;
    const fx = Math.sin(yaw);
    const fz = Math.cos(yaw);
    const lxX = Math.cos(yaw);
    const lxZ = -Math.sin(yaw);

    const toWorld = (lx, y, lz) =>
      new THREE.Vector3(
        d.seatCenter.x + lxX * lx + fx * lz,
        y,
        d.seatCenter.z + lxZ * lx + fz * lz
      );

    // Standing approach point right in front of the seat
    const standLocalZ = d.seatFrontZ + 0.20;
    const standXZ = toWorld(0, 0, standLocalZ);
    standXZ.y = d.groundYFn(standXZ.x, standXZ.z);

    // Seated pelvis target
    let pelvisLocalZ;
    if (d.hasBackrest) {
      const idealFromBack = d.backrestZ + SKIN_OFFSETS.buttockRearPelvisM + 0.008;
      const minForKneeClear = d.seatFrontZ - 0.145;
      pelvisLocalZ = Math.max(idealFromBack, minForKneeClear);
    } else {
      pelvisLocalZ = d.seatFrontZ - 0.135;
    }
    const pelvisSeated = toWorld(0, d.seatTopY + SKIN_OFFSETS.buttockBelowPelvisM, pelvisLocalZ);

    // Seated foot sole targets on ground
    const footL = toWorld(+0.105, 0, pelvisLocalZ + 0.185);
    footL.y = d.groundYFn(footL.x, footL.z);
    const footR = toWorld(-0.102, 0, pelvisLocalZ + 0.160);
    footR.y = d.groundYFn(footR.x, footR.z);

    // Standing foot targets at stance point (right in front of seat, facing away from seat)
    const stanceFootL = toWorld(+0.105, 0, standLocalZ + 0.01);
    stanceFootL.y = d.groundYFn(stanceFootL.x, stanceFootL.z);
    const stanceFootR = toWorld(-0.102, 0, standLocalZ - 0.01);
    stanceFootR.y = d.groundYFn(stanceFootR.x, stanceFootR.z);

    const pelvisStanding = new THREE.Vector3(
      standXZ.x,
      standXZ.y + standingPelvisHeight,
      standXZ.z
    );

    return { standXZ, pelvisSeated, pelvisStanding, footL, footR, stanceFootL, stanceFootR, pelvisLocalZ };
  }

  function startSit(furnitureDesc, boyCurrentPos, boyCurrentYaw, opts = {}) {
    sitSolver.captureRestPose();
    desc = furnitureDesc;
    startPos.copy(boyCurrentPos);
    startYaw = boyCurrentYaw;
    const anchors = computeSeatAnchors(desc);
    approachPos.copy(anchors.standXZ);

    // Adapt walk phase speed if already right at the approach spot
    const walkDist = Math.hypot(approachPos.x - startPos.x, approachPos.z - startPos.z);
    sitDuration = opts.duration ?? clamp(2.4 + walkDist * 0.45, 2.5, 4.2);
    progress = opts.instant ? 1.0 : 0.0;
    restTime = 0;
    onSeatedComplete = opts.onSeatedComplete || null;
    onStandComplete = null;
    state = opts.instant ? "seated" : "sitting_down";
  }

  function startStand(opts = {}) {
    if (state === "idle") return false;
    state = "standing_up";
    progress = 0;
    standDuration = opts.duration ?? 1.9;
    onStandComplete = opts.onComplete || null;
    return true;
  }

  function cancel() {
    state = "idle";
    desc = null;
    progress = 0;
    restTime = 0;
    onStandComplete = null;
    onSeatedComplete = null;
  }

  /**
   * Advances state machine by dt seconds and returns current boyPos & yaw
   * so roam.js stays perfectly synchronized.
   */
  function update(dt, elapsed) {
    if (state === "idle" || !desc) return null;

    if (state === "sitting_down") {
      progress = Math.min(1, progress + dt / sitDuration);
      if (progress >= 1) {
        state = "seated";
        restTime = 0;
        if (onSeatedComplete) {
          const cb = onSeatedComplete;
          onSeatedComplete = null;
          cb();
        }
      }
    } else if (state === "seated") {
      restTime += dt;
    } else if (state === "standing_up") {
      progress = Math.min(1, progress + dt / standDuration);
      if (progress >= 1) {
        const anchors = computeSeatAnchors(desc);
        const finalPos = anchors.standXZ.clone();
        const finalYaw = desc.seatYaw;
        const cb = onStandComplete;
        cancel();
        if (cb) cb(finalPos, finalYaw);
        return { pos: finalPos, yaw: finalYaw, finishedStand: true };
      }
    }

    return applyCurrentFrame(elapsed);
  }

  function applyCurrentFrame(elapsed) {
    if (state === "idle" || !desc) return null;
    const boy = getBoy();
    if (!boy) return null;

    const anchors = computeSeatAnchors(desc);

    // ---- SEATED REST (with subtle non-periodic fidgets) ----
    if (state === "seated") {
      sitSolver.solve(desc, { restTime });
      return {
        state,
        phase: "rest",
        progress: 1,
        pos: boy.position.clone(),
        yaw: desc.seatYaw,
      };
    }

    // ---- 10-STEP SIT-DOWN ----
    if (state === "sitting_down") {
      const p = progress;

      // Phase 1 (0.00 - 0.22): Walk smoothly to approach point in front of furniture
      if (p < 0.22) {
        const t = smoothstep(p / 0.22);
        const pos = new THREE.Vector3().lerpVectors(startPos, anchors.standXZ, t);
        pos.y = desc.groundYFn(pos.x, pos.z);
        const dx = anchors.standXZ.x - startPos.x;
        const dz = anchors.standXZ.z - startPos.z;
        const walkYaw = Math.hypot(dx, dz) > 0.08 ? Math.atan2(dx, dz) : startYaw;
        const curYaw = angLerp(startYaw, walkYaw, smoothstep(clamp(p / 0.10, 0, 1)));
        boy.position.copy(pos);
        boy.rotation.set(0, curYaw, 0);
        if (applyWalkPose && Math.hypot(dx, dz) > 0.06) {
          applyWalkPose(elapsed, clamp(1 - smoothstep((p - 0.17) / 0.05), 0.15, 1));
        }
        return { state, phase: phaseNameFor(SIT_DOWN_PHASES, p), progress: p, pos, yaw: curYaw };
      }

      // Phase 2 (0.22 - 0.38): Natural turn-in-place so back faces the seat (with gentle stepping feet)
      if (p < 0.38) {
        const t = smoothstep((p - 0.22) / 0.16);
        const dx = anchors.standXZ.x - startPos.x;
        const dz = anchors.standXZ.z - startPos.z;
        const walkYaw = Math.hypot(dx, dz) > 0.08 ? Math.atan2(dx, dz) : startYaw;
        const curYaw = angLerp(walkYaw, desc.seatYaw, t);
        // Subtle stepping lift during turn-in-place
        const stepL = Math.sin(t * Math.PI) * 0.025;
        const stepR = Math.sin(Math.max(0, t - 0.35) / 0.65 * Math.PI) * 0.022;
        const fL = anchors.stanceFootL.clone(); fL.y += stepL;
        const fR = anchors.stanceFootR.clone(); fR.y += stepR;
        sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisStanding,
          torsoLeanRad: 0.03,
          footTargetL: fL,
          footTargetR: fR,
          handBlend: 0,
          yawOverride: curYaw,
        });
        return { state, phase: phaseNameFor(SIT_DOWN_PHASES, p), progress: p, pos: boy.position.clone(), yaw: curYaw };
      }

      // Phase 3 (0.38 - 0.46): Adjust feet into seated stance width on ground
      if (p < 0.46) {
        const t = smoothstep((p - 0.38) / 0.08);
        const fL = new THREE.Vector3().lerpVectors(anchors.stanceFootL, anchors.footL, t);
        fL.y = desc.groundYFn(fL.x, fL.z) + Math.sin(t * Math.PI) * 0.015;
        const fR = new THREE.Vector3().lerpVectors(anchors.stanceFootR, anchors.footR, t);
        fR.y = desc.groundYFn(fR.x, fR.z) + Math.sin(t * Math.PI) * 0.012;
        sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisStanding,
          torsoLeanRad: lerp(0.03, 0.08, t),
          footTargetL: fL,
          footTargetR: fR,
          handBlend: 0,
        });
        return { state, phase: phaseNameFor(SIT_DOWN_PHASES, p), progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // Phases 4-7 (0.46 - 0.82): Hip flexion + forward lean -> progressive knee bend -> pelvis descends smoothly -> seat contact!
      if (p < 0.82) {
        const t = smoothstep((p - 0.46) / 0.36);
        // Parabolic descent: pelvis moves back slightly faster than down at first, then settles cleanly onto seat
        const pel = new THREE.Vector3();
        pel.x = lerp(anchors.pelvisStanding.x, anchors.pelvisSeated.x, t);
        pel.z = lerp(anchors.pelvisStanding.z, anchors.pelvisSeated.z, smoothstep(clamp(t * 1.12, 0, 1)));
        pel.y = lerp(anchors.pelvisStanding.y, anchors.pelvisSeated.y, t * t * (2 - t));
        // Natural biomechanical forward torso lean peaking mid-descent (~20 deg) to balance CoM over feet
        const lean = lerp(0.08, 0.34, Math.sin(t * Math.PI * 0.72));
        const handB = smoothstep((p - 0.68) / 0.26) * 0.35;
        sitSolver.solve(desc, {
          pelvisWorldPos: pel,
          torsoLeanRad: lean,
          footTargetL: anchors.footL,
          footTargetR: anchors.footR,
          handBlend: handB,
        });
        return { state, phase: phaseNameFor(SIT_DOWN_PHASES, p), progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // Phases 8-10 (0.82 - 1.00): Weight transfer -> upper body relaxes into backrest -> hands settle naturally via 2-Bone Arm IK!
      const t = smoothstep((p - 0.82) / 0.18);
      const targetLean = desc.hasBackrest ? -clamp(desc.backrestAngleRad || 0.14, 0.06, 0.24) : (desc.handStyle === "campfire_warm" ? 0.18 : 0.07);
      const curLean = lerp(0.24, targetLean, t);
      const handB = lerp(0.35, 1.0, smoothstep((p - 0.86) / 0.14));
      sitSolver.solve(desc, {
        pelvisWorldPos: anchors.pelvisSeated,
        torsoLeanRad: p > 0.96 ? undefined : curLean,
        footTargetL: anchors.footL,
        footTargetR: anchors.footR,
        handBlend: handB,
      });
      return { state, phase: phaseNameFor(SIT_DOWN_PHASES, p), progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
    }

    // ---- 7-STEP STAND-UP ----
    if (state === "standing_up") {
      const p = progress;
      const fx = Math.sin(desc.seatYaw);
      const fz = Math.cos(desc.seatYaw);

      // Push-off foot positions (tucked slightly back ~3.5cm under knees for biomechanical leverage)
      const pushFootL = anchors.footL.clone().add(new THREE.Vector3(-fx * 0.035, 0, -fz * 0.035));
      pushFootL.y = desc.groundYFn(pushFootL.x, pushFootL.z);
      const pushFootR = anchors.footR.clone().add(new THREE.Vector3(-fx * 0.035, 0, -fz * 0.035));
      pushFootR.y = desc.groundYFn(pushFootR.x, pushFootR.z);

      // Phase 1-2 (0.00 - 0.30): Feet plant slightly back + torso leans forward over knees
      if (p < 0.30) {
        const tFoot = smoothstep(clamp(p / 0.15, 0, 1));
        const tLean = smoothstep(clamp((p - 0.08) / 0.22, 0, 1));
        const fL = new THREE.Vector3().lerpVectors(anchors.footL, pushFootL, tFoot);
        fL.y = desc.groundYFn(fL.x, fL.z) + Math.sin(tFoot * Math.PI) * 0.012;
        const fR = new THREE.Vector3().lerpVectors(anchors.footR, pushFootR, tFoot);
        fR.y = desc.groundYFn(fR.x, fR.z) + Math.sin(tFoot * Math.PI) * 0.012;
        const startLean = desc.hasBackrest ? -(desc.backrestAngleRad || 0.14) : 0.08;
        const lean = lerp(startLean, 0.36, tLean);
        sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisSeated,
          torsoLeanRad: lean,
          footTargetL: fL,
          footTargetR: fR,
          handBlend: lerp(1.0, 0.4, tLean),
        });
        return { state, phase: phaseNameFor(STAND_UP_PHASES, p), progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // Phase 3-5 (0.30 - 0.76): CoM shifts forward over feet -> seat liftoff -> legs extend smoothly!
      if (p < 0.76) {
        const t = smoothstep((p - 0.30) / 0.46);
        const pel = new THREE.Vector3();
        pel.x = lerp(anchors.pelvisSeated.x, anchors.pelvisStanding.x, t);
        pel.z = lerp(anchors.pelvisSeated.z, anchors.pelvisStanding.z, smoothstep(clamp(t * 1.15, 0, 1)));
        pel.y = lerp(anchors.pelvisSeated.y, anchors.pelvisStanding.y, t);
        const lean = lerp(0.36, 0.08, smoothstep(clamp((t - 0.25) / 0.75, 0, 1)));
        sitSolver.solve(desc, {
          pelvisWorldPos: pel,
          torsoLeanRad: lean,
          footTargetL: pushFootL,
          footTargetR: pushFootR,
          handBlend: lerp(0.4, 0.0, smoothstep(clamp(t * 1.5, 0, 1))),
        });
        return { state, phase: phaseNameFor(STAND_UP_PHASES, p), progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // Phase 6-7 (0.76 - 1.00): Recover upright balanced standing posture & settle feet
      const t = smoothstep((p - 0.76) / 0.24);
      const fL = new THREE.Vector3().lerpVectors(pushFootL, anchors.stanceFootL, t);
      fL.y = desc.groundYFn(fL.x, fL.z);
      const fR = new THREE.Vector3().lerpVectors(pushFootR, anchors.stanceFootR, t);
      fR.y = desc.groundYFn(fR.x, fR.z);
      sitSolver.solve(desc, {
        pelvisWorldPos: anchors.pelvisStanding,
        torsoLeanRad: lerp(0.08, 0.0, t),
        footTargetL: fL,
        footTargetR: fR,
        handBlend: 0.0,
      });
      return { state, phase: phaseNameFor(STAND_UP_PHASES, p), progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
    }

    return null;
  }

  return {
    startSit,
    startStand,
    cancel,
    update,
    applyCurrentFrame,
    isActive: () => state !== "idle",
    getState: () => ({
      state,
      phase: state === "sitting_down" ? phaseNameFor(SIT_DOWN_PHASES, progress)
           : state === "standing_up" ? phaseNameFor(STAND_UP_PHASES, progress)
           : state === "seated" ? "rest" : "idle",
      progress,
      restTime,
      furnitureId: desc?.id || null,
    }),
    setProgress(newState, newProgress, newRestTime = 0) {
      // Deterministic control for frame-by-frame / slow-motion testing
      if (newState) state = newState;
      if (typeof newProgress === "number") progress = clamp(newProgress, 0, 1);
      if (typeof newRestTime === "number") restTime = newRestTime;
    },
  };
}
