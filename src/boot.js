const params = new URLSearchParams(window.location.search);
if (params.get("scaleLab") === "1") {
  import("./scaleLab.js").then((m) => m.bootScaleLab());
} else if (params.get("scaleShowcase") === "1") {
  import("./scaleShowcase.js").then((m) => m.bootScaleShowcase());
} else if (params.get("s0Audit") === "1") {
  import("./s0AuditRunner.js").then((m) => m.runS0Audit());
} else {
  import("./main.js");
}
