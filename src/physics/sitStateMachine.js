import * as THREE from "three";
import { createContactStateManager } from "./contactStateManager.js";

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

/**
 * Exact 10-State Sit-Down State Machine (P2 Section 3):
 * Approach -> Turn -> FootPlacement -> WeightShift -> HipHinge -> Lowering -> SeatContact -> LoadTransfer -> Settle -> Seated
 */
export const SIT_DOWN_STATES = Object.freeze([
  { id: 1,  name: "Approach",      t0: 0.00, t1: 0.18, exitCondition: "boy within 0.03m of approachPoint" },
  { id: 2,  name: "Turn",          t0: 0.18, t1: 0.32, exitCondition: "back aligned to seatYaw via stepping turn" },
  { id: 3,  name: "FootPlacement", t0: 0.32, t1: 0.40, exitCondition: "both feet stably planted (Supported)" },
  { id: 4,  name: "WeightShift",   t0: 0.40, t1: 0.47, exitCondition: "CoM shifted slightly forward over planted feet" },
  { id: 5,  name: "HipHinge",      t0: 0.47, t1: 0.56, exitCondition: "hips flexed & torso leaned forward ~18 deg" },
  { id: 6,  name: "Lowering",      t0: 0.56, t1: 0.73, exitCondition: "knees bent & pelvis lowered along curved arc near seat" },
  { id: 7,  name: "SeatContact",   t0: 0.73, t1: 0.80, exitCondition: "buttocks first contact seat surface (Contact)" },
  { id: 8,  name: "LoadTransfer",  t0: 0.80, t1: 0.88, exitCondition: "weight smoothly transferred from feet to buttocks" },
  { id: 9,  name: "Settle",        t0: 0.88, t1: 1.00, exitCondition: "upper body relaxed on backrest & hands settled" },
  { id: 10, name: "Seated",        t0: 1.00, t1: 1.00, exitCondition: "full sitSolver canonical pose + rest micro-motions" },
]);

/**
 * Exact 10-State Stand-Up State Machine (P2 Section 4):
 * Seated -> Prepare -> FootAdjustment -> ForwardLean -> WeightTransfer -> SeatRelease -> LegExtension -> Stabilize -> Standing -> Locomotion
 */
export const STAND_UP_STATES = Object.freeze([
  { id: 1,  name: "Seated",         t0: 0.00, t1: 0.00, exitCondition: "stand intent triggered" },
  { id: 2,  name: "Prepare",        t0: 0.00, t1: 0.08, exitCondition: "anticipation & backrest unloading" },
  { id: 3,  name: "FootAdjustment", t0: 0.08, t1: 0.18, exitCondition: "feet tucked slightly back into stable support" },
  { id: 4,  name: "ForwardLean",    t0: 0.18, t1: 0.32, exitCondition: "torso hinged forward over knees" },
  { id: 5,  name: "WeightTransfer", t0: 0.32, t1: 0.44, exitCondition: "CoM shifted over feet, buttocks unloading" },
  { id: 6,  name: "SeatRelease",    t0: 0.44, t1: 0.56, exitCondition: "buttocks & hands cleanly released from seat/thighs" },
  { id: 7,  name: "LegExtension",   t0: 0.56, t1: 0.76, exitCondition: "hips & knees smoothly extended to standing height" },
  { id: 8,  name: "Stabilize",      t0: 0.76, t1: 0.88, exitCondition: "balance settled on both feet in neutral stance" },
  { id: 9,  name: "Standing",       t0: 0.88, t1: 0.96, exitCondition: "upright standing ready posture verified" },
  { id: 10, name: "Locomotion",     t0: 0.96, t1: 1.00, exitCondition: "clean handoff back to L1 walking" },
]);

function locatePhase(list, p) {
  for (const ph of list) {
    if (ph.t1 > ph.t0 && p <= ph.t1) {
      return { name: ph.name, localT: clamp((p - ph.t0) / (ph.t1 - ph.t0), 0, 1) };
    }
  }
  const last = list[list.length - 1];
  return { name: last.name, localT: 1 };
}

/**
 * Manages the full 10-state sit-down -> Seated rest -> 10-state stand-up lifecycle.
 * Uses sitSolver.computeCanonicalTarget(desc) as the SINGLE SOURCE OF TRUTH so dynamic
 * sit-down ALWAYS converges to the exact same final pose as static instant sit.
 */
