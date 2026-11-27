// NusaStats — SVG charts, drawn by hand. No library, no network.
// Every chart is a function that returns an SVG string.

function svgOpen(w, h, label) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" role="img" ' +
    'aria-label="' + esc(label) + '" preserveAspectRatio="xMidYMid meet">';
}

// A small sparkline: the series as a line with a soft area fill.
function sparkline(values, w, h, color) {
  var min = Math.min.apply(null, values);
  var max = Math.max.apply(null, values);
  var span = (max - min) || 1;
  var pad = 4;
  function px(i) {
    return pad + (i / (values.length - 1)) * (w - pad * 2);
  }
  function py(v) {
    return h - pad - ((v - min) / span) * (h - pad * 2);
  }
  var line = values.map(function (v, i) {
    return (i === 0 ? "M" : "L") + px(i).toFixed(1) + " " + py(v).toFixed(1);
  }).join(" ");
  var area = line + " L" + px(values.length - 1).toFixed(1) + " " + (h - pad) +
    " L" + px(0).toFixed(1) + " " + (h - pad) + " Z";
  return svgOpen(w, h, "trend") +
    '<path d="' + area + '" fill="' + color + '" fill-opacity="0.12" stroke="none"/>' +
    '<path d="' + line + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="' + px(values.length - 1).toFixed(1) + '" cy="' + py(values[values.length - 1]).toFixed(1) +
    '" r="3" fill="' + color + '"/></svg>';
}

// A full line chart with axes, gridlines and year labels.
function lineChart(ind, w, h) {
  var vals = YEARS.map(function (y) { return ind.values[y]; });
  var min = Math.min.apply(null, vals);
  var max = Math.max.apply(null, vals);
  var span = (max - min) || 1;
  min -= span * 0.15;
  max += span * 0.15;
  span = max - min;
  var left = 52, right = 14, top = 14, bottom = 28;
  function px(i) {
    return left + (i / (vals.length - 1)) * (w - left - right);
  }
  function py(v) {
    return top + (1 - (v - min) / span) * (h - top - bottom);
  }
  var out = svgOpen(w, h, ind.name + " 2019–2024");
  var grid = 4;
  for (var g = 0; g <= grid; g++) {
    var gy = top + (g / grid) * (h - top - bottom);
    var gv = max - (g / grid) * span;
    out += '<line x1="' + left + '" y1="' + gy.toFixed(1) + '" x2="' + (w - right) +
      '" y2="' + gy.toFixed(1) + '" stroke="#e3e8ec" stroke-width="1"/>';
    out += '<text x="' + (left - 6) + '" y="' + (gy + 4).toFixed(1) +
      '" text-anchor="end" font-size="11" fill="#64748b">' +
      fmtNum(gv, ind.decimals) + '</text>';
  }
  YEARS.forEach(function (y, i) {
    out += '<text x="' + px(i).toFixed(1) + '" y="' + (h - 8) +
      '" text-anchor="middle" font-size="11" fill="#64748b">' + y + '</text>';
  });
  var line = vals.map(function (v, i) {
    return (i === 0 ? "M" : "L") + px(i).toFixed(1) + " " + py(v).toFixed(1);
  }).join(" ");
  out += '<path d="' + line + '" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round"/>';
  vals.forEach(function (v, i) {
    out += '<circle cx="' + px(i).toFixed(1) + '" cy="' + py(v).toFixed(1) +
      '" r="4" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>';
    out += '<text x="' + px(i).toFixed(1) + '" y="' + (py(v) - 9).toFixed(1) +
      '" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">' +
      fmtNum(v, ind.decimals) + '</text>';
  });
  return out + '</svg>';
}

// Horizontal bars: label on the left, bar, value on the right.
// rows: [{label, value, display}], maxValue scales the bars.
function barChart(rows, w, maxValue, color) {
  var rowH = 30, labelW = 150, valueW = 64, top = 6;
  var h = top + rows.length * rowH + 6;
  var out = svgOpen(w, h, "bar chart");
  rows.forEach(function (row, i) {
    var y = top + i * rowH;
    var barW = Math.max(2, ((w - labelW - valueW - 12) * row.value) / maxValue);
    out += '<text x="0" y="' + (y + 15) + '" font-size="12" fill="#0f172a">' +
      esc(row.label) + '</text>';
    out += '<rect x="' + labelW + '" y="' + (y + 3) + '" width="' + barW.toFixed(1) +
      '" height="16" rx="3" fill="' + color + '"/>';
    out += '<text x="' + (labelW + barW + 8).toFixed(1) + '" y="' + (y + 15) +
      '" font-size="12" font-weight="600" fill="#0f172a">' + esc(row.display) + '</text>';
  });
  return out + '</svg>';
}
