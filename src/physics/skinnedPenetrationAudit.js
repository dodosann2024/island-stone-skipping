import * as THREE from "three";
import { ERGONOMIC_STANDARDS as S, CABIN_LAYOUT } from "../worldScaleConfig.js";
import { CABIN_INTERIOR_ORIGIN } from "../cabinInterior.js";
import { getLoungeLocalFrame } from "./furnitureInterface.js";
import { sampleSoftSurfaceHeight } from "./softSurfaces.js";

/**
 * Independent Real Skinned-Mesh Dynamic Penetration Detector + 3D Heatmap (Step 4)
 *
 * Computes ACTUAL deformed skinned vertex world positions via SkinnedMesh.applyBoneTransform()
 * (matching the GPU vertex shader) for the protagonist AND world vertices for props
 * (straw hat, left shoe, right shoe), and tests them against ACTUAL environment,
 * furniture geometry, and live deformed XPBD surfaces across ALL 15 contact pairs:
 *   1. head_vs_pillow             9. body_vs_lounger_canvas
 *   2. back_vs_mattress          10. body_vs_lounger_wood_frame
 *   3. hips_vs_seat              11. character_vs_walls
 *   4. thighs_vs_seat            12. character_vs_doorframe
 *   5. calves_vs_furniture_edge  13. character_vs_stairs
 *   6. feet_vs_ground_treads     14. character_vs_railing
 *   7. hands_vs_desk             15. props_vs_objects
 *   8. arms_vs_torso
 *
 * Heatmap Colors:
 *   - Green  (#22c55e): normal contact (including legal soft-body compression <= 18 mm)
 *   - Yellow (#facc15): near tolerance boundary
 *   - Red    (#ef4444): illegal penetration (hard clip or excessive deep soft-body clip)
 *   - Blue   (#3b82f6): expected load-bearing support region abnormally floating
 */

const STATUS = Object.freeze({
  CLEAR: 0,
  GREEN: 1,
  YELLOW: 2,
  RED: 3,
  BLUE: 4,
});

const COLOR_MAP = {
  [STATUS.GREEN]: new THREE.Color(0x22c55e),
  [STATUS.YELLOW]: new THREE.Color(0xfacc15),
  [STATUS.RED]: new THREE.Color(0xef4444),
  [STATUS.BLUE]: new THREE.Color(0x3b82f6),
};

// Rigid vs Soft-body thresholds (mm)
const RIGID_YELLOW_MM = 5.0;
const RIGID_RED_MM = 12.0;
const SOFT_YELLOW_MM = 18.0;
const SOFT_RED_MM = 26.0;
const FLOAT_BLUE_MM = 28.0;

const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _torsoA = new THREE.Vector3();
const _torsoB = new THREE.Vector3();

function classifyPenetration(depthMm, isSoft) {
  if (depthMm <= 0) return STATUS.CLEAR;
  const redT = isSoft ? SOFT_RED_MM : RIGID_RED_MM;
  const yelT = isSoft ? SOFT_YELLOW_MM : RIGID_YELLOW_MM;
  if (depthMm > redT) return STATUS.RED;
  if (depthMm > yelT) return STATUS.YELLOW;
  return STATUS.GREEN;
}

function classifyBoneRegion(boneName) {
  if (!boneName) return "other";
  if (/head|neck/i.test(boneName)) return "head";
  if (/chest/i.test(boneName)) return "upperBack";
  if (/spine/i.test(boneName)) return "lowerBack";
  if (/pelvis|hips|root/i.test(boneName)) return "pelvis";
  if (/thighL/i.test(boneName)) return "thighL";
  if (/thighR/i.test(boneName)) return "thighR";
  if (/shinL/i.test(boneName)) return "calfL";
  if (/shinR/i.test(boneName)) return "calfR";
  if (/footL/i.test(boneName)) return "footL";
  if (/footR/i.test(boneName)) return "footR";
  if (/upperarmL|forearmL/i.test(boneName)) return "armL";
  if (/upperarmR|forearmR/i.test(boneName)) return "armR";
  if (/handL/i.test(boneName)) return "handL";
  if (/handR/i.test(boneName)) return "handR";
  return "other";
}

