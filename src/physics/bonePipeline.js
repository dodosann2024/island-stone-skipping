export const BONE_GROUPS = ["root", "pelvis", "spine", "legs", "arms"];

const SEATED_OR_LYING_STAGES = new Set([
  "sit_ik",
  "sit_settle",
  "seated",
  "stand_ik",
  "sit_stand",
  "sit_climb",
  "sit_descend",
  "legacy_rest",
]);

/**
 * Single-Owner Bone Pipeline + Runtime Ownership Assertions (Stage 2-5 + Step 7 Governance)
 *
 * Enforces that in EVERY simulation frame, each bone group has EXACTLY ONE writer and
 * illegal cross-system overwrites are detected at runtime:
 *   - "idle" / "skipping"     -> AnimationMixer owns all bones
 *   - "walk" / "stairs"       -> L1_locomotion owns root, pelvis, spine, legs, arms
 *   - "sit_approach" / "sit_turn" -> SitStateMachine (root) + L1_locomotion (limbs)
 *   - "sit_ik" / "sit_settle" / "seated" / "stand_ik" / "sit_stand" -> SitSolver owns all bones
 *   - "legacy_rest"           -> RoamRest owns all bones (bed lie & beach lounger)
 */

export function createBonePipeline() {
  let activeStage = "idle";
  let prevStage = "idle";
  let frameWriters = new Map();
  let lastConflictCount = 0;
  let boneOwnershipViolations = 0;
  const violationLog = [];
  let ownership = {
    root: "L1_locomotion",
    pelvis: "AnimationMixer",
    spine: "AnimationMixer",
    legs: "AnimationMixer",
    arms: "AnimationMixer",
  };

  function recordViolation(kind, detail) {
    boneOwnershipViolations += 1;
    if (violationLog.length < 50) {
      violationLog.push({ kind, stage: activeStage, prevStage, detail });
    }
  }

  function assertValidActionOwnership(stage, writer) {
    // 1. Idle AnimationMixer MUST NEVER overwrite seated/lying bones
    if (SEATED_OR_LYING_STAGES.has(stage) && writer === "AnimationMixer") {
      recordViolation("idle_overwrote_rest_pose", `AnimationMixer wrote during stage "${stage}"`);
      return false;
    }
    // 2. Walk IK MUST NEVER overwrite seated/lying bones
    if (
      SEATED_OR_LYING_STAGES.has(stage) &&
      (writer === "L1_locomotion" || writer === "WalkProcedural")
    ) {
      recordViolation("walk_ik_overwrote_rest_pose", `${writer} wrote during stage "${stage}"`);
      return false;
    }
    return true;
  }

  function assertSingleBoneOwner(group, writer) {
    if (!frameWriters.has(group)) frameWriters.set(group, []);
    const arr = frameWriters.get(group);
    if (arr.length > 0 && !arr.includes(writer)) {
      recordViolation("multi_writer_same_bone", `group "${group}" written by [${arr.join(", ")}] and "${writer}"`);
      arr.push(writer);
      return false;
    }
    if (!arr.includes(writer)) arr.push(writer);
    return true;
  }

  function beginFrame(stage) {
    const nextStage = stage || "idle";
    // Detect entering a seated IK action directly from legacy_rest without exiting first
    if (prevStage === "legacy_rest" && (nextStage === "sit_ik" || nextStage === "seated")) {
      recordViolation("illegal_action_handoff", `direct jump "${prevStage}" -> "${nextStage}" without exit`);
    }
    prevStage = activeStage;
    activeStage = nextStage;
    frameWriters = new Map();

    if (
      nextStage === "sit_ik" ||
      nextStage === "sit_settle" ||
      nextStage === "seated" ||
      nextStage === "stand_ik" ||
      nextStage === "sit_stand" ||
      nextStage === "sit_climb" ||
      nextStage === "sit_descend"
    ) {
      ownership = {
        root: "SitSolver",
        pelvis: "SitSolver",
        spine: "SitSolver",
        legs: "SitSolver",
        arms: "SitSolver",
      };
    } else if (nextStage === "sit_approach" || nextStage === "sit_turn") {
      ownership = {
        root: "SitStateMachine",
        pelvis: "L1_locomotion",
        spine: "L1_locomotion",
        legs: "L1_locomotion",
        arms: "L1_locomotion",
      };
    } else if (nextStage === "legacy_rest") {
      ownership = {
        root: "RoamRest",
        pelvis: "RoamRest",
        spine: "RoamRest",
        legs: "RoamRest",
        arms: "RoamRest",
      };
    } else if (nextStage === "walk" || nextStage === "stairs") {
      ownership = {
        root: "L1_locomotion",
        pelvis: "L1_locomotion",
        spine: "L1_locomotion",
        legs: "L1_locomotion",
        arms: "L1_locomotion",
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
    assertValidActionOwnership(activeStage, writer);
    assertSingleBoneOwner(group, writer);
  }

  function endFrame() {
    let conflicts = 0;
    for (const [, writers] of frameWriters.entries()) {
      if (writers.length > 1) conflicts += writers.length - 1;
    }
    lastConflictCount = conflicts;
  }

  function shouldMixerRun() {
    return activeStage === "idle" || activeStage === "skipping";
  }

  function resetViolations() {
    boneOwnershipViolations = 0;
    violationLog.length = 0;
    lastConflictCount = 0;
  }

  function getDiagnostics() {
    const writers = {};
    for (const [k, v] of frameWriters.entries()) writers[k] = v;
    return {
      activeStage,
      ownership: { ...ownership },
      frameWriters: writers,
      conflictCount: lastConflictCount,
      boneOwnershipViolations,
      violationLog: violationLog.slice(),
      mixerSuppressed: !shouldMixerRun(),
    };
  }

  return {
    beginFrame,
    recordWrite,
    assertSingleBoneOwner,
    assertValidActionOwnership,
    endFrame,
    shouldMixerRun,
    resetViolations,
    getDiagnostics,
    getActiveStage: () => activeStage,
  };
}
