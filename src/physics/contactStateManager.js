/**
 * Unified 7-State Contact Manager for Biomechanical Human Interaction (P2 Section 5)
 *
 * Manages every human contact zone with explicit states:
 *   Free | Approaching | Contact | Loading | Supported | Unloading | Released
 * and smooth continuous weights in [0, 1] — never abrupt binary locking/snapping.
 */

export const CONTACT_STATES = Object.freeze({
  FREE: "Free",
  APPROACHING: "Approaching",
  CONTACT: "Contact",
  LOADING: "Loading",
  SUPPORTED: "Supported",
  UNLOADING: "Unloading",
  RELEASED: "Released",
});

export const CONTACT_ZONES = Object.freeze([
  "buttockL",
  "buttockR",
  "thighL",
  "thighR",
  "footL",
  "footR",
  "lowerBack",
  "upperBack",
  "handL",
  "handR",
]);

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

export function createContactStateManager() {
  const zones = {};
  for (const id of CONTACT_ZONES) {
    zones[id] = {
      id,
      state: CONTACT_STATES.FREE,
      weight: 0,
      errorMm: null,
      surface: null,
      loadBearing: false,
    };
  }

  function setZone(id, state, weight, surface = null) {
    const z = zones[id];
    if (!z) return;
    z.state = state;
    z.weight = clamp(weight, 0, 1);
    if (surface !== null) z.surface = surface;
    z.loadBearing =
      state === CONTACT_STATES.LOADING ||
      state === CONTACT_STATES.SUPPORTED ||
      state === CONTACT_STATES.UNLOADING;
  }

  function setStandingDefaults() {
    setZone("footL", CONTACT_STATES.SUPPORTED, 1.0, "ground");
    setZone("footR", CONTACT_STATES.SUPPORTED, 1.0, "ground");
    for (const id of ["buttockL", "buttockR", "thighL", "thighR", "lowerBack", "upperBack", "handL", "handR"]) {
      setZone(id, CONTACT_STATES.FREE, 0.0, null);
    }
  }

  function setSeatedDefaults(desc) {
    const hasBack = Boolean(desc?.hasBackrest);
    setZone("buttockL", CONTACT_STATES.SUPPORTED, 1.0, "seat");
    setZone("buttockR", CONTACT_STATES.SUPPORTED, 1.0, "seat");
    setZone("thighL", CONTACT_STATES.SUPPORTED, 0.85, "seat");
    setZone("thighR", CONTACT_STATES.SUPPORTED, 0.85, "seat");
    setZone("footL", CONTACT_STATES.SUPPORTED, 0.35, "ground");
    setZone("footR", CONTACT_STATES.SUPPORTED, 0.35, "ground");
    setZone("lowerBack", hasBack ? CONTACT_STATES.SUPPORTED : CONTACT_STATES.FREE, hasBack ? 0.75 : 0, hasBack ? "backrest" : null);
    setZone("upperBack", hasBack ? CONTACT_STATES.SUPPORTED : CONTACT_STATES.FREE, hasBack ? 0.65 : 0, hasBack ? "backrest" : null);
    setZone("handL", CONTACT_STATES.SUPPORTED, 0.50, "thighL");
    setZone("handR", CONTACT_STATES.SUPPORTED, 0.50, "thighR");
  }

  /**
   * Smoothly updates all 10 contact zones from the current sit-down / seated / stand-up state.
   * @param {"idle"|"sitting_down"|"seated"|"standing_up"} mode
   * @param {string} stateName Exact P2 state name (Approach, Turn, ..., Seated, Prepare, ..., Locomotion)
   * @param {number} localT Normalized 0..1 progress inside the current state
   * @param {object} desc Furniture descriptor
   */
  function updateForState(mode, stateName, localT, desc) {
    const t = smoothstep(localT);
    const hasBack = Boolean(desc?.hasBackrest);

    if (mode === "idle") {
      setStandingDefaults();
      return;
    }

    if (mode === "seated" || stateName === "Seated") {
      setSeatedDefaults(desc);
      return;
    }

    if (mode === "sitting_down") {
      switch (stateName) {
        case "Approach":
        case "Turn": {
          // Alternating walking / stepping support on feet
          const wL = 0.5 + 0.5 * Math.cos(localT * Math.PI * 2);
          const wR = 1.0 - wL * 0.5;
          setZone("footL", wL > 0.3 ? CONTACT_STATES.SUPPORTED : CONTACT_STATES.APPROACHING, clamp(wL, 0.25, 1.0), "ground");
          setZone("footR", wR > 0.3 ? CONTACT_STATES.SUPPORTED : CONTACT_STATES.APPROACHING, clamp(wR, 0.25, 1.0), "ground");
          for (const id of ["buttockL", "buttockR", "thighL", "thighR", "lowerBack", "upperBack", "handL", "handR"]) {
            setZone(id, CONTACT_STATES.FREE, 0, null);
          }
          break;
        }
        case "FootPlacement": {
          const w = lerp(0.5, 1.0, t);
          setZone("footL", t < 0.6 ? CONTACT_STATES.APPROACHING : CONTACT_STATES.SUPPORTED, w, "ground");
          setZone("footR", t < 0.6 ? CONTACT_STATES.APPROACHING : CONTACT_STATES.SUPPORTED, w, "ground");
          for (const id of ["buttockL", "buttockR", "thighL", "thighR", "lowerBack", "upperBack", "handL", "handR"]) {
            setZone(id, CONTACT_STATES.FREE, 0, null);
          }
          break;
        }
        case "WeightShift":
        case "HipHinge": {
          setZone("footL", CONTACT_STATES.SUPPORTED, 1.0, "ground");
          setZone("footR", CONTACT_STATES.SUPPORTED, 1.0, "ground");
          for (const id of ["buttockL", "buttockR", "thighL", "thighR", "lowerBack", "upperBack", "handL", "handR"]) {
            setZone(id, CONTACT_STATES.FREE, 0, null);
          }
          break;
        }
        case "Lowering": {
          setZone("footL", CONTACT_STATES.SUPPORTED, 1.0, "ground");
          setZone("footR", CONTACT_STATES.SUPPORTED, 1.0, "ground");
          const appW = t * 0.25;
          setZone("buttockL", CONTACT_STATES.APPROACHING, appW, "seat");
          setZone("buttockR", CONTACT_STATES.APPROACHING, appW, "seat");
          setZone("thighL", CONTACT_STATES.APPROACHING, appW * 0.7, "seat");
          setZone("thighR", CONTACT_STATES.APPROACHING, appW * 0.7, "seat");
          setZone("lowerBack", CONTACT_STATES.FREE, 0, null);
          setZone("upperBack", CONTACT_STATES.FREE, 0, null);
          setZone("handL", CONTACT_STATES.FREE, 0, null);
          setZone("handR", CONTACT_STATES.FREE, 0, null);
          break;
        }
        case "SeatContact": {
          setZone("footL", CONTACT_STATES.SUPPORTED, lerp(1.0, 0.85, t), "ground");
          setZone("footR", CONTACT_STATES.SUPPORTED, lerp(1.0, 0.85, t), "ground");
          setZone("buttockL", CONTACT_STATES.CONTACT, lerp(0.25, 0.50, t), "seat");
          setZone("buttockR", CONTACT_STATES.CONTACT, lerp(0.25, 0.50, t), "seat");
          setZone("thighL", CONTACT_STATES.CONTACT, lerp(0.18, 0.40, t), "seat");
          setZone("thighR", CONTACT_STATES.CONTACT, lerp(0.18, 0.40, t), "seat");
          setZone("lowerBack", CONTACT_STATES.FREE, 0, null);
          setZone("upperBack", CONTACT_STATES.FREE, 0, null);
          setZone("handL", CONTACT_STATES.APPROACHING, t * 0.25, "thighL");
          setZone("handR", CONTACT_STATES.APPROACHING, t * 0.25, "thighR");
          break;
        }
        case "LoadTransfer": {
          setZone("footL", CONTACT_STATES.UNLOADING, lerp(0.85, 0.40, t), "ground");
          setZone("footR", CONTACT_STATES.UNLOADING, lerp(0.85, 0.40, t), "ground");
          setZone("buttockL", t < 0.8 ? CONTACT_STATES.LOADING : CONTACT_STATES.SUPPORTED, lerp(0.50, 0.96, t), "seat");
          setZone("buttockR", t < 0.8 ? CONTACT_STATES.LOADING : CONTACT_STATES.SUPPORTED, lerp(0.50, 0.96, t), "seat");
          setZone("thighL", CONTACT_STATES.LOADING, lerp(0.40, 0.80, t), "seat");
          setZone("thighR", CONTACT_STATES.LOADING, lerp(0.40, 0.80, t), "seat");
          setZone("lowerBack", hasBack ? CONTACT_STATES.APPROACHING : CONTACT_STATES.FREE, hasBack ? t * 0.35 : 0, hasBack ? "backrest" : null);
          setZone("upperBack", hasBack ? CONTACT_STATES.APPROACHING : CONTACT_STATES.FREE, hasBack ? t * 0.25 : 0, hasBack ? "backrest" : null);
          setZone("handL", CONTACT_STATES.APPROACHING, lerp(0.25, 0.40, t), "thighL");
          setZone("handR", CONTACT_STATES.APPROACHING, lerp(0.25, 0.40, t), "thighR");
          break;
        }
        case "Settle": {
          setZone("footL", CONTACT_STATES.SUPPORTED, lerp(0.40, 0.35, t), "ground");
          setZone("footR", CONTACT_STATES.SUPPORTED, lerp(0.40, 0.35, t), "ground");
          setZone("buttockL", CONTACT_STATES.SUPPORTED, lerp(0.96, 1.0, t), "seat");
          setZone("buttockR", CONTACT_STATES.SUPPORTED, lerp(0.96, 1.0, t), "seat");
          setZone("thighL", CONTACT_STATES.SUPPORTED, lerp(0.80, 0.85, t), "seat");
          setZone("thighR", CONTACT_STATES.SUPPORTED, lerp(0.80, 0.85, t), "seat");
          if (hasBack) {
            const bState = t < 0.35 ? CONTACT_STATES.CONTACT : t < 0.75 ? CONTACT_STATES.LOADING : CONTACT_STATES.SUPPORTED;
            setZone("lowerBack", bState, lerp(0.35, 0.75, t), "backrest");
            setZone("upperBack", bState, lerp(0.25, 0.65, t), "backrest");
          } else {
            setZone("lowerBack", CONTACT_STATES.FREE, 0, null);
            setZone("upperBack", CONTACT_STATES.FREE, 0, null);
          }
          const hState = t < 0.45 ? CONTACT_STATES.CONTACT : CONTACT_STATES.SUPPORTED;
          setZone("handL", hState, lerp(0.40, 0.50, t), "thighL");
          setZone("handR", hState, lerp(0.40, 0.50, t), "thighR");
          break;
        }
      }
      return;
    }

    if (mode === "standing_up") {
      switch (stateName) {
        case "Prepare": {
          setZone("buttockL", CONTACT_STATES.SUPPORTED, 1.0, "seat");
          setZone("buttockR", CONTACT_STATES.SUPPORTED, 1.0, "seat");
          setZone("thighL", CONTACT_STATES.SUPPORTED, 0.85, "seat");
          setZone("thighR", CONTACT_STATES.SUPPORTED, 0.85, "seat");
          setZone("footL", CONTACT_STATES.SUPPORTED, lerp(0.35, 0.45, t), "ground");
          setZone("footR", CONTACT_STATES.SUPPORTED, lerp(0.35, 0.45, t), "ground");
          setZone("lowerBack", hasBack ? CONTACT_STATES.UNLOADING : CONTACT_STATES.FREE, hasBack ? lerp(0.75, 0.30, t) : 0, hasBack ? "backrest" : null);
          setZone("upperBack", hasBack ? CONTACT_STATES.UNLOADING : CONTACT_STATES.FREE, hasBack ? lerp(0.65, 0.20, t) : 0, hasBack ? "backrest" : null);
          setZone("handL", CONTACT_STATES.SUPPORTED, 0.55, "thighL");
          setZone("handR", CONTACT_STATES.SUPPORTED, 0.55, "thighR");
          break;
        }
        case "FootAdjustment": {
          setZone("buttockL", CONTACT_STATES.SUPPORTED, 0.98, "seat");
          setZone("buttockR", CONTACT_STATES.SUPPORTED, 0.98, "seat");
          setZone("thighL", CONTACT_STATES.SUPPORTED, 0.80, "seat");
          setZone("thighR", CONTACT_STATES.SUPPORTED, 0.80, "seat");
          setZone("footL", t < 0.5 ? CONTACT_STATES.APPROACHING : CONTACT_STATES.SUPPORTED, lerp(0.35, 0.65, t), "ground");
          setZone("footR", t < 0.5 ? CONTACT_STATES.APPROACHING : CONTACT_STATES.SUPPORTED, lerp(0.35, 0.65, t), "ground");
          setZone("lowerBack", hasBack ? CONTACT_STATES.RELEASED : CONTACT_STATES.FREE, 0, null);
          setZone("upperBack", hasBack ? CONTACT_STATES.RELEASED : CONTACT_STATES.FREE, 0, null);
          setZone("handL", CONTACT_STATES.SUPPORTED, 0.55, "thighL");
          setZone("handR", CONTACT_STATES.SUPPORTED, 0.55, "thighR");
          break;
        }
        case "ForwardLean": {
          setZone("buttockL", CONTACT_STATES.UNLOADING, lerp(0.95, 0.70, t), "seat");
          setZone("buttockR", CONTACT_STATES.UNLOADING, lerp(0.95, 0.70, t), "seat");
          setZone("thighL", CONTACT_STATES.UNLOADING, lerp(0.80, 0.50, t), "seat");
          setZone("thighR", CONTACT_STATES.UNLOADING, lerp(0.80, 0.50, t), "seat");
          setZone("footL", CONTACT_STATES.LOADING, lerp(0.65, 0.85, t), "ground");
          setZone("footR", CONTACT_STATES.LOADING, lerp(0.65, 0.85, t), "ground");
          setZone("lowerBack", CONTACT_STATES.FREE, 0, null);
          setZone("upperBack", CONTACT_STATES.FREE, 0, null);
          setZone("handL", CONTACT_STATES.UNLOADING, lerp(0.55, 0.30, t), "thighL");
          setZone("handR", CONTACT_STATES.UNLOADING, lerp(0.55, 0.30, t), "thighR");
          break;
        }
        case "WeightTransfer": {
          setZone("buttockL", CONTACT_STATES.UNLOADING, lerp(0.70, 0.15, t), "seat");
          setZone("buttockR", CONTACT_STATES.UNLOADING, lerp(0.70, 0.15, t), "seat");
          setZone("thighL", CONTACT_STATES.UNLOADING, lerp(0.50, 0.10, t), "seat");
          setZone("thighR", CONTACT_STATES.UNLOADING, lerp(0.50, 0.10, t), "seat");
          setZone("footL", CONTACT_STATES.SUPPORTED, lerp(0.85, 1.0, t), "ground");
          setZone("footR", CONTACT_STATES.SUPPORTED, lerp(0.85, 1.0, t), "ground");
          setZone("lowerBack", CONTACT_STATES.FREE, 0, null);
          setZone("upperBack", CONTACT_STATES.FREE, 0, null);
          setZone("handL", CONTACT_STATES.UNLOADING, lerp(0.30, 0.05, t), "thighL");
          setZone("handR", CONTACT_STATES.UNLOADING, lerp(0.30, 0.05, t), "thighR");
          break;
        }
        case "SeatRelease": {
          setZone("buttockL", CONTACT_STATES.RELEASED, lerp(0.15, 0.0, t), null);
          setZone("buttockR", CONTACT_STATES.RELEASED, lerp(0.15, 0.0, t), null);
          setZone("thighL", CONTACT_STATES.RELEASED, lerp(0.10, 0.0, t), null);
          setZone("thighR", CONTACT_STATES.RELEASED, lerp(0.10, 0.0, t), null);
          setZone("footL", CONTACT_STATES.SUPPORTED, 1.0, "ground");
          setZone("footR", CONTACT_STATES.SUPPORTED, 1.0, "ground");
          setZone("lowerBack", CONTACT_STATES.FREE, 0, null);
          setZone("upperBack", CONTACT_STATES.FREE, 0, null);
          setZone("handL", CONTACT_STATES.RELEASED, 0, null);
          setZone("handR", CONTACT_STATES.RELEASED, 0, null);
          break;
        }
        case "LegExtension":
        case "Stabilize":
        case "Standing":
        case "Locomotion": {
          setStandingDefaults();
          break;
        }
      }
    }
  }

  function syncErrors(solverContacts) {
    if (!solverContacts) return;
    for (const id of CONTACT_ZONES) {
      if (solverContacts[id]) {
        zones[id].errorMm = solverContacts[id].errorMm;
      }
    }
  }

  function getSnapshot() {
    const out = {};
    for (const id of CONTACT_ZONES) {
      out[id] = { ...zones[id] };
    }
    return out;
  }

  setStandingDefaults();

  return {
    updateForState,
    syncErrors,
    getSnapshot,
    setStandingDefaults,
    setSeatedDefaults,
  };
}
