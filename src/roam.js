import * as THREE from "three";
import { CABIN_INTERIOR_ORIGIN } from "./cabinInterior.js";

const WALK_SPEED = 2.55;
const BOY_RADIUS = 0.32;

const PALM_SPOTS = [
  [8.2, 5.1], [8.4, -1.2], [-8.0, 5.2], [-7.0, 0.0], [3.8, -4.8], [-6.1, -5.8],
];

function dist2(ax, az, bx, bz) {
  const dx = ax - bx;
  const dz = az - bz;
  return dx * dx + dz * dz;
}

function angLerp(a, b, t) {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

/**
 * Free-roam island life: walking, collision, facility interactions, poses, cabin.
 */
export function createRoamSystem(ctx) {
  const {
    scene,
    camera,
    controls,
    walkMap,
    cabinInterior,
    modularIsland,
    audio,
    getBoy,
    getBones,
    getMixer,
    getActions,
    playClip,
    pierSpot,
  } = ctx;

  const restQ = {};
  const restP = {};
  let restCaptured = false;

  const keys = new Set();
  const joy = { x: 0, y: 0, active: false };
  let clickTarget = null;
  let marker = null;
  let enabled = false;
  let pose = "stand"; // stand | walk | sit | lounge | warm | lie | cabin
  let facility = null;
  let insideCabin = false;
  let lookout = false;
  let beaconOn = true;
  let yaw = 0;
  let stepTimer = 0;
  let lastSurface = "sand";
  let followCam = true;
  let camYawOffset = 0;
  let exitingPose = false;

  const boyPos = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const camGoal = new THREE.Vector3();
  const tgtGoal = new THREE.Vector3();
  const groundRay = new THREE.Raycaster();
  const groundOrigin = new THREE.Vector3();
  const groundDir = new THREE.Vector3(0, -1, 0);

  const facilities = [
    {
      id: "campfire",
      label: "坐在篝火旁",
      hint: "在横木上坐下暖手",
      pos: new THREE.Vector3(-5.84, 0.46, 5.91),
      approach: new THREE.Vector3(-5.35, 0.22, 6.35),
      radius: 2.15,
      yaw: Math.atan2(-4.2 - -5.92, 7.0 - 5.94),
      kind: "sitWarm",
    },
    {
      id: "lounge",
      label: "躺上躺椅",
      hint: "躺着看海",
      pos: new THREE.Vector3(5.27, 0.52, 7.20),
      approach: new THREE.Vector3(5.85, 0.22, 7.55),
      radius: 1.85,
      yaw: -0.28,
      kind: "lounge",
    },
    {
      id: "bench",
      label: "坐上木长椅",
      hint: "望向栈桥与潟湖",
      pos: new THREE.Vector3(2.70, 0.68, 7.78),
      approach: new THREE.Vector3(2.75, 0.22, 8.25),
      radius: 1.85,
      yaw: -0.18,
      kind: "sit",
    },
    {
      id: "cabin",
      label: "走进小木屋",
      hint: "推门进屋歇一歇",
      pos: new THREE.Vector3(5.05, 1.95, 3.35),
      approach: new THREE.Vector3(5.05, 1.95, 3.35),
      radius: 2.05,
      yaw: -0.38,
      kind: "cabin",
    },
    {
      id: "lighthouse",
      label: "灯塔瞭望",
      hint: "开关暖光灯塔 / 登上阳台",
      pos: new THREE.Vector3(-2.0, 4.55, -6.15),
      approach: new THREE.Vector3(-2.15, 4.55, -6.05),
      radius: 2.35,
      yaw: 0.25,
      kind: "lighthouse",
    },
    {
      id: "pier",
      label: "开始打水漂",
      hint: "走到栈桥尽头瞄准",
      pos: pierSpot.clone(),
      approach: pierSpot.clone(),
      radius: 1.7,
      yaw: 0,
      kind: "pier",
    },
  ];

  const cabinFacilities = [
    {
      id: "bed",
      label: "在床上休息",
      hint: "坐下或躺下",
      pos: cabinInterior.spots.bedSit.clone(),
      approach: cabinInterior.spots.bedSit.clone(),
      radius: 1.6,
      yaw: 0.2,
      kind: "bed",
    },
    {
      id: "chair",
      label: "坐在木椅上",
      hint: "在桌边歇一会儿",
      pos: cabinInterior.spots.chair.clone(),
      approach: cabinInterior.spots.chair.clone(),
      radius: 1.35,
      yaw: Math.PI,
      kind: "chair",
    },
    {
      id: "exitCabin",
      label: "走出小屋",
      hint: "回到门廊",
      pos: cabinInterior.spots.door.clone(),
      approach: cabinInterior.spots.door.clone(),
      radius: 1.5,
      yaw: 0,
      kind: "exitCabin",
    },
  ];

  function captureRest() {
    if (restCaptured) return;
    const bones = getBones();
    if (!bones.Pelvis) return;
    const root = getBoy();
    root.traverse((obj) => {
      if (obj.isSkinnedMesh && obj.skeleton) obj.skeleton.pose();
    });
    root.traverse((obj) => {
      if (obj.isBone) {
        restQ[obj.name] = obj.quaternion.clone();
        restP[obj.name] = obj.position.clone();
      }
    });
    restCaptured = true;
  }

  function resetBones() {
    const root = getBoy();
    if (!root) return;
    root.traverse((obj) => {
      if (obj.isBone && restQ[obj.name]) {
        obj.quaternion.copy(restQ[obj.name]);
        obj.position.copy(restP[obj.name]);
      }
    });
  }

  function bone(name) {
    const bones = getBones();
    return bones[name] || null;
  }

  function applyWalkPose(elapsed, speed01) {
    // Additive on top of Idle so bind-pose axes stay intact
    const swing = Math.sin(elapsed * 8.2) * 0.48 * speed01;
    const swing2 = Math.sin(elapsed * 8.2 + Math.PI) * 0.48 * speed01;
    const bob = Math.abs(Math.sin(elapsed * 8.2)) * 0.028 * speed01;
    const pelvis = bone("Pelvis");
    if (pelvis) pelvis.position.y += bob;
    const thighL = bone("ThighL");
    const thighR = bone("ThighR");
    const shinL = bone("ShinL");
    const shinR = bone("ShinR");
    if (thighL) thighL.rotation.x += swing;
    if (thighR) thighR.rotation.x += swing2;
    if (shinL) shinL.rotation.x += Math.max(0.08, -swing) * 0.85;
    if (shinR) shinR.rotation.x += Math.max(0.08, -swing2) * 0.85;
    const armL = bone("UpperArmL");
    const armR = bone("UpperArmR");
    if (armL) armL.rotation.x += swing2 * 0.7;
    if (armR) armR.rotation.x += swing * 0.7;
    const spine = bone("Spine");
    if (spine) spine.rotation.y += Math.sin(elapsed * 8.2) * 0.05 * speed01;
  }

  function applySitPose(warm, elapsed, drop = 0.16, thigh = 1.42, shin = -1.22) {
    const pelvis = bone("Pelvis");
    if (pelvis) pelvis.position.y -= drop;
    const thighL = bone("ThighL");
    const thighR = bone("ThighR");
    const shinL = bone("ShinL");
    const shinR = bone("ShinR");
    const footL = bone("FootL");
    const footR = bone("FootR");
    // Thighs forward over the seat edge. Negative shin.x drops the calves;
    // positive shin.x folded the feet up onto the seat.
    if (thighL) thighL.rotation.x -= thigh;
    if (thighR) thighR.rotation.x -= thigh;
    if (shinL) shinL.rotation.x += shin;
    if (shinR) shinR.rotation.x += shin;
    if (footL) footL.rotation.x += 0.42;
    if (footR) footR.rotation.x += 0.42;
    const spine = bone("Spine");
    if (spine) spine.rotation.x += warm ? 0.04 : -0.10;
    if (warm) {
      const sway = Math.sin(elapsed * 2.1) * 0.08;
      const armL = bone("UpperArmL");
      const armR = bone("UpperArmR");
      const foreL = bone("ForearmL");
      const foreR = bone("ForearmR");
      if (armL) {
        armL.rotation.x -= 0.72 + sway;
        armL.rotation.z += 0.22;
      }
      if (armR) {
        armR.rotation.x -= 0.72 - sway;
        armR.rotation.z -= 0.22;
      }
      if (foreL) foreL.rotation.x -= 0.48;
      if (foreR) foreR.rotation.x -= 0.48;
      const head = bone("Head");
      if (head) head.rotation.x += 0.10 + Math.sin(elapsed * 1.3) * 0.03;
    } else {
      const armL = bone("UpperArmL");
      const armR = bone("UpperArmR");
      if (armL) armL.rotation.x -= 0.28;
      if (armR) armR.rotation.x -= 0.28;
    }
  }

  function applyLoungePose(elapsed) {
    const pelvis = bone("Pelvis");
    if (pelvis) {
      pelvis.position.y -= 0.02;
      // Recline, but keep the torso propped so the straw hat stays in front of the cloth.
      pelvis.rotation.x -= 0.70;
    }
    const spine = bone("Spine");
    const chest = bone("Chest");
    if (spine) spine.rotation.x -= 0.10;
    if (chest) chest.rotation.x -= 0.04;
    const thighL = bone("ThighL");
    const thighR = bone("ThighR");
    const shinL = bone("ShinL");
    const shinR = bone("ShinR");
    if (thighL) thighL.rotation.x -= 0.22;
    if (thighR) thighR.rotation.x -= 0.22;
    if (shinL) shinL.rotation.x -= 0.16;
    if (shinR) shinR.rotation.x -= 0.16;
    const armL = bone("UpperArmL");
    const armR = bone("UpperArmR");
    if (armL) {
      armL.rotation.z += 0.42;
      armL.rotation.x -= 0.12;
    }
    if (armR) {
      armR.rotation.z -= 0.42;
      armR.rotation.x -= 0.12;
    }
    const neck = bone("Neck");
    const head = bone("Head");
    // Tip the face toward the sea so the hat brim stays in front of the rails.
    if (neck) neck.rotation.x += 0.10;
    if (head) {
      head.rotation.x += 0.16;
      head.rotation.y += Math.sin(elapsed * 0.7) * 0.05;
    }
    const breath = Math.sin(elapsed * 1.6) * 0.02;
    if (chest) chest.rotation.x += breath;
  }

  function applyLiePose(elapsed) {
    const pelvis = bone("Pelvis");
    if (pelvis) {
      pelvis.position.y -= 0.01;
      pelvis.rotation.x -= 1.42;
    }
    const spine = bone("Spine");
    const chest = bone("Chest");
    if (spine) spine.rotation.x -= 0.04;
    if (chest) chest.rotation.x += 0.02;
    const thighL = bone("ThighL");
    const thighR = bone("ThighR");
    const shinL = bone("ShinL");
    const shinR = bone("ShinR");
    if (thighL) thighL.rotation.x -= 0.04;
    if (thighR) thighR.rotation.x -= 0.04;
    if (shinL) shinL.rotation.x += 0.04;
    if (shinR) shinR.rotation.x += 0.04;
    const armL = bone("UpperArmL");
    const armR = bone("UpperArmR");
    if (armL) armL.rotation.z += 0.28;
    if (armR) armR.rotation.z -= 0.28;
    const neck = bone("Neck");
    const head = bone("Head");
    // Lift the head on the pillow so the hat brim clears the pillow and wall.
    if (neck) neck.rotation.x += 0.16;
    if (head) {
      head.rotation.x += 0.22;
      head.rotation.y += Math.sin(elapsed * 0.6) * 0.04;
    }
  }

  function blockedByBox(x, z, cx, cz, yaw, hx, hz) {
    const dx = x - cx;
    const dz = z - cz;
    const c = Math.cos(-yaw);
    const s = Math.sin(-yaw);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    return Math.abs(lx) < hx && Math.abs(lz) < hz;
  }

  function blocked(x, z, y) {
    if (insideCabin) {
      const lx = x - CABIN_INTERIOR_ORIGIN.x;
      const lz = z - CABIN_INTERIOR_ORIGIN.z;
      if (Math.abs(lx) > 2.78 || lz < -2.28 || lz > 2.28) return true;
      // bed / table / shelf / chair, padded by the boy radius
      if (lx < -0.72 && lx > -2.92 && lz < 0.58 && lz > -2.22) return true;
      if (lx > 0.58 && lx < 2.18 && lz > -0.28 && lz < 0.98) return true;
      if (lx > 1.02 && lx < 1.68 && lz > 0.72 && lz < 1.42) return true;
      if (lx > 1.95 && lz < -1.42) return true;
      return false;
    }

    if (y < -0.16) return true; // deep water
    // cabin walls except porch front
    const cx = 6.0, cz = 1.0, rot = -0.38;
    if (blockedByBox(x, z, cx, cz, rot, 2.08, 2.18)) {
      const dx = x - cx, dz = z - cz;
      const lz = dx * Math.sin(-rot) + dz * Math.cos(-rot);
      if (lz < 1.72) return true;
    }

    if (dist2(x, z, -2.0, -8.0) < 2.35 * 2.35) return true;
    if (dist2(x, z, -4.2, 7.0) < 1.22 * 1.22) return true;
    if (blockedByBox(x, z, -6.1, 5.75, 0.58, 1.38, 0.62)) return true;
    if (blockedByBox(x, z, 5.4, 6.9, -0.28, 0.82, 1.08)) return true;
    if (blockedByBox(x, z, 2.75, 7.55, -0.18, 1.22, 0.74)) return true;
    for (const [px, pz] of PALM_SPOTS) {
      if (dist2(x, z, px, pz) < 0.58 * 0.58) return true;
    }
    return false;
  }

  function groundY(x, z) {
    if (insideCabin) return CABIN_INTERIOR_ORIGIN.y + 0.06;
    if (modularIsland?.islandBase && modularIsland?.pier) {
      groundOrigin.set(x, 14, z);
      groundRay.set(groundOrigin, groundDir);
      const hits = groundRay.intersectObjects([modularIsland.islandBase, modularIsland.pier], true);
      for (const hit of hits) {
        if (hit.object.isMesh) return hit.point.y;
      }
    }
    return walkMap.sample(x, z);
  }

  function nearestFacility() {
    const list = insideCabin ? cabinFacilities : facilities;
    let best = null;
    let bestD = 1e9;
    for (const f of list) {
      const d = Math.hypot(boyPos.x - f.approach.x, boyPos.z - f.approach.z);
      if (d < f.radius && d < bestD) {
        best = f;
        bestD = d;
      }
    }
    return best;
  }

  function ensureMarker() {
    if (marker) return marker;
    const geo = new THREE.RingGeometry(0.18, 0.32, 28);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xfff4d2,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    marker = new THREE.Mesh(geo, mat);
    marker.visible = false;
    scene.add(marker);
    return marker;
  }

  function showMarker(x, y, z) {
    const m = ensureMarker();
    m.position.set(x, y + 0.04, z);
    m.visible = true;
    m.material.opacity = 0.85;
    m.userData.life = 0.9;
  }

  function standUp() {
    pose = "stand";
    facility = null;
    lookout = false;
    exitingPose = false;
    const boyStand = getBoy();
    if (boyStand) boyStand.rotation.x = 0;
    const mixer = getMixer();
    if (mixer) {
      playClip("Idle", 0.2, THREE.LoopRepeat, false, 1.0, 1.0);
    }
    ctx.onPoseChange && ctx.onPoseChange(pose, null);
  }

  function enterCabin() {
    insideCabin = true;
    cabinInterior.group.visible = true;
    pose = "cabin";
    facility = null;
    boyPos.copy(cabinInterior.spots.stand);
    yaw = Math.PI;
    const boy = getBoy();
    boy.position.copy(boyPos);
    boy.rotation.y = yaw;
    camera.position.set(
      CABIN_INTERIOR_ORIGIN.x + 1.55,
      CABIN_INTERIOR_ORIGIN.y + 2.05,
      CABIN_INTERIOR_ORIGIN.z + 2.35
    );
    controls.target.set(
      CABIN_INTERIOR_ORIGIN.x - 0.2,
      CABIN_INTERIOR_ORIGIN.y + 1.0,
      CABIN_INTERIOR_ORIGIN.z - 0.35
    );
    controls.update();
    audio.playUiChime();
    ctx.onCabinChange && ctx.onCabinChange(true);
    playClip("Idle", 0.15, THREE.LoopRepeat, false, 1, 1);
  }

  function exitCabin() {
    insideCabin = false;
    cabinInterior.group.visible = false;
    pose = "stand";
    facility = null;
    const porch = facilities.find((f) => f.id === "cabin").approach;
    boyPos.set(porch.x, groundY(porch.x, porch.z), porch.z);
    yaw = -0.38 + Math.PI;
    const boy = getBoy();
    boy.position.copy(boyPos);
    boy.rotation.y = yaw;
    audio.playUiChime();
    ctx.onCabinChange && ctx.onCabinChange(false);
    playClip("Idle", 0.15, THREE.LoopRepeat, false, 1, 1);
  }

  function interact(target) {
    const f = target || nearestFacility();
    if (!f) return false;
    audio.unlock();
    if (f.kind === "exitCabin") {
      ctx.fadeThen && ctx.fadeThen(() => exitCabin());
      return true;
    }
    if (pose !== "stand" && pose !== "walk" && pose !== "cabin") {
      // Bed rest toggles between lying and sitting instead of only standing up.
      if (!(f.kind === "bed" && facility && facility.id === "bed")) {
        standUp();
        return true;
      }
    }
    if (f.kind === "cabin") {
      ctx.fadeThen && ctx.fadeThen(() => enterCabin());
      return true;
    }
    if (f.kind === "pier") {
      ctx.onStartSkipping && ctx.onStartSkipping();
      return true;
    }
    if (f.kind === "lighthouse") {
      if (!lookout) {
        lookout = true;
        beaconOn = !beaconOn;
        modularIsland.setBeaconEnabled(beaconOn);
        audio.playUiChime();
        camera.position.set(-6.4, 8.8, -3.2);
        controls.target.set(-1.4, 6.6, -10.2);
        controls.update();
        ctx.onLookout && ctx.onLookout(true);
      } else {
        lookout = false;
        ctx.onLookout && ctx.onLookout(false);
      }
      return true;
    }

    facility = f;
    clickTarget = null;
    const boy = getBoy();
    if (f.kind === "sitWarm") {
      pose = "warm";
      boyPos.set(f.pos.x, f.pos.y, f.pos.z);
      yaw = f.yaw;
    } else if (f.kind === "sit") {
      pose = "sit";
      boyPos.set(f.pos.x, f.pos.y, f.pos.z);
      yaw = f.yaw;
    } else if (f.kind === "lounge") {
      pose = "lounge";
      boyPos.set(f.pos.x, f.pos.y, f.pos.z);
      yaw = f.yaw;
    } else if (f.kind === "bed") {
      pose = pose === "lie" ? "sit" : "lie";
      if (pose === "lie") {
        boyPos.copy(cabinInterior.spots.bedLie);
        boyPos.y = CABIN_INTERIOR_ORIGIN.y + 0.198;
        yaw = 0;
      } else {
        boyPos.copy(cabinInterior.spots.bedSit);
        boyPos.y = CABIN_INTERIOR_ORIGIN.y + 0.50;
        yaw = 0.05;
      }
    } else if (f.kind === "chair") {
      pose = "sit";
      boyPos.copy(cabinInterior.spots.chair);
      boyPos.y = CABIN_INTERIOR_ORIGIN.y + 0.45;
      yaw = Math.PI;
    }
    boy.position.copy(boyPos);
    boy.rotation.y = yaw;
    boy.rotation.x = 0;
    audio.playUiChime();
    ctx.onPoseChange && ctx.onPoseChange(pose, f);
    return true;
  }

  function tryMove(nx, nz, dt) {
    const y = groundY(nx, nz);
    if (blocked(nx, nz, y)) {
      // slide along axes
      const yx = groundY(nx, boyPos.z);
      if (!blocked(nx, boyPos.z, yx)) {
        boyPos.x = nx;
        boyPos.y = yx;
        return true;
      }
      const yz = groundY(boyPos.x, nz);
      if (!blocked(boyPos.x, nz, yz)) {
        boyPos.z = nz;
        boyPos.y = yz;
        return true;
      }
      return false;
    }
    // slope limit
    if (!insideCabin && Math.abs(y - boyPos.y) > 0.62) return false;
    boyPos.x = nx;
    boyPos.z = nz;
    boyPos.y = THREE.MathUtils.lerp(boyPos.y, y, Math.min(1, dt * 12));
    return true;
  }

  function setEnabled(on) {
    enabled = on;
    captureRest();
    const boy = getBoy();
    if (!boy) return;
    if (on) {
      insideCabin = false;
      cabinInterior.group.visible = false;
      pose = "stand";
      facility = null;
      lookout = false;
      boyPos.copy(boy.position);
      yaw = boy.rotation.y;
      followCam = true;
      controls.enableRotate = true;
      controls.minDistance = 2.4;
      controls.maxDistance = 16;
      playClip("Idle", 0.15, THREE.LoopRepeat, false, 1, 1);
    } else {
      standUp();
      if (insideCabin) exitCabin();
      controls.minDistance = 2.6;
      controls.maxDistance = 68;
    }
    ctx.onEnabledChange && ctx.onEnabledChange(on);
  }

  function placeOnPier() {
    insideCabin = false;
    cabinInterior.group.visible = false;
    pose = "stand";
    facility = null;
    const boy = getBoy();
    if (!boy) return;
    boy.position.copy(pierSpot);
    boy.rotation.y = 0;
    boyPos.copy(pierSpot);
    yaw = 0;
    playClip("Idle", 0.12, THREE.LoopRepeat, false, 1, 1);
  }

  // Input
  window.addEventListener("keydown", (e) => {
    if (!enabled) return;
    keys.add(e.code);
    if (e.code === "KeyE") {
      e.preventDefault();
      interact();
    }
    if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
      if (pose !== "stand" && pose !== "walk" && pose !== "cabin") standUp();
    }
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));

  const canvas = ctx.canvas;
  let ptrDown = null;
  canvas.addEventListener("pointerdown", (e) => {
    if (!enabled) return;
    ptrDown = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
  });
  canvas.addEventListener("pointerup", (e) => {
    if (!enabled || !ptrDown || ptrDown.id !== e.pointerId) return;
    const dx = e.clientX - ptrDown.x;
    const dy = e.clientY - ptrDown.y;
    const dt = performance.now() - ptrDown.t;
    ptrDown = null;
    if (dx * dx + dy * dy > 36 || dt > 420) return; // drag = orbit
    handleTap(e.clientX, e.clientY);
  });

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function handleTap(cx, cy) {
    ndc.set((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    // facility tap
    const list = insideCabin ? cabinFacilities : facilities;
    for (const f of list) {
      const wp = f.approach.clone().project(camera);
      const sx = (wp.x * 0.5 + 0.5) * window.innerWidth;
      const sy = (-wp.y * 0.5 + 0.5) * window.innerHeight;
      if ((sx - cx) ** 2 + (sy - cy) ** 2 < 48 * 48) {
        if (pose !== "stand" && pose !== "walk" && pose !== "cabin") standUp();
        // walk toward then interact if close, else set click target
        const d = Math.hypot(boyPos.x - f.approach.x, boyPos.z - f.approach.z);
        if (d < f.radius) interact(f);
        else clickTarget = f.approach.clone();
        return;
      }
    }
    const planeY = insideCabin ? CABIN_INTERIOR_ORIGIN.y + 0.06 : 0.2;
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -planeY);
    const hit = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(plane, hit)) {
      if (pose !== "stand" && pose !== "walk" && pose !== "cabin") standUp();
      const y = groundY(hit.x, hit.z);
      if (!blocked(hit.x, hit.z, y) || insideCabin) {
        clickTarget = new THREE.Vector3(hit.x, y, hit.z);
        showMarker(hit.x, y, hit.z);
      }
    }
  }

  function update(dt, elapsed) {
    if (!enabled) return;
    const boy = getBoy();
    if (!boy) return;
    captureRest();

    if (marker && marker.visible) {
      marker.userData.life -= dt;
      marker.material.opacity = Math.max(0, marker.userData.life);
      marker.scale.setScalar(1 + (0.9 - marker.userData.life) * 0.6);
      if (marker.userData.life <= 0) marker.visible = false;
    }

    const resting = pose === "sit" || pose === "warm" || pose === "lounge" || pose === "lie";
    let mx = 0;
    let mz = 0;
    if (!resting) {
      if (keys.has("KeyW") || keys.has("ArrowUp")) mz -= 1;
      if (keys.has("KeyS") || keys.has("ArrowDown")) mz += 1;
      if (keys.has("KeyA") || keys.has("ArrowLeft")) mx -= 1;
      if (keys.has("KeyD") || keys.has("ArrowRight")) mx += 1;
      mx += joy.x;
      mz += joy.y;
    } else if (
      keys.has("KeyW") || keys.has("KeyA") || keys.has("KeyS") || keys.has("KeyD") ||
      keys.has("ArrowUp") || keys.has("ArrowDown") || keys.has("ArrowLeft") || keys.has("ArrowRight") ||
      Math.hypot(joy.x, joy.y) > 0.25
    ) {
      standUp();
    }

    // camera-relative move
    const camDir = new THREE.Vector3();
    camera.getWorldDirection(camDir);
    camDir.y = 0;
    if (camDir.lengthSq() < 1e-4) camDir.set(0, 0, 1);
    camDir.normalize();
    const camRight = new THREE.Vector3(-camDir.z, 0, camDir.x);

    let moving = false;
    if (clickTarget && !resting) {
      tmp.copy(clickTarget).sub(boyPos);
      tmp.y = 0;
      const dist = tmp.length();
      if (dist < 0.18) {
        clickTarget = null;
        const near = nearestFacility();
        if (near && Math.hypot(boyPos.x - near.approach.x, boyPos.z - near.approach.z) < near.radius) {
          // auto prompt only
        }
      } else {
        tmp.normalize();
        mx = tmp.x;
        mz = tmp.z;
        moving = true;
      }
    }

    const inputLen = Math.hypot(mx, mz);
    if (!clickTarget && inputLen > 0.12 && !resting) {
      const ix = mx / Math.max(1, inputLen);
      const iz = mz / Math.max(1, inputLen);
      const wx = camRight.x * ix + camDir.x * -iz;
      const wz = camRight.z * ix + camDir.z * -iz;
      mx = wx;
      mz = wz;
      moving = true;
    } else if (clickTarget && moving) {
      // mx,mz already world dir
    } else if (!moving) {
      mx = 0;
      mz = 0;
    }

    if (moving) {
      pose = insideCabin ? "cabin" : "walk";
      const len = Math.hypot(mx, mz) || 1;
      const spd = WALK_SPEED * (insideCabin ? 0.72 : 1);
      const nx = boyPos.x + (mx / len) * spd * dt;
      const nz = boyPos.z + (mz / len) * spd * dt;
      tryMove(nx, nz, dt);
      const targetYaw = Math.atan2(mx, mz);
      yaw = angLerp(yaw, targetYaw, Math.min(1, dt * 10));
      stepTimer += dt * spd;
      if (stepTimer > 0.42) {
        stepTimer = 0;
        lastSurface = insideCabin ? "wood" : walkMap.surfaceKind(boyPos.x, boyPos.z, boyPos.y);
        audio.playFootstep(lastSurface);
        if (!insideCabin && boyPos.y < 0.08 && boyPos.y > -0.14) audio.playWading();
      }
    } else if (!resting) {
      pose = insideCabin ? "cabin" : "stand";
    }

    boy.position.copy(boyPos);
    boy.rotation.y = yaw;
    boy.rotation.x = 0;

    // camera follow
    if (followCam && !lookout) {
      if (insideCabin) {
        tgtGoal.set(CABIN_INTERIOR_ORIGIN.x - 0.2, CABIN_INTERIOR_ORIGIN.y + 1.0, CABIN_INTERIOR_ORIGIN.z - 0.35);
        camGoal.set(CABIN_INTERIOR_ORIGIN.x + 1.55, CABIN_INTERIOR_ORIGIN.y + 2.05, CABIN_INTERIOR_ORIGIN.z + 2.35);
        controls.target.lerp(tgtGoal, Math.min(1, dt * 3.2));
        camera.position.lerp(camGoal, Math.min(1, dt * 2.4));
      } else if (resting) {
        tgtGoal.copy(boyPos).add(new THREE.Vector3(0, 0.85, 0));
        const scenic = new THREE.Vector3(Math.sin(yaw + 0.7), 0, Math.cos(yaw + 0.7));
        camGoal.copy(boyPos).addScaledVector(scenic, -3.6);
        camGoal.y = boyPos.y + 1.85;
        controls.target.lerp(tgtGoal, Math.min(1, dt * 2.6));
        camera.position.lerp(camGoal, Math.min(1, dt * 2.1));
      } else {
        tgtGoal.copy(boyPos).add(new THREE.Vector3(0, 1.15, 0));
        const offset = camera.position.clone().sub(controls.target);
        controls.target.lerp(tgtGoal, Math.min(1, dt * 4.2));
        const desired = tgtGoal.clone().add(offset);
        // keep a comfortable third-person distance
        const flat = new THREE.Vector3(desired.x - tgtGoal.x, 0, desired.z - tgtGoal.z);
        if (flat.length() < 2.6) flat.setLength(3.4);
        if (flat.length() > 9.5) flat.setLength(7.2);
        desired.x = tgtGoal.x + flat.x;
        desired.z = tgtGoal.z + flat.z;
        desired.y = Math.max(boyPos.y + 1.55, Math.min(desired.y, boyPos.y + 5.2));
        camera.position.lerp(desired, Math.min(1, dt * 3.4));
      }
    }

    if (lookout) {
      tgtGoal.set(-1.2, 6.8, -10.5);
      camGoal.set(-5.8, 8.6, -3.4);
      controls.target.lerp(tgtGoal, Math.min(1, dt * 2.4));
      camera.position.lerp(camGoal, Math.min(1, dt * 2.0));
    }

    const near = nearestFacility();
    ctx.onPrompt && ctx.onPrompt(resting ? { label: "起身", hint: "继续散步", id: "stand" } : near);

    // proximity audio
    const fireDist = Math.hypot(boyPos.x - -4.2, boyPos.z - 7.0);
    audio.setAmbience({
      enabled: true,
      insideCabin,
      fireDist: insideCabin ? 99 : fireDist,
      walking: moving,
    });
  }

  function applyPose(elapsed) {
    if (!enabled) return false;
    const mixer = getMixer();
    if (pose === "walk") {
      if (mixer) mixer.update(0); // keep mixer from fighting; we'll still call mixer in main
      applyWalkPose(elapsed, 1);
      return true;
    }
    if (pose === "sit") {
      applySitPose(false, elapsed, insideCabin ? 0.10 : 0.12, 1.42, -1.22);
      return true;
    }
    if (pose === "warm") {
      applySitPose(true, elapsed, 0.12, 1.38, -1.18);
      return true;
    }
    if (pose === "lounge") {
      applyLoungePose(elapsed);
      return true;
    }
    if (pose === "lie") {
      applyLiePose(elapsed);
      return true;
    }
    return false;
  }

  return {
    setEnabled,
    isEnabled: () => enabled,
    update,
    applyPose,
    interact,
    standUp,
    placeOnPier,
    setJoystick(x, y, active) {
      joy.x = x;
      joy.y = y;
      joy.active = active;
    },
    getState: () => ({
      enabled,
      pose,
      insideCabin,
      lookout,
      facility: facility && facility.id,
      boy: boyPos.toArray(),
      yaw,
    }),
    debugWalkTo(x, z) {
      clickTarget = new THREE.Vector3(x, groundY(x, z), z);
    },
    debugFollowCam(on) {
      followCam = Boolean(on);
    },
    debugTeleport(x, z, faceYaw = 0) {
      const y = groundY(x, z);
      boyPos.set(x, y, z);
      yaw = faceYaw;
      const boy = getBoy();
      if (boy) {
        boy.position.copy(boyPos);
        boy.rotation.y = yaw;
      }
      camera.position.set(x - 3.2, y + 2.3, z - 3.6);
      controls.target.set(x, y + 1.1, z);
      controls.update();
    },
    debugInteract(id) {
      const list = insideCabin ? cabinFacilities : facilities;
      const f = list.find((x) => x.id === id) || facilities.find((x) => x.id === id);
      if (f) {
        boyPos.copy(f.approach);
        boyPos.y = groundY(boyPos.x, boyPos.z);
        interact(f);
      }
    },
    nearestFacility,
  };
}
