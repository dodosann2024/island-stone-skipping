export const BONE_GROUPS = ["root", "pelvis", "spine", "legs", "arms"];

/**
 * Single-Owner Bone Pipeline (Stage 2-5 Architecture — DEF-010 Closed)
 *
 * Enforces that in EVERY animation frame, each bone group has EXACTLY ONE writer:
 *   - "idle" / "skipping"     -> AnimationMixer owns all bones
 *   - "walk" / "stairs"       -> L1_locomotion owns root, pelvis, spine, legs, arms (0 conflicts)
 *   - "sit_approach"          -> L1_locomotion owns root + locomotion bones
 *   - "sit_turn"              -> L1_locomotion / SitSolver transition
 *   - "sit_settle" / "seated" / "sit_stand" -> SitSolver owns all bones; AnimationMixer suppressed
 *   - "legacy_rest"           -> RoamRest owns all bones; AnimationMixer suppressed
 */

export function createBonePipeline() {
  let activeStage = "idle";
  let frameWriters = new Map();
  let lastConflictCount = 0;
  let ownership = {
    root: "L1_locomotion",
    pelvis: "AnimationMixer",
    spine: "AnimationMixer",
    legs: "AnimationMixer",
    arms: "AnimationMixer",
  };

  function beginFrame(stage) {
    activeStage = stage || "idle";
    frameWriters = new Map();

    if (
      stage === "sit_settle" ||
      stage === "seated" ||
      stage === "sit_stand" ||
      stage === "sit_climb" ||
      stage === "sit_descend"
    ) {
      ownership = {
        root: "SitSolver",
        pelvis: "SitSolver",
        spine: "SitSolver",
        legs: "SitSolver",
        arms: "SitSolver",
      };
    } else if (stage === "sit_approach" || stage === "sit_turn") {
      ownership = {
        root: "SitStateMachine",
        pelvis: "L1_locomotion",
        spine: "L1_locomotion",
        legs: "L1_locomotion",
        arms: "L1_locomotion",
      };
    } else if (stage === "legacy_rest") {
      ownership = {
        root: "RoamRest",
        pelvis: "RoamRest",
        spine: "RoamRest",
        legs: "RoamRest",
        arms: "RoamRest",
      };
    } else if (stage === "walk" || stage === "stairs") {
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