export function createSitStateMachine({ sitSolver, getBoy, applyWalkPose, bonePipeline }) {
  const contactManager = createContactStateManager();

  let state = "idle"; // idle | sitting_down | seated | standing_up
  let desc = null;
  let progress = 0;
  let restTime = 0;
  let sitDuration = 3.2;
  let standDuration = 2.2;
  let startPos = new THREE.Vector3();
  let startYaw = 0;
  let onStandComplete = null;
  let onSeatedComplete = null;

  // Transition audit log (state name -> first timestamp seen in current cycle)
  let stateHistory = [];
  let lastLoggedState = null;
  let simClock = 0;
  let manualStepping = false;

  function logState(name) {
    if (name !== lastLoggedState) {
      lastLoggedState = name;
      stateHistory.push({ state: name, mode: state, t: Math.round(simClock * 1000) / 1000 });
    }
  }

  function startSit(furnitureDesc, boyCurrentPos, boyCurrentYaw, opts = {}) {
    sitSolver.captureRestPose();
    desc = furnitureDesc;
    startPos.copy(boyCurrentPos);
    startYaw = boyCurrentYaw;
    const anchors = sitSolver.computeCanonicalTarget(desc);

    const walkDist = Math.hypot(anchors.standXZ.x - startPos.x, anchors.standXZ.z - startPos.z);
    sitDuration = opts.duration ?? clamp(2.8 + walkDist * 0.45, 2.8, 4.4);
    progress = opts.instant ? 1.0 : 0.0;
    restTime = 0;
    simClock = 0;
    stateHistory = [];
    lastLoggedState = null;
    onSeatedComplete = opts.onSeatedComplete || null;
    onStandComplete = null;
    state = opts.instant ? "seated" : "sitting_down";

    if (state === "seated") {
      logState("Seated");
      contactManager.updateForState("seated", "Seated", 1, desc);
    } else {
      logState("Approach");
      contactManager.updateForState("sitting_down", "Approach", 0, desc);
    }
  }

  function startStand(opts = {}) {
    if (state === "idle") return false;
    // CRITICAL (P2 Section 4): Idempotent! Never restart stand-up if already standing up!
    if (state === "standing_up") return true;
    logState("Seated");
    state = "standing_up";
    progress = 0;
    standDuration = opts.duration ?? 2.2;
    onStandComplete = opts.onComplete || null;
    logState("Prepare");
    contactManager.updateForState("standing_up", "Prepare", 0, desc);
    return true;
  }

  function cancel() {
    state = "idle";
    desc = null;
    progress = 0;
    restTime = 0;
    onStandComplete = null;
    onSeatedComplete = null;
    sitSolver.resetToRest?.();
    contactManager.setStandingDefaults();
  }

  function getCurrentStageName() {
    if (state === "sitting_down") return locatePhase(SIT_DOWN_STATES, progress).name;
    if (state === "standing_up") return locatePhase(STAND_UP_STATES, progress).name;
    if (state === "seated") return "Seated";
    return "Idle";
  }

  function getBoneStage() {
    if (state === "idle") return "idle";
    if (state === "sitting_down" && progress < 0.18) return "sit_approach";
    if (state === "seated") return "seated";
    if (state === "standing_up") return "stand_ik";
    return "sit_ik";
  }

  function update(dt, elapsed) {
    if (state === "idle" || !desc) return null;
    if (manualStepping) return applyCurrentFrame(elapsed, false);
    simClock += dt;

    if (state === "sitting_down") {
      progress = Math.min(1, progress + dt / sitDuration);
      if (progress >= 1) {
        state = "seated";
        restTime = 0;
        logState("Seated");
        if (onSeatedComplete) {
          const cb = onSeatedComplete;
          onSeatedComplete = null;
          cb();
        }
      }
    } else if (state === "seated") {
      restTime += dt;
      logState("Seated");
    } else if (state === "standing_up") {
      progress = Math.min(1, progress + dt / standDuration);
      if (progress >= 1) {
        logState("Locomotion");
        const anchors = sitSolver.computeCanonicalTarget(desc);
        const finalPos = anchors.standXZ.clone();
        const finalYaw = desc.seatYaw;
        const cb = onStandComplete;
        // Apply final standing frame cleanly before handoff
        applyCurrentFrame(elapsed, false);
        cancel();
        if (cb) cb(finalPos, finalYaw);
        return { pos: finalPos, yaw: finalYaw, finishedStand: true, phase: "Locomotion" };
      }
    }

    return applyCurrentFrame(elapsed, false);
  }

  function update(dt, elapsed) {
    if (state === "idle" || !desc) return null;
    if (manualStepping) return applyCurrentFrame(elapsed, false);
    simClock += dt;

    if (state === "sitting_down") {
      progress = Math.min(1, progress + dt / sitDuration);
      if (progress >= 1) {
        state = "seated";
        restTime = 0;
        logState("Seated");
        if (onSeatedComplete) {
          const cb = onSeatedComplete;
          onSeatedComplete = null;
          cb();
        }
      }
    } else if (state === "seated") {
      restTime += dt;
      logState("Seated");
    } else if (state === "standing_up") {
      progress = Math.min(1, progress + dt / standDuration);
      if (progress >= 1) {
        logState("Locomotion");
        const anchors = sitSolver.computeCanonicalTarget(desc);
        const finalPos = anchors.standXZ.clone();
        const finalYaw = desc.seatYaw;
        const cb = onStandComplete;
        // Apply final standing frame cleanly before handoff
        applyCurrentFrame(elapsed, false);
        cancel();
        if (cb) cb(finalPos, finalYaw);
        return { pos: finalPos, yaw: finalYaw, finishedStand: true, phase: "Locomotion" };
      }
    }

    return applyCurrentFrame(elapsed, false);
  }

  function applyCurrentFrame(elapsed, recordOwnership = true) {
    const bp = recordOwnership ? bonePipeline : null;
    if (state === "idle" || !desc) return null;
    const boy = getBoy();
    if (!boy) return null;

    // SINGLE SOURCE OF TRUTH for all seat & stance anchors
    const anchors = sitSolver.computeCanonicalTarget(desc);
    const fx = Math.sin(desc.seatYaw);
    const fz = Math.cos(desc.seatYaw);
    const lxX = Math.cos(desc.seatYaw);
    const lxZ = -Math.sin(desc.seatYaw);
    const useClimbUp = Boolean(desc.requiresClimbUp);
    const braceEdgeZ = desc.seatFrontZ - 0.03;
    const braceCenter = new THREE.Vector3(
      desc.seatCenter.x + fx * braceEdgeZ,
      desc.seatTopY + 0.017,
      desc.seatCenter.z + fz * braceEdgeZ
    );
    const handBraceTargets = {
      L: braceCenter.clone().add(new THREE.Vector3(lxX * 0.145, 0, lxZ * 0.145)),
      R: braceCenter.clone().add(new THREE.Vector3(-lxX * 0.145, 0, -lxZ * 0.145)),
    };

    // ---- SEATED (State 10 of sit-down / State 1 of stand-up) ----
    if (state === "seated") {
      logState("Seated");
      contactManager.updateForState("seated", "Seated", 1, desc);
      const diag = sitSolver.solve(desc, { restTime });
      contactManager.syncErrors(diag?.contacts);
      if (bp) {
        bp.recordWrite("root", "SitSolver");
        bp.recordWrite("pelvis", "SitSolver");
        bp.recordWrite("spine", "SitSolver");
        bp.recordWrite("legs", "SitSolver_2BoneLegIK");
        bp.recordWrite("arms", "SitSolver_2BoneArmIK");
      }
      return {
        state,
        phase: "Seated",
        progress: 1,
        pos: boy.position.clone(),
        yaw: desc.seatYaw,
      };
    }

    // ---- 10-STATE SIT-DOWN ----
    if (state === "sitting_down") {
      const p = progress;
      const { name: phaseName, localT } = locatePhase(SIT_DOWN_STATES, p);
      logState(phaseName);
      contactManager.updateForState("sitting_down", phaseName, localT, desc);

      // 1. Approach (0.00 - 0.18): Natural walk gait to approachPoint in front of seat
      if (phaseName === "Approach") {
        sitSolver.resetToRest?.();
        const t = smoothstep(localT);
        const pos = new THREE.Vector3().lerpVectors(startPos, anchors.standXZ, t);
        pos.y = desc.groundYFn(pos.x, pos.z) + 0.024;
        const dx = anchors.standXZ.x - startPos.x;
        const dz = anchors.standXZ.z - startPos.z;
        const walkYaw = Math.hypot(dx, dz) > 0.08 ? Math.atan2(dx, dz) : startYaw;
        const curYaw = angLerp(startYaw, walkYaw, smoothstep(clamp(localT * 2.2, 0, 1)));
        boy.position.copy(pos);
        boy.rotation.set(0, curYaw, 0);
        const didWalkPose = Boolean(recordOwnership && applyWalkPose && Math.hypot(dx, dz) > 0.05);
        if (didWalkPose) {
          applyWalkPose(elapsed, clamp(1 - smoothstep((localT - 0.72) / 0.28), 0.15, 1));
        } else if (bp) {
          bp.recordWrite("root", "SitSM_Approach");
          bp.recordWrite("pelvis", "SitSM_Approach");
          bp.recordWrite("spine", "SitSM_Approach");
          bp.recordWrite("legs", "SitSM_Approach");
          bp.recordWrite("arms", "SitSM_Approach");
        }
        return { state, phase: phaseName, progress: p, pos, yaw: curYaw };
      }

      // Helper to record SitSolver ownership
      const markSitOwnership = () => {
        if (!bp) return;
        bp.recordWrite("root", "SitSolver");
        bp.recordWrite("pelvis", "SitSolver");
        bp.recordWrite("spine", "SitSolver");
        bp.recordWrite("legs", "SitSolver_2BoneLegIK");
        bp.recordWrite("arms", "SitSolver_2BoneArmIK");
      };

      // 2. Turn (0.18 - 0.32): Real stepping turn-in-place until back faces seat
      if (phaseName === "Turn") {
        const t = smoothstep(localT);
        const dx = anchors.standXZ.x - startPos.x;
        const dz = anchors.standXZ.z - startPos.z;
        const walkYaw = Math.hypot(dx, dz) > 0.08 ? Math.atan2(dx, dz) : startYaw;
        const curYaw = angLerp(walkYaw, desc.seatYaw, t);
        // Rotate stance feet around standXZ with curYaw so feet step naturally under hips!
        const cFx = Math.sin(curYaw), cFz = Math.cos(curYaw);
        const cLx = Math.cos(curYaw), cLz = -Math.sin(curYaw);
        const stepL = localT < 0.55 ? Math.sin((localT / 0.55) * Math.PI) * 0.018 : 0;
        const stepR = localT > 0.42 ? Math.sin(((localT - 0.42) / 0.58) * Math.PI) * 0.016 : 0;
        const fL = new THREE.Vector3(
          anchors.standXZ.x + cLx * anchors.footXL + cFx * 0.01,
          0,
          anchors.standXZ.z + cLz * anchors.footXL + cFz * 0.01
        );
        fL.y = desc.groundYFn(fL.x, fL.z) + stepL;
        const fR = new THREE.Vector3(
          anchors.standXZ.x + cLx * anchors.footXR - cFx * 0.01,
          0,
          anchors.standXZ.z + cLz * anchors.footXR - cFz * 0.01
        );
        fR.y = desc.groundYFn(fR.x, fR.z) + stepR;
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisStanding,
          torsoLeanRad: 0.02,
          footTargetL: fL,
          footTargetR: fR,
          handBlend: 0,
          yawOverride: curYaw,
          allowDangle: false,
        });
        contactManager.syncErrors(diag?.contacts);
        markSitOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: curYaw };
      }

      // Scheme C: Authentic Multi-Phase Child Climb-Up for high adult furniture (0.36-0.50 m seats)
      // Hands brace seat edge -> lean forward -> lift one leg -> arm+leg push-up & pelvis pivot -> settle & dangle -> relax hands
      if (useClimbUp) {
        const pivotYawOffset = 0.34; // natural oblique pivot while climbing onto a high adult seat

        // 3. HandBrace (0.32 - 0.44): Oblique turn, knee dip & both hands plant firmly on seat front edge (auxiliary_support)
        if (p < 0.44) {
          const t = smoothstep(clamp((p - 0.32) / 0.12, 0, 1));
          const curYaw = desc.seatYaw + pivotYawOffset * t;
          const dipPel = anchors.pelvisStanding.clone();
          dipPel.y -= 0.036 * Math.sin(t * Math.PI * 0.65);
          dipPel.x -= fx * 0.032 * t;
          dipPel.z -= fz * 0.032 * t;
          const diag = sitSolver.solve(desc, {
            pelvisWorldPos: dipPel,
            torsoLeanRad: lerp(0.04, 0.24, t),
            footTargetL: anchors.stanceFootL,
            footTargetR: anchors.stanceFootR,
            handBraceTargets,
            handBlend: t,
            yawOverride: curYaw,
            allowDangle: false,
          });
          contactManager.syncErrors(diag?.contacts);
          markSitOwnership();
          return { state, phase: "HandBrace", progress: p, pos: boy.position.clone(), yaw: curYaw };
        }

        // Clearance-first vertical climb-up height: pelvis ALWAYS clears seatTopY + buttock offset + 55 mm BEFORE moving horizontally over seat
        const climbClearY = Math.max(anchors.pelvisSeated.y + 0.062, desc.seatTopY + 0.145);

        // 4. LegLiftAndPush (0.44 - 0.60): Lift pelvis vertically ABOVE seat pan FIRST, then begin translating horizontally over seat
        if (p < 0.60) {
          const t = smoothstep(clamp((p - 0.44) / 0.16, 0, 1));
          const yT = smoothstep(clamp(t / 0.50, 0, 1));
          const xzT = smoothstep(clamp((t - 0.40) / 0.60, 0, 1)) * 0.55;
          const curYaw = desc.seatYaw + pivotYawOffset * (1 - t * 0.25);
          const startLift = anchors.pelvisStanding.clone();
          startLift.y -= 0.030;
          startLift.x -= fx * 0.032;
          startLift.z -= fz * 0.032;
          const midPel = new THREE.Vector3(
            lerp(startLift.x, anchors.pelvisSeated.x, xzT),
            lerp(startLift.y, climbClearY, yT),
            lerp(startLift.z, anchors.pelvisSeated.z, xzT)
          );
          const liftFootR = anchors.stanceFootR.clone();
          liftFootR.y += Math.sin(t * Math.PI * 0.85) * 0.165;
          liftFootR.x -= fx * 0.04 * xzT;
          liftFootR.z -= fz * 0.04 * xzT;
          const pushFootL = anchors.stanceFootL.clone();
          pushFootL.y += Math.max(0, t - 0.48) * 0.10;
          const diag = sitSolver.solve(desc, {
            pelvisWorldPos: midPel,
            torsoLeanRad: lerp(0.24, 0.28, Math.sin(t * Math.PI * 0.75)),
            footTargetL: t < 0.55 ? pushFootL : undefined,
            footTargetR: t < 0.55 ? liftFootR : undefined,
            forceDangle: t >= 0.55,
            allowDangle: true,
            handBraceTargets,
            handBlend: 1.0,
            yawOverride: curYaw,
          });
          contactManager.syncErrors(diag?.contacts);
          markSitOwnership();
          return { state, phase: "ClimbLegLift", progress: p, pos: boy.position.clone(), yaw: curYaw };
        }

        // 5. PivotAndSettle (0.60 - 0.78): Finish horizontal translation ABOVE seat pan FIRST, then lower buttocks gently onto seat
        if (p < 0.78) {
          const t = smoothstep(clamp((p - 0.60) / 0.18, 0, 1));
          const xzT = smoothstep(clamp(t / 0.60, 0, 1));
          const yT = smoothstep(clamp((t - 0.42) / 0.58, 0, 1));
          const curYaw = desc.seatYaw + pivotYawOffset * 0.75 * (1 - t);
          const startPelX = lerp(anchors.pelvisStanding.x - fx * 0.032, anchors.pelvisSeated.x, 0.55);
          const startPelZ = lerp(anchors.pelvisStanding.z - fz * 0.032, anchors.pelvisSeated.z, 0.55);
          const pel = new THREE.Vector3(
            lerp(startPelX, anchors.pelvisSeated.x, xzT),
            lerp(climbClearY, anchors.pelvisSeated.y, yT),
            lerp(startPelZ, anchors.pelvisSeated.z, xzT)
          );
          const diag = sitSolver.solve(desc, {
            pelvisWorldPos: pel,
            torsoLeanRad: lerp(0.26, 0.14, t),
            forceDangle: true,
            allowDangle: true,
            handBraceTargets,
            handBlend: 1.0,
            yawOverride: curYaw,
          });
          contactManager.syncErrors(diag?.contacts);
          markSitOwnership();
          return { state, phase: "PivotAndSettle", progress: p, pos: boy.position.clone(), yaw: curYaw };
        }

        // 6. RelaxHands (0.78 - 1.00): Release seat edge brace, relax torso & settle hands onto thighs/desk, feet dangling naturally
        const t = smoothstep(clamp((p - 0.78) / 0.22, 0, 1));
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisSeated,
          torsoLeanRad: t > 0.94 ? undefined : lerp(0.14, anchors.targetTorsoLeanRad, t),
          forceDangle: true,
          allowDangle: true,
          handBraceTargets: t < 0.28 ? handBraceTargets : undefined,
          handBlend: t < 0.28 ? 1.0 : lerp(0.40, 1.0, (t - 0.28) / 0.72),
        });
        contactManager.syncErrors(diag?.contacts);
        markSitOwnership();
        return { state, phase: "Settle", progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 3. FootPlacement (0.32 - 0.40): Plant both feet stably in seated stance width
      if (phaseName === "FootPlacement") {
        const t = smoothstep(localT);
        const fL = new THREE.Vector3().lerpVectors(anchors.stanceFootL, anchors.footL, t);
        fL.y = desc.groundYFn(fL.x, fL.z) + Math.sin(t * Math.PI) * 0.008;
        const fR = new THREE.Vector3().lerpVectors(anchors.stanceFootR, anchors.footR, t);
        fR.y = desc.groundYFn(fR.x, fR.z) + Math.sin(t * Math.PI) * 0.007;
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisStanding,
          torsoLeanRad: lerp(0.02, 0.05, t),
          footTargetL: fL,
          footTargetR: fR,
          handBlend: 0,
        });
        contactManager.syncErrors(diag?.contacts);
        markSitOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 4. WeightShift (0.40 - 0.47): Shift CoM slightly forward over planted feet & unlock knees
      const pelWeightShift = anchors.pelvisStanding.clone().add(new THREE.Vector3(fx * 0.018, -0.012, fz * 0.018));
      if (phaseName === "WeightShift") {
        const t = smoothstep(localT);
        const pel = new THREE.Vector3().lerpVectors(anchors.pelvisStanding, pelWeightShift, t);
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: pel,
          torsoLeanRad: lerp(0.05, 0.11, t),
          footTargetL: anchors.footL,
          footTargetR: anchors.footR,
          handBlend: 0,
        });
        contactManager.syncErrors(diag?.contacts);
        markSitOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 5. HipHinge (0.47 - 0.56): Flex hips & lean torso forward naturally (~18 deg) while feet stay grounded
      const pelHipHinge = new THREE.Vector3(
        lerp(pelWeightShift.x, anchors.pelvisSeated.x, 0.22),
        lerp(pelWeightShift.y, anchors.pelvisSeated.y, 0.14),
        lerp(pelWeightShift.z, anchors.pelvisSeated.z, 0.22)
      );
      if (phaseName === "HipHinge") {
        const t = smoothstep(localT);
        const pel = new THREE.Vector3().lerpVectors(pelWeightShift, pelHipHinge, t);
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: pel,
          torsoLeanRad: lerp(0.11, 0.30, t),
          footTargetL: anchors.footL,
          footTargetR: anchors.footR,
          handBlend: 0,
        });
        contactManager.syncErrors(diag?.contacts);
        markSitOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 6. Lowering (0.56 - 0.73): Curved biomechanical descent (NO hover, NO linear root interp!)
      // Pelvis moves backward-downward toward seat while feet remain 100% grounded on ground.
      const pelPreContact = new THREE.Vector3(
        lerp(pelHipHinge.x, anchors.pelvisSeated.x, 0.94),
        anchors.pelvisSeated.y + 0.018, // 18 mm above final settled buttocks contact
        lerp(pelHipHinge.z, anchors.pelvisSeated.z, 0.94)
      );
      if (phaseName === "Lowering") {
        const t = smoothstep(localT);
        const pel = new THREE.Vector3(
          lerp(pelHipHinge.x, pelPreContact.x, t),
          // Smooth concave-down biomechanical squat arc (knees bend progressively)
          lerp(pelHipHinge.y, pelPreContact.y, t * t * (1.8 - 0.8 * t)),
          lerp(pelHipHinge.z, pelPreContact.z, smoothstep(clamp(t * 1.08, 0, 1)))
        );
        const lean = lerp(0.30, 0.35, Math.sin(t * Math.PI * 0.65));
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: pel,
          torsoLeanRad: lean,
          footTargetL: anchors.footL,
          footTargetR: anchors.footR,
          handBlend: t * 0.20,
        });
        contactManager.syncErrors(diag?.contacts);
        markSitOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 7. SeatContact (0.73 - 0.80): Buttocks make clean first contact with seat surface
      if (phaseName === "SeatContact") {
        const t = smoothstep(localT);
        const pel = new THREE.Vector3().lerpVectors(pelPreContact, anchors.pelvisSeated, t);
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: pel,
          torsoLeanRad: lerp(0.32, 0.24, t),
          footTargetL: anchors.footL,
          footTargetR: anchors.footR,
          handBlend: lerp(0.20, 0.40, t),
        });
        contactManager.syncErrors(diag?.contacts);
        markSitOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 8. LoadTransfer (0.80 - 0.88): Weight transfers smoothly from feet to buttocks on seat
      if (phaseName === "LoadTransfer") {
        const t = smoothstep(localT);
        const midLean = lerp(0.24, anchors.targetTorsoLeanRad, 0.45 * t);
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisSeated,
          torsoLeanRad: midLean,
          footTargetL: anchors.footL,
          footTargetR: anchors.footR,
          handBlend: lerp(0.40, 0.65, t),
        });
        contactManager.syncErrors(diag?.contacts);
        markSitOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 9. Settle (0.88 - 1.00): Upper body relaxes into backrest & hands settle onto thighs
      // Converges identically to sitSolver.solve(desc, { restTime: 0 })!
      const t = smoothstep(localT);
      const startSettleLean = lerp(0.24, anchors.targetTorsoLeanRad, 0.45);
      const curLean = lerp(startSettleLean, anchors.targetTorsoLeanRad, t);
      const diag = sitSolver.solve(desc, {
        pelvisWorldPos: anchors.pelvisSeated,
        torsoLeanRad: localT > 0.96 ? undefined : curLean,
        footTargetL: anchors.footL,
        footTargetR: anchors.footR,
        handBlend: lerp(0.65, 1.0, t),
      });
      contactManager.syncErrors(diag?.contacts);
      markSitOwnership();
      return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
    }

    // ---- 10-STATE STAND-UP ----
    if (state === "standing_up") {
      const p = progress;
      const { name: phaseName, localT } = locatePhase(STAND_UP_STATES, p);
      logState(phaseName);
      contactManager.updateForState("standing_up", phaseName, localT, desc);

      const markStandOwnership = () => {
        if (!bp) return;
        bp.recordWrite("root", "SitSolver");
        bp.recordWrite("pelvis", "SitSolver");
        bp.recordWrite("spine", "SitSolver");
        bp.recordWrite("legs", "SitSolver_2BoneLegIK");
        bp.recordWrite("arms", "SitSolver_2BoneArmIK");
      };

      // Scheme C: Natural Child Slide-Off / Hop-Down from high adult furniture (0.36-0.50 m seats)
      if (useClimbUp) {
        const startLean = anchors.targetTorsoLeanRad;
        // 1. Prepare (0.00 - 0.18): Lean slightly forward & place both hands on seat front edge
        if (p < 0.18) {
          const t = smoothstep(clamp(p / 0.18, 0, 1));
          const diag = sitSolver.solve(desc, {
            pelvisWorldPos: anchors.pelvisSeated,
            torsoLeanRad: lerp(startLean, 0.22, t),
            forceDangle: true,
            allowDangle: true,
            handBraceTargets: t > 0.35 ? handBraceTargets : undefined,
            handBlend: t > 0.35 ? smoothstep((t - 0.35) / 0.65) : lerp(1.0, 0.35, t / 0.35),
          });
          contactManager.syncErrors(diag?.contacts);
          markStandOwnership();
          return { state, phase: "Prepare", progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
        }

        // 2. SlideForward (0.18 - 0.44): Scoot buttocks forward ABOVE seat pan past the front lip while hands brace
        const slideClearY = Math.max(anchors.pelvisSeated.y + 0.028, desc.seatTopY + 0.115);
        const lipPel = new THREE.Vector3(
          desc.seatCenter.x + fx * (desc.seatFrontZ + 0.085),
          slideClearY,
          desc.seatCenter.z + fz * (desc.seatFrontZ + 0.085)
        );
        if (p < 0.44) {
          const t = smoothstep(clamp((p - 0.18) / 0.26, 0, 1));
          const pel = new THREE.Vector3().lerpVectors(anchors.pelvisSeated, lipPel, t);
          pel.y = Math.max(pel.y, slideClearY);
          const diag = sitSolver.solve(desc, {
            pelvisWorldPos: pel,
            torsoLeanRad: lerp(0.22, 0.30, t),
            forceDangle: true,
            allowDangle: true,
            handBraceTargets,
            handBlend: 1.0,
          });
          contactManager.syncErrors(diag?.contacts);
          markStandOwnership();
          return { state, phase: "SlideForward", progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
        }

        // 3. ControlledDrop (0.44 - 0.72): Clear front lip horizontally FIRST, then drop smoothly onto standing feet
        const crouchPel = anchors.pelvisStanding.clone();
        crouchPel.y -= 0.045;
        if (p < 0.72) {
          const t = smoothstep(clamp((p - 0.44) / 0.28, 0, 1));
          const xzT = smoothstep(clamp(t / 0.50, 0, 1));
          const yT = smoothstep(clamp((t - 0.28) / 0.72, 0, 1));
          const pel = new THREE.Vector3(
            lerp(lipPel.x, crouchPel.x, xzT),
            lerp(lipPel.y, crouchPel.y, yT),
            lerp(lipPel.z, crouchPel.z, xzT)
          );
          const touchedDown = t > 0.52;
          const diag = sitSolver.solve(desc, {
            pelvisWorldPos: pel,
            torsoLeanRad: lerp(0.30, 0.14, t),
            footTargetL: touchedDown ? anchors.stanceFootL : undefined,
            footTargetR: touchedDown ? anchors.stanceFootR : undefined,
            forceDangle: !touchedDown,
            allowDangle: !touchedDown,
            handBraceTargets: t < 0.55 ? handBraceTargets : undefined,
            handBlend: t < 0.55 ? lerp(1.0, 0.2, t / 0.55) : 0.0,
          });
          contactManager.syncErrors(diag?.contacts);
          markStandOwnership();
          return { state, phase: "ControlledDrop", progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
        }

        // 4. Stabilize (0.72 - 0.88): Extend knees smoothly from soft landing crouch to upright stance
        if (p < 0.88) {
          const t = smoothstep(clamp((p - 0.72) / 0.16, 0, 1));
          const pel = new THREE.Vector3().lerpVectors(crouchPel, anchors.pelvisStanding, t);
          const diag = sitSolver.solve(desc, {
            pelvisWorldPos: pel,
            torsoLeanRad: lerp(0.14, 0.01, t),
            footTargetL: anchors.stanceFootL,
            footTargetR: anchors.stanceFootR,
            handBlend: 0.0,
            allowDangle: false,
          });
          contactManager.syncErrors(diag?.contacts);
          markStandOwnership();
          return { state, phase: "Stabilize", progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
        }

        // 5. Standing / Locomotion (0.88 - 1.00): Upright ready posture -> L1 handoff
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisStanding,
          torsoLeanRad: 0.0,
          footTargetL: anchors.stanceFootL,
          footTargetR: anchors.stanceFootR,
          handBlend: 0.0,
          allowDangle: false,
        });
        contactManager.syncErrors(diag?.contacts);
        markStandOwnership();
        return { state, phase: p < 0.96 ? "Standing" : "Locomotion", progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // Tuck feet slightly back (~3.5 cm) under knees for real biomechanical push-off leverage
      const pushFootL = anchors.footL.clone().add(new THREE.Vector3(-fx * 0.035, 0, -fz * 0.035));
      pushFootL.y = desc.groundYFn(pushFootL.x, pushFootL.z);
      const pushFootR = anchors.footR.clone().add(new THREE.Vector3(-fx * 0.035, 0, -fz * 0.035));
      pushFootR.y = desc.groundYFn(pushFootR.x, pushFootR.z);

      const startLean = anchors.targetTorsoLeanRad;

      // 2. Prepare (0.00 - 0.08): Subtle anticipation, torso begins peeling off backrest
      if (phaseName === "Prepare") {
        const t = smoothstep(localT);
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisSeated,
          torsoLeanRad: lerp(startLean, startLean + 0.12, t),
          footTargetL: anchors.footL,
          footTargetR: anchors.footR,
          handBlend: 1.0,
        });
        contactManager.syncErrors(diag?.contacts);
        markStandOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 3. FootAdjustment (0.08 - 0.18): Tuck feet slightly back under knees into stable push-off support
      if (phaseName === "FootAdjustment") {
        const t = smoothstep(localT);
        const fL = new THREE.Vector3().lerpVectors(anchors.footL, pushFootL, t);
        fL.y = desc.groundYFn(fL.x, fL.z) + Math.sin(t * Math.PI) * 0.014;
        const fR = new THREE.Vector3().lerpVectors(anchors.footR, pushFootR, t);
        fR.y = desc.groundYFn(fR.x, fR.z) + Math.sin(t * Math.PI) * 0.012;
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisSeated,
          torsoLeanRad: lerp(startLean + 0.12, 0.14, t),
          footTargetL: fL,
          footTargetR: fR,
          handBlend: lerp(1.0, 0.85, t),
        });
        contactManager.syncErrors(diag?.contacts);
        markStandOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 4. ForwardLean (0.18 - 0.32): Torso hinges forward over knees (~22 deg)
      if (phaseName === "ForwardLean") {
        const t = smoothstep(localT);
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisSeated,
          torsoLeanRad: lerp(0.14, 0.38, t),
          footTargetL: pushFootL,
          footTargetR: pushFootR,
          handBlend: lerp(0.85, 0.55, t),
        });
        contactManager.syncErrors(diag?.contacts);
        markStandOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 5. WeightTransfer (0.32 - 0.44): CoM shifts forward over feet, buttocks unloading
      const pelWeightOverFeet = new THREE.Vector3(
        lerp(anchors.pelvisSeated.x, anchors.pelvisStanding.x, 0.32),
        anchors.pelvisSeated.y + 0.012,
        lerp(anchors.pelvisSeated.z, anchors.pelvisStanding.z, 0.32)
      );
      if (phaseName === "WeightTransfer") {
        const t = smoothstep(localT);
        const pel = new THREE.Vector3().lerpVectors(anchors.pelvisSeated, pelWeightOverFeet, t);
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: pel,
          torsoLeanRad: lerp(0.38, 0.40, t),
          footTargetL: pushFootL,
          footTargetR: pushFootR,
          handBlend: lerp(0.55, 0.25, t),
        });
        contactManager.syncErrors(diag?.contacts);
        markStandOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 6. SeatRelease (0.44 - 0.56): Buttocks & hands cleanly lift off seat/thighs
      const pelPostRelease = new THREE.Vector3(
        lerp(anchors.pelvisSeated.x, anchors.pelvisStanding.x, 0.62),
        lerp(anchors.pelvisSeated.y, anchors.pelvisStanding.y, 0.42),
        lerp(anchors.pelvisSeated.z, anchors.pelvisStanding.z, 0.62)
      );
      if (phaseName === "SeatRelease") {
        const t = smoothstep(localT);
        const pel = new THREE.Vector3().lerpVectors(pelWeightOverFeet, pelPostRelease, t);
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: pel,
          torsoLeanRad: lerp(0.40, 0.30, t),
          footTargetL: pushFootL,
          footTargetR: pushFootR,
          handBlend: lerp(0.25, 0.0, t),
        });
        contactManager.syncErrors(diag?.contacts);
        markStandOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 7. LegExtension (0.56 - 0.76): Hips & knees extend smoothly in coordination, torso rises upright
      if (phaseName === "LegExtension") {
        const t = smoothstep(localT);
        const pel = new THREE.Vector3().lerpVectors(pelPostRelease, anchors.pelvisStanding, t);
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: pel,
          torsoLeanRad: lerp(0.30, 0.06, t),
          footTargetL: pushFootL,
          footTargetR: pushFootR,
          handBlend: 0.0,
        });
        contactManager.syncErrors(diag?.contacts);
        markStandOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 8. Stabilize (0.76 - 0.88): Balance settle on both feet in neutral standing stance
      if (phaseName === "Stabilize") {
        const t = smoothstep(localT);
        const fL = new THREE.Vector3().lerpVectors(pushFootL, anchors.stanceFootL, t);
        fL.y = desc.groundYFn(fL.x, fL.z) + Math.sin(t * Math.PI) * 0.010;
        const fR = new THREE.Vector3().lerpVectors(pushFootR, anchors.stanceFootR, t);
        fR.y = desc.groundYFn(fR.x, fR.z) + Math.sin(t * Math.PI) * 0.008;
        const diag = sitSolver.solve(desc, {
          pelvisWorldPos: anchors.pelvisStanding,
          torsoLeanRad: lerp(0.06, 0.01, t),
          footTargetL: fL,
          footTargetR: fR,
          handBlend: 0.0,
        });
        contactManager.syncErrors(diag?.contacts);
        markStandOwnership();
        return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
      }

      // 9. Standing (0.88 - 0.96) & 10. Locomotion (0.96 - 1.00): Upright balanced ready posture -> L1 handoff
      const diag = sitSolver.solve(desc, {
        pelvisWorldPos: anchors.pelvisStanding,
        torsoLeanRad: 0.0,
        footTargetL: anchors.stanceFootL,
        footTargetR: anchors.stanceFootR,
        handBlend: 0.0,
      });
      contactManager.syncErrors(diag?.contacts);
      markStandOwnership();
      return { state, phase: phaseName, progress: p, pos: boy.position.clone(), yaw: desc.seatYaw };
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
    isStandingUp: () => state === "standing_up",
    isSittingDown: () => state === "sitting_down",
    isSeated: () => state === "seated",
    getBoneStage,
    getCurrentDesc: () => desc,
    getContactStates: () => contactManager.getSnapshot(),
    getStateHistory: () => stateHistory.slice(),
    getState: () => ({
      state,
      phase: getCurrentStageName(),
      progress,
      restTime,
      furnitureId: desc?.id || null,
      contactStates: contactManager.getSnapshot(),
      stateHistory: stateHistory.slice(),
    }),
    setManualStepping(on) { manualStepping = Boolean(on); },
    setProgress(newState, newProgress, newRestTime = 0) {
      if (newState) state = newState;
      if (typeof newProgress === "number") progress = clamp(newProgress, 0, 1);
      if (typeof newRestTime === "number") restTime = newRestTime;
    },
  };
}