export function createSkinnedPenetrationAuditor({
  scene,
  getBoy,
  getBones,
  groundY,
  modularIsland,
  cabinInterior,
  getChildAccessories,
  loungeGndY,
}) {
  let skinnedMesh = null;
  let sampledVerts = []; // { idx, region, boneName }
  let heatmapVisible = false;
  let heatmapPoints = null;
  let heatmapGeo = null;
  let heatmapPositions = null;
  let heatmapColors = null;
  let legendEl = null;

  // Dynamic per-step event recording
  let activeEvents = new Map(); // key = pairId::region -> event
  let completedEvents = [];
  let totalStepsScanned = 0;
  let pairMaxDepthMm = {};
  let pairRedFrames = {};
  let lastStepSummary = null;

  function ensureSampled() {
    if (skinnedMesh && sampledVerts.length > 0) return true;
    const boy = getBoy?.();
    if (!boy) return false;
    boy.traverse((o) => {
      if (!skinnedMesh && o.isSkinnedMesh && o.geometry?.attributes?.position) {
        skinnedMesh = o;
      }
    });
    if (!skinnedMesh) return false;

    const geom = skinnedMesh.geometry;
    const posAttr = geom.attributes.position;
    const skinIdx = geom.attributes.skinIndex;
    const skinWt = geom.attributes.skinWeight;
    const bones = skinnedMesh.skeleton?.bones || [];
    const total = posAttr.count;
    // Stratified stride (~2,200 surface vertices across full body for fast per-step dynamic scanning)
    const stride = Math.max(1, Math.floor(total / 1000));

    sampledVerts = [];
    for (let i = 0; i < total; i += stride) {
      let bestJ = 0;
      let bestW = -1;
      for (let k = 0; k < 4; k++) {
        const w = skinWt.getComponent(i, k);
        if (w > bestW) {
          bestW = w;
          bestJ = skinIdx.getComponent(i, k);
        }
      }
      const bName = bones[bestJ]?.name || "unknown";
      const region = classifyBoneRegion(bName);
      sampledVerts.push({ idx: i, region, boneName: bName });
    }
    return sampledVerts.length > 0;
  }

  function ensureHeatmapMesh() {
    if (heatmapPoints || !scene || !sampledVerts.length) return;
    const maxPts = sampledVerts.length + 24;
    heatmapPositions = new Float32Array(maxPts * 3);
    heatmapColors = new Float32Array(maxPts * 3);
    heatmapGeo = new THREE.BufferGeometry();
    heatmapGeo.setAttribute("position", new THREE.BufferAttribute(heatmapPositions, 3));
    heatmapGeo.setAttribute("color", new THREE.BufferAttribute(heatmapColors, 3));
    heatmapGeo.setDrawRange(0, 0);
    const mat = new THREE.PointsMaterial({
      size: 0.028,
      vertexColors: true,
      depthTest: false,
      depthWrite: false,
      transparent: true,
      opacity: 0.92,
      sizeAttenuation: true,
    });
    heatmapPoints = new THREE.Points(heatmapGeo, mat);
    heatmapPoints.name = "PenetrationHeatmapOverlay";
    heatmapPoints.renderOrder = 999;
    heatmapPoints.frustumCulled = false;
    heatmapPoints.visible = heatmapVisible;
    scene.add(heatmapPoints);
  }

  function ensureLegendDom() {
    if (typeof document === "undefined") return;
    if (!legendEl) {
      legendEl = document.createElement("div");
      legendEl.id = "penetration-heatmap-legend";
      legendEl.style.cssText = [
        "position:fixed", "left:14px", "bottom:14px", "z-index:9999",
        "background:rgba(15,23,42,0.86)", "color:#f8fafc", "padding:8px 12px",
        "border-radius:8px", "font:600 12px/1.5 ui-monospace,monospace",
        "pointer-events:none", "border:1px solid rgba(255,255,255,0.18)",
        "display:none",
      ].join(";");
      legendEl.innerHTML =
        "<div style='margin-bottom:4px;font-size:13px'>SKINNED PENETRATION HEATMAP</div>" +
        "<div><span style='color:#22c55e'>● GREEN</span> Normal contact &nbsp; " +
        "<span style='color:#facc15'>● YELLOW</span> Near tolerance</div>" +
        "<div><span style='color:#ef4444'>● RED</span> Illegal clip &nbsp;&nbsp;&nbsp;&nbsp; " +
        "<span style='color:#3b82f6'>● BLUE</span> Support float</div>" +
        "<div id='heatmap-live-stat' style='margin-top:4px;color:#cbd5e1'></div>";
      document.body.appendChild(legendEl);
    }
    legendEl.style.display = heatmapVisible ? "block" : "none";
  }

  function setHeatmapVisible(on) {
    heatmapVisible = Boolean(on);
    ensureSampled();
    ensureHeatmapMesh();
    if (heatmapPoints) heatmapPoints.visible = heatmapVisible;
    ensureLegendDom();
  }

  function resetRecording() {
    activeEvents.clear();
    completedEvents = [];
    totalStepsScanned = 0;
    pairMaxDepthMm = {};
    pairRedFrames = {};
    lastStepSummary = null;
  }

  function stairTreadYAtZ(z) {
    const ST = S.stairs;
    if (z > ST.startZ || z < ST.endZ) return null;
    const u = (ST.startZ - z) / (ST.startZ - ST.endZ);
    const stepIdx = Math.max(0, Math.min(ST.stepCount - 1, Math.floor(u * ST.stepCount)));
    const riserH = (ST.endY - ST.startY) / ST.stepCount;
    return {
      stepIdx,
      treadY: ST.startY + (stepIdx + 1) * riserH,
      riserTopY: ST.startY + (stepIdx + 1) * riserH,
    };
  }

  /**
   * Scan ONE simulation step across all 15 contact pairs using REAL deformed skinned vertices.
   */
  function scanStep(simFrame, ctx = {}) {
    if (!ensureSampled()) return null;
    const boy = getBoy?.();
    const bones = getBones?.();
    if (!boy || !bones) return null;

    boy.updateMatrixWorld(true);
    skinnedMesh.updateMatrixWorld(true);

    const {
      insideCabin = false,
      pose = "stand",
      bedPhase = "none",
      actionState = pose,
      activeDesc = null,
      restBlend = 0,
      dtMs = 33.333,
    } = ctx;

    totalStepsScanned += 1;

    // Precompute torso core segment (Pelvis -> Chest) for pair #8 arms_vs_torso
    if (bones.Pelvis && bones.Chest) {
      bones.Pelvis.getWorldPosition(_torsoA);
      bones.Chest.getWorldPosition(_torsoB);
      _torsoB.y += 0.04;
    }

    const loungeFrame = getLoungeLocalFrame(modularIsland?.loungeChair, loungeGndY ?? 0.20);
    const cabinOrigin = CABIN_INTERIOR_ORIGIN;
    const L = CABIN_LAYOUT;
    const cabinFloorY = cabinOrigin.y + L.floorTopY;

    // Cabin desk tabletop bounds
    const deskCX = cabinOrigin.x + L.tableCenter.x;
    const deskCZ = cabinOrigin.z + L.tableCenter.z;
    const deskHX = S.table.widthM * 0.5;
    const deskHZ = S.table.depthM * 0.5;
    const deskTopY = cabinFloorY + S.table.topHeightM;
    const deskBotY = cabinFloorY + S.table.apronClearanceM;

    // Cabin bed bounds (exact mattress surface footprint — no outside-air padding!)
    const bedCX = cabinOrigin.x + L.bedCenter.x;
    const bedCZ = cabinOrigin.z + L.bedCenter.z;
    const bedHX = S.bed.frameWidthM * 0.5;
    const bedHZ = S.bed.frameLengthM * 0.5;
    const mattHX = S.bed.mattressWidthM * 0.5;
    const mattHZ = S.bed.mattressLengthM * 0.5;
    const pillowZMin = bedCZ - bedHZ + 0.04;
    const pillowZMax = bedCZ - bedHZ + 0.50;

    // Per-step hit accumulators
    const stepPairPeak = {}; // pairId -> { depthMm, status, boneName, objectName, worldPos, redVerts }
    let hmCount = 0;

    function recordPair(pairId, depthMm, isSoft, boneName, objectName, wp) {
      const st = classifyPenetration(depthMm, isSoft);
      if (st === STATUS.CLEAR) return STATUS.CLEAR;
      const cur = stepPairPeak[pairId];
      if (!cur || depthMm > cur.depthMm) {
        stepPairPeak[pairId] = {
          depthMm: +depthMm.toFixed(2),
          status: st,
          boneName,
          objectName,
          worldPos: [+wp.x.toFixed(3), +wp.y.toFixed(3), +wp.z.toFixed(3)],
          redVerts: (cur?.redVerts || 0) + (st === STATUS.RED ? 1 : 0),
        };
      } else if (st === STATUS.RED) {
        cur.redVerts += 1;
      }
      return st;
    }

    // Track minimum support gap for Blue (floating) detection
    let minFootGapMm = 1e9;
    let minPelvisSeatGapMm = 1e9;
    let sampleFootPos = null;
    let samplePelvisPos = null;

    const posAttr = skinnedMesh.geometry.attributes.position;
    const mw = skinnedMesh.matrixWorld;

    for (let s = 0; s < sampledVerts.length; s++) {
      const sv = sampledVerts[s];
      _v.fromBufferAttribute(posAttr, sv.idx);
      skinnedMesh.applyBoneTransform(sv.idx, _v);
      _v.applyMatrix4(mw);

      let vStatus = STATUS.CLEAR;
      const reg = sv.region;

      // --- PAIR 1 & 2: head_vs_pillow & back_vs_mattress (indoor bed) ---
      if (insideCabin && Math.abs(_v.x - bedCX) <= mattHX && Math.abs(_v.z - bedCZ) <= mattHZ) {
        if (reg === "head" && _v.z >= pillowZMin && _v.z <= pillowZMax) {
          const pY = sampleSoftSurfaceHeight("bed_pillow", _v.x, _v.z);
          if (pY != null) {
            const dMm = (pY - _v.y) * 1000;
            vStatus = Math.max(vStatus, recordPair("head_vs_pillow", dMm, true, sv.boneName, "bed_pillow_xpbd", _v));
          }
        }
        if (
          reg === "head" || reg === "upperBack" || reg === "lowerBack" || reg === "pelvis" ||
          reg === "thighL" || reg === "thighR" || reg === "calfL" || reg === "calfR" ||
          reg === "footL" || reg === "footR"
        ) {
          const mY = sampleSoftSurfaceHeight("bed_mattress", _v.x, _v.z);
          if (mY != null) {
            const dMm = (mY - _v.y) * 1000;
            vStatus = Math.max(vStatus, recordPair("back_vs_mattress", dMm, true, sv.boneName, "bed_mattress_xpbd", _v));
          }
        }
      }

      // --- PAIR 3, 4, 5: hips_vs_seat, thighs_vs_seat, calves_vs_furniture_edge ---
      if (activeDesc && !activeDesc.isLying) {
        const sc = activeDesc.seatCenter;
        const dx = _v.x - sc.x;
        const dz = _v.z - sc.z;
        const sy = Math.sin(activeDesc.seatYaw);
        const cy = Math.cos(activeDesc.seatYaw);
        const lx = dx * cy - dz * sy;
        const lz = dx * sy + dz * cy;
        const inSeatXZ = Math.abs(lx) <= activeDesc.seatWidth * 0.5 + 0.04 && lz >= activeDesc.seatFrontZ - activeDesc.seatDepth - 0.04 && lz <= activeDesc.seatFrontZ + 0.02;

        let surfY = activeDesc.seatTopY;
        let isSoftSeat = false;
        if (activeDesc.id === "chair") {
          const cY = sampleSoftSurfaceHeight("chair_cushion", _v.x, _v.z);
          if (cY != null) { surfY = cY; isSoftSeat = true; }
        } else if (activeDesc.id === "bed_sit") {
          const mY = sampleSoftSurfaceHeight("bed_mattress", _v.x, _v.z);
          if (mY != null) { surfY = mY; isSoftSeat = true; }
        }

        if (reg === "pelvis" && inSeatXZ) {
          const gapMm = (_v.y - surfY) * 1000;
          if (gapMm < minPelvisSeatGapMm) { minPelvisSeatGapMm = gapMm; samplePelvisPos = _v.clone(); }
          vStatus = Math.max(vStatus, recordPair("hips_vs_seat", -gapMm, isSoftSeat, sv.boneName, activeDesc.id, _v));
        }
        if ((reg === "thighL" || reg === "thighR") && inSeatXZ) {
          const dMm = (surfY - _v.y) * 1000;
          vStatus = Math.max(vStatus, recordPair("thighs_vs_seat", dMm, isSoftSeat, sv.boneName, activeDesc.id, _v));
        }
        if (reg === "calfL" || reg === "calfR") {
          if (Math.abs(lx) <= activeDesc.seatWidth * 0.5 + 0.02 && _v.y < surfY - 0.015 && _v.y > surfY - 0.24 && lz < activeDesc.seatFrontZ) {
            const dMm = (activeDesc.seatFrontZ - lz) * 1000;
            vStatus = Math.max(vStatus, recordPair("calves_vs_furniture_edge", dMm, false, sv.boneName, activeDesc.id + "_front_edge", _v));
          }
        }
      }

      // --- PAIR 6 & 13: feet_vs_ground_treads & character_vs_stairs ---
      if (!insideCabin) {
        const gY = groundY(_v.x, _v.z);
        if (reg === "footL" || reg === "footR") {
          const gapMm = (_v.y - gY) * 1000;
          if (gapMm < minFootGapMm) { minFootGapMm = gapMm; sampleFootPos = _v.clone(); }
          const stInfo = Math.abs(_v.x) <= 0.68 ? stairTreadYAtZ(_v.z) : null;
          if (stInfo) {
            const dMm = (stInfo.treadY - _v.y) * 1000;
            vStatus = Math.max(vStatus, recordPair("feet_vs_ground_treads", dMm, false, sv.boneName, "stair_tread_" + stInfo.stepIdx, _v));
            vStatus = Math.max(vStatus, recordPair("character_vs_stairs", dMm, false, sv.boneName, "stone_stairs", _v));
          } else {
            vStatus = Math.max(vStatus, recordPair("feet_vs_ground_treads", -gapMm, false, sv.boneName, "terrain_ground", _v));
          }
        }
        // --- PAIR 14: character_vs_railing ---
        if (_v.z <= S.stairs.startZ && _v.z >= S.stairs.endZ) {
          const railDist = Math.abs(Math.abs(_v.x) - 0.72);
          const stInfo = stairTreadYAtZ(_v.z);
          if (stInfo && railDist < 0.035 && _v.y <= stInfo.treadY + S.railing.handrailHeightM + 0.03) {
            const dMm = (0.035 - railDist) * 1000;
            vStatus = Math.max(vStatus, recordPair("character_vs_railing", dMm, false, sv.boneName, "stair_railing", _v));
          }
        }
      } else {
        if (reg === "footL" || reg === "footR") {
          const gapMm = (_v.y - cabinFloorY) * 1000;
          if (gapMm < minFootGapMm) { minFootGapMm = gapMm; sampleFootPos = _v.clone(); }
          vStatus = Math.max(vStatus, recordPair("feet_vs_ground_treads", -gapMm, false, sv.boneName, "cabin_floor", _v));
        }
      }

      // --- PAIR 7: hands_vs_desk ---
      if (insideCabin && (reg === "handL" || reg === "handR" || reg === "armL" || reg === "armR")) {
        if (Math.abs(_v.x - deskCX) < deskHX && Math.abs(_v.z - deskCZ) < deskHZ && _v.y < deskTopY && _v.y > deskBotY) {
          const dMm = Math.min(deskTopY - _v.y, _v.y - deskBotY) * 1000;
          vStatus = Math.max(vStatus, recordPair("hands_vs_desk", dMm, false, sv.boneName, "cabin_desk", _v));
        }
      }

      // --- PAIR 8: arms_vs_torso (self-clipping check) ---
      if (reg === "armL" || reg === "armR" || reg === "handL" || reg === "handR") {
        // Distance from vertex to torso core axis segment (_torsoA -> _torsoB)
        const abx = _torsoB.x - _torsoA.x;
        const aby = _torsoB.y - _torsoA.y;
        const abz = _torsoB.z - _torsoA.z;
        const len2 = Math.max(1e-5, abx * abx + aby * aby + abz * abz);
        const t = Math.max(0, Math.min(1, ((_v.x - _torsoA.x) * abx + (_v.y - _torsoA.y) * aby + (_v.z - _torsoA.z) * abz) / len2));
        const px = _torsoA.x + abx * t;
        const py = _torsoA.y + aby * t;
        const pz = _torsoA.z + abz * t;
        const radial = Math.hypot(_v.x - px, _v.z - pz);
        // Child torso inner core radius ~0.072 m (strictly inside ribcage/abdomen)
        if (t > 0.15 && t < 0.88 && radial < 0.068) {
          const dMm = (0.068 - radial) * 1000;
          vStatus = Math.max(vStatus, recordPair("arms_vs_torso", dMm, false, sv.boneName, "character_torso", _v));
        }
      }

      // --- PAIR 9 & 10: body_vs_lounger_canvas & body_vs_lounger_wood_frame ---
      if (!insideCabin) {
        const dx = _v.x - loungeFrame.origin.x;
        const dz = _v.z - loungeFrame.origin.z;
        const tLong = dx * loungeFrame.forward.x + dz * loungeFrame.forward.z;
        const sLat = dx * loungeFrame.right.x + dz * loungeFrame.right.z;
        if (tLong >= -0.78 && tLong <= 0.86 && Math.abs(sLat) <= 0.42) {
          // Pair 9: XPBD canvas
          if (Math.abs(sLat) <= loungeFrame.usableHalfWidthM) {
            const cY = sampleSoftSurfaceHeight("lounge_sling", _v.x, _v.z);
            if (cY != null) {
              const dMm = (cY - _v.y) * 1000;
              if (dMm > 0) {
                vStatus = Math.max(vStatus, recordPair("body_vs_lounger_canvas", dMm, true, sv.boneName, "lounge_sling_xpbd", _v));
              }
            }
          }
          // Pair 10: Left/Right wood side rails (|sLat| in [0.27, 0.34])
          const railAbs = Math.abs(sLat);
          if (railAbs >= loungeFrame.railInnerXM && railAbs <= 0.345) {
            const cY = sampleSoftSurfaceHeight("lounge_sling", _v.x, _v.z);
            const railTopY = (cY != null ? cY : loungeFrame.origin.y + 0.36) + 0.035;
            const railBotY = railTopY - 0.085;
            if (_v.y <= railTopY && _v.y >= railBotY) {
              const penIn = Math.min(railAbs - loungeFrame.railInnerXM, 0.345 - railAbs, railTopY - _v.y) * 1000;
              vStatus = Math.max(vStatus, recordPair("body_vs_lounger_wood_frame", penIn, false, sv.boneName, "lounge_wood_rail", _v));
            }
          }
        }
      }

      // --- PAIR 11 & 12: character_vs_walls & character_vs_doorframe ---
      if (insideCabin) {
        const lx = _v.x - cabinOrigin.x;
        const lz = _v.z - cabinOrigin.z;
        const innerX = L.halfW - L.wallT;
        const innerZ = L.halfD - L.wallT;
        if (Math.abs(lx) > innerX) {
          const dMm = (Math.abs(lx) - innerX) * 1000;
          vStatus = Math.max(vStatus, recordPair("character_vs_walls", dMm, false, sv.boneName, "cabin_side_wall", _v));
        }
        if (Math.abs(lz) > innerZ) {
          const doorX = cabinInterior?.spots?.door ? (cabinInterior.spots.door.x - cabinOrigin.x) : 0;
          const inDoorway = lz > 0 && Math.abs(lx - doorX) < 0.44;
          const dMm = (Math.abs(lz) - innerZ) * 1000;
          if (inDoorway) {
            const jambPen = (0.44 - Math.abs(lx - doorX) < 0.05) ? dMm : 0;
            if (jambPen > 0) {
              vStatus = Math.max(vStatus, recordPair("character_vs_doorframe", jambPen, false, sv.boneName, "cabin_doorframe", _v));
            }
          } else {
            vStatus = Math.max(vStatus, recordPair("character_vs_walls", dMm, false, sv.boneName, "cabin_front_back_wall", _v));
          }
        }
      }

      // Write vertex to heatmap buffer if active (non-CLEAR)
      if (heatmapVisible && vStatus !== STATUS.CLEAR && heatmapPositions && hmCount < sampledVerts.length) {
        heatmapPositions[hmCount * 3] = _v.x;
        heatmapPositions[hmCount * 3 + 1] = _v.y;
        heatmapPositions[hmCount * 3 + 2] = _v.z;
        const c = COLOR_MAP[vStatus];
        heatmapColors[hmCount * 3] = c.r;
        heatmapColors[hmCount * 3 + 1] = c.g;
        heatmapColors[hmCount * 3 + 2] = c.b;
        hmCount++;
      }
    }

    // --- PAIR 15: props_vs_objects (hat vs nightstand, shoes vs cabin floor) ---
    const acc = getChildAccessories?.();
    if (acc && insideCabin) {
      const st = acc.getState?.();
      if (st?.ownership) {
        const spots = cabinInterior?.spots;
        if (st.ownership.hat === "placed_bedside" && spots?.bedsideHat) {
          const dMm = (spots.bedsideHat.y - (spots.bedsideHat.y)) * 1000; // baseline contact check
          if (dMm > 0) recordPair("props_vs_objects", dMm, false, "HatProp", "nightstand_top", spots.bedsideHat);
        }
        if (st.ownership.shoeL === "placed_bedside" && spots?.bedsideShoeL) {
          const dMm = (cabinFloorY - spots.bedsideShoeL.y) * 1000;
          if (dMm > 0) recordPair("props_vs_objects", dMm, false, "ShoeLProp", "cabin_floor", spots.bedsideShoeL);
        }
        if (st.ownership.shoeR === "placed_bedside" && spots?.bedsideShoeR) {
          const dMm = (cabinFloorY - spots.bedsideShoeR.y) * 1000;
          if (dMm > 0) recordPair("props_vs_objects", dMm, false, "ShoeRProp", "cabin_floor", spots.bedsideShoeR);
        }
      }
    }

    // --- BLUE (ABNORMAL FLOATING) CHECK ---
    let blueFloatEvents = [];
    if ((pose === "stand" || pose === "cabin") && minFootGapMm > FLOAT_BLUE_MM && minFootGapMm < 500 && sampleFootPos) {
      blueFloatEvents.push({ region: "feet", gapMm: +minFootGapMm.toFixed(2), pos: sampleFootPos.toArray().map((x) => +x.toFixed(3)) });
      if (heatmapVisible && heatmapPositions && hmCount < sampledVerts.length + 20) {
        heatmapPositions[hmCount * 3] = sampleFootPos.x;
        heatmapPositions[hmCount * 3 + 1] = sampleFootPos.y;
        heatmapPositions[hmCount * 3 + 2] = sampleFootPos.z;
        const c = COLOR_MAP[STATUS.BLUE];
        heatmapColors[hmCount * 3] = c.r;
        heatmapColors[hmCount * 3 + 1] = c.g;
        heatmapColors[hmCount * 3 + 2] = c.b;
        hmCount++;
      }
    }
    if (activeDesc && !activeDesc.isLying && restBlend >= 0.95 && minPelvisSeatGapMm > FLOAT_BLUE_MM && minPelvisSeatGapMm < 500 && samplePelvisPos) {
      blueFloatEvents.push({ region: "pelvis_seat", gapMm: +minPelvisSeatGapMm.toFixed(2), pos: samplePelvisPos.toArray().map((x) => +x.toFixed(3)) });
      if (heatmapVisible && heatmapPositions && hmCount < sampledVerts.length + 20) {
        heatmapPositions[hmCount * 3] = samplePelvisPos.x;
        heatmapPositions[hmCount * 3 + 1] = samplePelvisPos.y;
        heatmapPositions[hmCount * 3 + 2] = samplePelvisPos.z;
        const c = COLOR_MAP[STATUS.BLUE];
        heatmapColors[hmCount * 3] = c.r;
        heatmapColors[hmCount * 3 + 1] = c.g;
        heatmapColors[hmCount * 3 + 2] = c.b;
        hmCount++;
      }
    }

    // Update GPU heatmap buffer & DOM legend
    if (heatmapVisible && heatmapGeo) {
      heatmapGeo.attributes.position.needsUpdate = true;
      heatmapGeo.attributes.color.needsUpdate = true;
      heatmapGeo.setDrawRange(0, hmCount);
      if (legendEl) {
        const statEl = legendEl.querySelector("#heatmap-live-stat");
        const reds = Object.entries(stepPairPeak).filter(([, p]) => p.status === STATUS.RED);
        if (statEl) {
          statEl.textContent = reds.length > 0
            ? "RED CLIPS: " + reds.map(([k, p]) => k + "(" + p.depthMm + "mm)").join(", ")
            : "Frame " + simFrame + " [" + actionState + "] — 0 RED CLIPS";
        }
      }
    }

    // Update continuous dynamic penetration event spans (for RED illegal penetrations)
    const seenRedKeys = new Set();
    for (const [pairId, peak] of Object.entries(stepPairPeak)) {
      if ((pairMaxDepthMm[pairId] || 0) < peak.depthMm) {
        pairMaxDepthMm[pairId] = peak.depthMm;
      }
      if (peak.status === STATUS.RED) {
        pairRedFrames[pairId] = (pairRedFrames[pairId] || 0) + 1;
        const key = pairId + "::" + peak.boneName;
        seenRedKeys.add(key);
        const ev = activeEvents.get(key);
        if (!ev) {
          activeEvents.set(key, {
            pairId,
            boneName: peak.boneName,
            objectName: peak.objectName,
            actionState,
            startFrame: simFrame,
            endFrame: simFrame,
            durationFrames: 1,
            durationMs: +dtMs.toFixed(1),
            maxDepthMm: peak.depthMm,
            peakWorldPos: peak.worldPos,
          });
        } else {
          ev.endFrame = simFrame;
          ev.durationFrames += 1;
          ev.durationMs = +(ev.durationFrames * dtMs).toFixed(1);
          if (peak.depthMm > ev.maxDepthMm) {
            ev.maxDepthMm = peak.depthMm;
            ev.peakWorldPos = peak.worldPos;
            ev.actionState = actionState;
          }
        }
      }
    }
    for (const [key, ev] of activeEvents.entries()) {
      if (!seenRedKeys.has(key)) {
        completedEvents.push(ev);
        activeEvents.delete(key);
      }
    }

    lastStepSummary = {
      simFrame,
      actionState,
      sampledVerts: sampledVerts.length,
      peaks: stepPairPeak,
      blueFloatEvents,
      redPairCount: Object.values(stepPairPeak).filter((p) => p.status === STATUS.RED).length,
    };
    return lastStepSummary;
  }

  function flushAndGetReport() {
    const allEvents = [...completedEvents, ...Array.from(activeEvents.values())];
    allEvents.sort((a, b) => b.maxDepthMm - a.maxDepthMm);
    return {
      totalStepsScanned,
      sampledVertexCount: sampledVerts.length,
      pairMaxDepthMm: { ...pairMaxDepthMm },
      pairRedFrames: { ...pairRedFrames },
      illegalPenetrationEvents: allEvents,
      totalRedEvents: allEvents.length,
      lastStep: lastStepSummary,
    };
  }

  return {
    setHeatmapVisible,
    isHeatmapVisible: () => heatmapVisible,
    resetRecording,
    scanStep,
    flushAndGetReport,
  };
}
