// NusaStats — small formatting helpers, one job: make numbers readable.

// Format a number with thousands separators and a fixed decimal count.
function fmtNum(value, decimals) {
  var n = Number(value);
  if (!isFinite(n)) return "—";
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

// Format an indicator's latest value with its unit-aware shape.
function fmtValue(ind) {
  var v = latestValue(ind);
  if (ind.unit === "US$") return "$" + fmtNum(v, 0);
  return fmtNum(v, ind.decimals);
}

// Short change label, e.g. "+0.41 pts" or "-1.57 pts", with an arrow.
function fmtChange(ind, fromYear) {
  var d = changeSince(ind, fromYear);
  var sign = d > 0 ? "+" : (d < 0 ? "−" : "");
  var abs = Math.abs(d);
  var shown = ind.decimals >= 2 ? fmtNum(abs, 2) : fmtNum(abs, 1);
  return sign + shown + " pts";
}

// Is the change in the direction the indicator should move?
function changeIsGood(ind, fromYear) {
  var d = changeSince(ind, fromYear);
  if (d === 0) return null;
  return ind.goodWhen === "up" ? d > 0 : d < 0;
}

// Escape text for safe insertion into HTML.
function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Short unit label used on cards, e.g. "% per year".
function unitLabel(ind) {
  return ind.unit;
}
