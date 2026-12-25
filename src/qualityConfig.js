/**
 * Quality Tiers & Performance Budget Configuration (V4.0 Stage 14A — DEF-019)
 *
 * Provides deterministic High / Medium / Low rendering tiers selectable via:
 *   - URL query parameter: ?quality=high | ?quality=medium | ?quality=low
 *   - Runtime API: window.__GAME__.setQualityTier(tier) / getQualityTier() / getQualityConfig()
 *
 * Default tier is "high" so all golden visual baselines and acceptance tests remain 100% identical.
 * Note: Real hardware GPU FPS on target devices is tracked separately as 待真机 GPU 验证
 * (CI box runs headless SwiftShader software WebGL).
 */

export const QUALITY_TIERS = Object.freeze({
  high: Object.freeze({
    id: "high",
    label: "High",
    dprCap: 2.0,
    sunShadowMapSize: 2048,
    cabinShadowMapSize: 1024,
    hearthShadowMapSize: 512,
    hearthCastShadow: true,
    watercolorPost: true,
    waterRefractionPass: true,
    particleScale: 1.0,
    xpbdSubsteps: 4,
    fogDensityScale: 1.0,
    targetSinglePassDrawCalls: 210,
    targetFullFrameDrawCalls: 620,
    targetJsHeapMb: 180,
  }),
  medium: Object.freeze({
    id: "medium",
    label: "Medium",
    dprCap: 1.5,
    sunShadowMapSize: 1024,
    cabinShadowMapSize: 512,
    hearthShadowMapSize: 256,
    hearthCastShadow: true,
    watercolorPost: true,
    waterRefractionPass: true,
    particleScale: 0.6,
    xpbdSubsteps: 3,
    fogDensityScale: 1.05,
    targetSinglePassDrawCalls: 180,
    targetFullFrameDrawCalls: 500,
    targetJsHeapMb: 160,
  }),
  low: Object.freeze({
    id: "low",
    label: "Low",
    dprCap: 1.0,
    sunShadowMapSize: 512,
    cabinShadowMapSize: 256,
    hearthShadowMapSize: 256,
    hearthCastShadow: false,
    watercolorPost: false,
    waterRefractionPass: false,
    particleScale: 0.25,
    xpbdSubsteps: 2,
    fogDensityScale: 1.15,
    targetSinglePassDrawCalls: 150,
    targetFullFrameDrawCalls: 220,
    targetJsHeapMb: 140,
  }),
});

export const VALID_QUALITY_TIERS = Object.freeze(["high", "medium", "low"]);

export function normalizeQualityTier(raw) {
  const s = String(raw || "").trim().toLowerCase();
  if (s === "high" || s === "medium" || s === "low") return s;
  return null;
}

export function resolveInitialQualityTier(searchString) {
  const src =
    typeof searchString === "string"
      ? searchString
      : typeof window !== "undefined" && window.location
        ? window.location.search
        : "";
  try {
    const params = new URLSearchParams(src);
    const parsed = normalizeQualityTier(params.get("quality"));
    if (parsed) return parsed;
  } catch {
    // fallback to high
  }
  return "high";
}

export function getQualityPreset(tier) {
  const norm = normalizeQualityTier(tier);
  if (!norm) {
    throw new Error(`Invalid quality tier "${tier}". Expected one of: ${VALID_QUALITY_TIERS.join(", ")}`);
  }
  return QUALITY_TIERS[norm];
}
