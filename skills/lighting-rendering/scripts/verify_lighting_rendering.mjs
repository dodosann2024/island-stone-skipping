#!/usr/bin/env node
import {
  QUALITY_TIERS,
  VALID_QUALITY_TIERS,
  resolveInitialQualityTier,
  getQualityPreset,
} from "../../../src/qualityConfig.js";

let failures = 0;
const assert = (cond, msg) => {
  if (!cond) { console.error("FAIL:", msg); failures++; }
  else console.log("PASS:", msg);
};

const isPow2 = (n) => Number.isInteger(n) && n > 0 && (n & (n - 1)) === 0;

assert(VALID_QUALITY_TIERS.join(",") === "high,medium,low", "Exactly 3 quality tiers defined: high, medium, low");
for (const t of VALID_QUALITY_TIERS) {
  const c = QUALITY_TIERS[t];
  assert(isPow2(c.sunShadowMapSize) && isPow2(c.cabinShadowMapSize), `Tier ${t} uses power-of-two shadow maps (${c.sunShadowMapSize}/${c.cabinShadowMapSize})`);
  assert(c.dprCap >= 1.0 && c.dprCap <= 2.0, `Tier ${t} DPR cap in [1.0, 2.0] (got ${c.dprCap})`);
}

assert(
  QUALITY_TIERS.high.sunShadowMapSize >= QUALITY_TIERS.medium.sunShadowMapSize &&
  QUALITY_TIERS.medium.sunShadowMapSize >= QUALITY_TIERS.low.sunShadowMapSize,
  "Sun shadow map sizes monotonically decrease high >= medium >= low"
);
assert(
  QUALITY_TIERS.high.dprCap >= QUALITY_TIERS.medium.dprCap &&
  QUALITY_TIERS.medium.dprCap >= QUALITY_TIERS.low.dprCap,
  "DPR caps monotonically decrease high >= medium >= low"
);
assert(QUALITY_TIERS.low.watercolorPost === false && QUALITY_TIERS.high.watercolorPost === true, "Low tier disables multi-pass watercolor post; High preserves it");
assert(resolveInitialQualityTier("?quality=low") === "low", "URL ?quality=low parsed correctly");
assert(resolveInitialQualityTier("") === "high", "Default tier resolves to high");

// Negative fault test
let threw = false;
try { getQualityPreset("ultra_invalid"); } catch { threw = true; }
assert(threw, "Negative fault: invalid quality tier throws error");

console.log(`[verify_lighting_rendering] ${failures === 0 ? "ALL PASSED" : failures + " FAILED"}`);
process.exit(failures === 0 ? 0 : 1);
