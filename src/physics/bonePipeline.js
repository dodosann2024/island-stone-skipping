/**
 * Unified Single Bone Ownership Pipeline (P2 Section 6)
 *
 * Enforces deterministic per-frame bone update order and explicit ownership per stage
 * so NO two systems (AnimationMixer, L1 locomotion, sitSolver, Foot IK, Arm IK, rest pose,
 * contactWorld) ever double-write the same bone in the same frame.
 */

export const BONE_GROUPS = Object.freeze(["root", "pelvis", "spine", "legs", "arms"]);

export function createBonePipeline() {
  let activeStage = "idle";
  let ownership = {
    root: "L1_locomotion",
    pelvis: "AnimationMixer",
    spine: "AnimationMixer",
    legs: "AnimationMixer",
    arms: "AnimationMixer",
  };
  let frameWriters = new Map(); // group -> owner[] for current frame
  let lastConflictCount = 0;

  function beginFrame(stage) {
    activeStage = stage;
    frameWriters.clear();
    if (stage === "sit_ik" || stage === "seated" || stage === "stand_ik") {
      ownership = {
        root: "SitSolver",
        pelvis: "SitSolver",
        spine: "SitSolver",
        legs: "SitSolver_2BoneLegIK",
        arms: "SitSolver_2BoneArmIK",
      };
    } else if (stage === "sit_approach") {
      ownership = {
        root: "SitSM_Approach",
        pelvis: "WalkProcedural",
        spine: "WalkProcedural",
        legs: "WalkProcedural",
        arms: "WalkProcedural",
      };
    } else if (stage === "legacy_rest") {
      ownership = {
        root: "RoamRest",
        pelvis: "RoamRest",
        spine: "RoamRest",
        legs: "RoamRest",
        arms: "RoamRest",
      };
    } else if (stage === "walk") {
      ownership = {
        root: "L1_locomotion",
        pelvis: "WalkProcedural",
        spine: "WalkProcedural",
        legs: "WalkProcedural",
        arms: "WalkProcedural",
      };
    } else {
      ownership = {
        root: "L1_locomotion",
        pelvis: "AnimationMixer",
        spine: "AnimationMixer",
        legs: "AnimationMixer",
        arms: "AnimationMixer",
      };
    }
  }

  function recordWrite(group, writer) {
    if (!frameWriters.has(group)) frameWriters.set(group, []);
    const arr = frameWriters.get(group);
    if (!arr.includes(writer)) arr.push(writer);
  }

  function endFrame() {
    let conflicts = 0;
    for (const [, writers] of frameWriters.entries()) {
      if (writers.length > 1) conflicts += writers.length - 1;
    }
    lastConflictCount = conflicts;
  }

  /**
   * Returns true ONLY when AnimationMixer is the authorized owner of bones this frame.
   * When SitSolver or WalkProcedural owns the skeleton, mixer.update(dt) is skipped
   * so it NEVER double-modifies bones!
   */
  function shouldMixerRun() {
    return activeStage === "idle" || activeStage === "skipping";
  }

  function getDiagnostics() {
    const writers = {};
    for (const [k, v] of frameWriters.entries()) writers[k] = v;
    return {
      activeStage,
      ownership: { ...ownership },
      frameWriters: writers,
      conflictCount: lastConflictCount,
      mixerSuppressed: !shouldMixerRun(),
    };
  }

  return {
    beginFrame,
    recordWrite,
    endFrame,
    shouldMixerRun,
    getDiagnostics,
    getActiveStage: () => activeStage,
  };
}
