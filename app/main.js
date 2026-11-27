// NusaStats — bootstrap. Renders the first route once the DOM is ready.
function boot() {
  renderRoute();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

// Expose a tiny handle for the screenshot and test scripts.
window.NusaStats = {
  version: "1.0.0",
  indicators: INDICATORS.length,
  provinces: PROVINCES.length
};
