const params = new URLSearchParams(window.location.search);
if (params.get("scaleLab") === "1") {
  import("../tools/calibration/scaleLab.js").then((m) => m.bootScaleLab());
} else if (params.get("scaleShowcase") === "1") {
  import("../tools/calibration/scaleShowcase.js").then((m) => m.bootScaleShowcase());
} else if (params.get("s0Audit") === "1") {
  import("../tools/calibration/s0AuditRunner.js").then((m) => m.runS0Audit());
} else {
  import("./main.js");
}
