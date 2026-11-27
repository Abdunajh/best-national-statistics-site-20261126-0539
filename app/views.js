// NusaStats — page renderers. Each route renders into #app.
// All controls are real: nav, topic pills, indicator selection,
// province sorting, data filters and the CSV download all work.

function changeChip(ind) {
  var good = changeIsGood(ind, 2019);
  var cls = good === null ? "flat" : (good ? "good" : "bad");
  var d = changeSince(ind, 2019);
  var arrow = d > 0 ? "▲" : (d < 0 ? "▼" : "→");
  return '<div class="change ' + cls + '">' + arrow + ' ' +
    fmtChange(ind, 2019) + ' since 2019</div>';
}

function headlineCard(ind) {
  var vals = YEARS.map(function (y) { return ind.values[y]; });
  var good = changeIsGood(ind, 2019);
  var color = good === false ? "#b91c1c" : "#0f766e";
  return '<div class="card">' +
    '<h3>' + esc(ind.name) + '</h3>' +
    '<div class="big">' + fmtValue(ind) + ' <span class="unit">' + esc(ind.unit) + '</span></div>' +
    changeChip(ind) +
    '<div class="spark">' + sparkline(vals, 260, 44, color) + '</div>' +
    '<a class="more" href="#/indicators/' + ind.id + '">See the trend →</a>' +
    '</div>';
}

function renderDashboard() {
  var picks = ["population", "gdp-per-capita", "unemployment", "inflation",
    "life-expectancy", "literacy"];
  var cards = picks.map(function (id) {
    return headlineCard(indicatorById(id));
  }).join("");
  var gdp = indicatorById("gdp-growth");
  var top = PROVINCES.slice(0, 5).map(function (p) {
    return '<tr><td>' + esc(p.name) + '</td><td class="num">' +
      fmtNum(p.pop, 2) + '</td><td class="num">' + fmtNum(p.poverty, 1) +
      '%</td></tr>';
  }).join("");
  return '<p class="kicker">National statistics · Indonesia</p>' +
    '<h1>Indonesia in numbers</h1>' +
    '<p class="lede">The headline figures for the world’s fourth most populous ' +
    'country — population, economy, health, education and work — from ' +
    'Badan Pusat Statistik (BPS), 2019–2024. Pick any card to see its full trend.</p>' +
    '<div class="cards">' + cards + '</div>' +
    '<div class="grid-2">' +
    '<section class="panel"><h2>GDP growth, 2019–2024</h2>' +
    '<p class="chart-sub">Real GDP growth, % per year. The 2020 dip is the pandemic contraction; ' +
    'growth has held above 5% since 2022.</p>' +
    lineChart(gdp, 620, 300) +
    '<p class="source-note">Source: ' + esc(gdp.source) + '</p></section>' +
    '<section class="panel"><h2>Largest provinces</h2>' +
    '<p class="chart-sub">Population in millions and poverty rate, 2024.</p>' +
    '<div class="table-wrap"><table class="data"><thead><tr>' +
    '<th>Province</th><th class="num">Population</th><th class="num">Poverty</th>' +
    '</tr></thead><tbody>' + top + '</tbody></table></div>' +
    '<p class="source-note"><a href="#/regions">Compare all 15 provinces →</a></p></section>' +
    '</div>' +
    '<div class="note-box"><h3>How to read this site</h3>' +
    '<p>Every figure names its source and year. “Good” and “bad” changes are ' +
    'judged against what the indicator should do — unemployment falling is ' +
    'good, inflation rising is not. The <a href="#/data">Data &amp; Method</a> ' +
    'page lists every figure, its source, and how it was compiled.</p></div>';
}

// Indicators page: topic pills filter the list; clicking an indicator
// selects it and shows its chart, yearly table and source.
var selectedTopic = "All";
var selectedIndicator = "gdp-growth";

function renderIndicators() {
  var topics = ["All"].concat(TOPICS);
  var pills = topics.map(function (t) {
    var cls = t === selectedTopic ? "pill active" : "pill";
    return '<button class="' + cls + '" data-topic="' + esc(t) + '">' + esc(t) + '</button>';
  }).join("");
  var list = INDICATORS.filter(function (ind) {
    return selectedTopic === "All" || ind.topic === selectedTopic;
  }).map(function (ind) {
    var cls = ind.id === selectedIndicator ? "ind-row selected" : "ind-row";
    return '<div class="' + cls + '" data-indicator="' + ind.id + '" tabindex="0">' +
      '<div><div class="topic">' + esc(ind.topic) + '</div>' +
      '<div class="name">' + esc(ind.name) + '</div></div>' +
      '<div class="value">' + fmtValue(ind) +
      '<small>' + esc(ind.unit) + ' · 2024</small></div></div>';
  }).join("");
  var ind = indicatorById(selectedIndicator) || INDICATORS[0];
  var rows = YEARS.map(function (y) {
    return '<tr><td>' + y + '</td><td class="num">' + fmtNum(ind.values[y], ind.decimals) +
      '</td></tr>';
  }).join("");
  return '<p class="kicker">Browse by topic</p>' +
    '<h1>Indicators</h1>' +
    '<p class="lede">Twenty-two headline indicators across five topics. ' +
    'Filter by topic, then pick an indicator to see its trend, yearly values and source.</p>' +
    '<div class="pills" id="topic-pills">' + pills + '</div>' +
    '<div class="grid-2">' +
    '<div class="ind-list" id="ind-list">' + list + '</div>' +
    '<section class="panel"><h2>' + esc(ind.name) + '</h2>' +
    '<p class="chart-sub">' + esc(ind.unit) + ' · ' + esc(ind.source) + '</p>' +
    lineChart(ind, 560, 280) +
    '<div class="table-wrap"><table class="data"><thead><tr><th>Year</th>' +
    '<th class="num">Value</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="source-note">' + esc(ind.note) + '</p></section>' +
    '</div>';
}

function bindIndicators() {
  var pills = document.getElementById("topic-pills");
  if (pills) {
    pills.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-topic]");
      if (!btn) return;
      selectedTopic = btn.getAttribute("data-topic");
      renderRoute();
    });
  }
  var list = document.getElementById("ind-list");
  if (list) {
    list.addEventListener("click", function (ev) {
      var row = ev.target.closest("[data-indicator]");
      if (!row) return;
      selectedIndicator = row.getAttribute("data-indicator");
      renderRoute();
    });
    list.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      var row = ev.target.closest("[data-indicator]");
      if (!row) return;
      ev.preventDefault();
      selectedIndicator = row.getAttribute("data-indicator");
      renderRoute();
    });
  }
}

// Regions page: the 15 most populous provinces, sortable by any column,
// plus a bar chart of the ten largest by population.
var regionSort = { key: "pop", dir: -1 };

function renderRegions() {
  var rows = PROVINCES.slice().sort(function (a, b) {
    var av = a[regionSort.key], bv = b[regionSort.key];
    var d = typeof av === "string" ? av.localeCompare(bv) : av - bv;
    return regionSort.dir * d;
  });
  function sortHead(key, label, num) {
    var arrow = regionSort.key === key ? (regionSort.dir === 1 ? " ↑" : " ↓") : "";
    return '<th class="' + (num ? "num" : "") + '"><button data-sort="' + key + '">' +
      label + arrow + '</button></th>';
  }
  var body = rows.map(function (p) {
    return '<tr><td>' + esc(p.name) + '</td>' +
      '<td class="num">' + fmtNum(p.pop, 2) + '</td>' +
      '<td class="num">$' + fmtNum(p.grdp, 0) + '</td>' +
      '<td class="num">' + fmtNum(p.poverty, 1) + '%</td>' +
      '<td class="num">' + fmtNum(p.unemp, 1) + '%</td></tr>';
  }).join("");
  var top10 = PROVINCES.slice(0, 10).map(function (p) {
    return { label: p.name, value: p.pop, display: fmtNum(p.pop, 1) + "m" };
  });
  var maxPop = PROVINCES[0].pop;
  return '<p class="kicker">Provinces compared</p>' +
    '<h1>Regions</h1>' +
    '<p class="lede">The 15 most populous of Indonesia’s 38 provinces, 2024. ' +
    'Click any column heading to sort — Java is home to more than half the country.</p>' +
    '<div class="grid-2">' +
    '<section class="panel"><h2>Population, top 10 provinces</h2>' +
    '<p class="chart-sub">Millions of people, 2024. West Java alone holds about 50 million.</p>' +
    barChart(top10, 560, maxPop, "#0f766e") +
    '<p class="source-note">Source: BPS, Population Projection 2024</p></section>' +
    '<section class="panel"><h2>Richest and poorest</h2>' +
    '<p class="chart-sub">Jakarta’s GRDP per capita is about nine times East Nusa Tenggara’s — ' +
    'the widest gap in the table. Poverty is highest in the east.</p>' +
    '<p>Highest GRDP per capita: <strong>DKI Jakarta, $19,800</strong>. ' +
    'Lowest: <strong>Nusa Tenggara Timur, $2,200</strong>.</p>' +
    '<p>Highest poverty: <strong>Nusa Tenggara Timur, 19.5%</strong>. ' +
    'Lowest: <strong>DKI Jakarta, 4.4%</strong>.</p>' +
    '<p>Lowest unemployment: <strong>Nusa Tenggara Barat, 2.8%</strong>. ' +
    'Highest: <strong>Banten, 6.8%</strong>.</p>' +
    '<p class="source-note">Sources: BPS provincial publications, 2024 rounds.</p></section>' +
    '</div>' +
    '<h2>All 15 provinces</h2>' +
    '<div class="table-wrap"><table class="data"><thead><tr>' +
    sortHead("name", "Province", false) +
    sortHead("pop", "Population (m)", true) +
    sortHead("grdp", "GRDP / capita", true) +
    sortHead("poverty", "Poverty %", true) +
    sortHead("unemp", "Unemployment %", true) +
    '</tr></thead><tbody>' + body + '</tbody></table></div>' +
    '<p class="source-note">Population in millions; GRDP per capita in US$; ' +
    'poverty and unemployment in percent. 2024, BPS.</p>';
}

function bindRegions() {
  var app = document.getElementById("app");
  var heads = app.querySelectorAll("[data-sort]");
  heads.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-sort");
      if (regionSort.key === key) {
        regionSort.dir = -regionSort.dir;
      } else {
        regionSort = { key: key, dir: key === "name" ? 1 : -1 };
      }
      renderRoute();
    });
  });
}

// Data page: every indicator figure in one searchable table, a working
// CSV download, and the methodology — sources, vintage and caveats.
var dataQuery = "";
var dataTopic = "All";

function renderData() {
  var topics = ["All"].concat(TOPICS);
  var opts = topics.map(function (t) {
    return '<option value="' + esc(t) + '"' + (t === dataTopic ? " selected" : "") +
      '>' + esc(t) + '</option>';
  }).join("");
  var q = dataQuery.trim().toLowerCase();
  var rows = [];
  INDICATORS.forEach(function (ind) {
    if (dataTopic !== "All" && ind.topic !== dataTopic) return;
    if (q && ind.name.toLowerCase().indexOf(q) === -1) return;
    YEARS.forEach(function (y) {
      rows.push('<tr><td>' + esc(ind.name) + '</td><td>' + esc(ind.topic) + '</td>' +
        '<td class="num">' + y + '</td><td class="num">' +
        fmtNum(ind.values[y], ind.decimals) + '</td><td>' + esc(ind.unit) + '</td>' +
        '<td>' + esc(ind.source) + '</td></tr>');
    });
  });
  return '<p class="kicker">Every figure, in one place</p>' +
    '<h1>Data &amp; Method</h1>' +
    '<p class="lede">All ' + (INDICATORS.length * YEARS.length) + ' yearly figures behind ' +
    'this site, with their sources. Filter by topic or search by name, and ' +
    'download the whole table as a CSV file.</p>' +
    '<div class="controls">' +
    '<label for="data-topic">Topic</label>' +
    '<select id="data-topic">' + opts + '</select>' +
    '<label for="data-search">Search</label>' +
    '<input type="search" id="data-search" placeholder="e.g. inflation" value="' +
    esc(dataQuery) + '">' +
    '<button class="action" id="download-csv">Download CSV</button>' +
    '</div>' +
    '<p class="source-note">' + rows.length + ' rows shown.</p>' +
    '<div class="table-wrap"><table class="data"><thead><tr>' +
    '<th>Indicator</th><th>Topic</th><th class="num">Year</th>' +
    '<th class="num">Value</th><th>Unit</th><th>Source</th>' +
    '</tr></thead><tbody>' + rows.join("") + '</tbody></table></div>' +
    '<h2>Methodology</h2>' +
    '<div class="note-box"><h3>Where the numbers come from</h3>' +
    '<p>Every figure is taken from a Badan Pusat Statistik (BPS) publication — ' +
    'the National Accounts, the Labour Force Survey (Sakernas), the Consumer ' +
    'Price Index, the Poverty Profile, and provincial statistical yearbooks — ' +
    'or from the Ministry of Health’s national nutrition survey (SSGI) where ' +
    'noted. The vintage is 2019–2024; the latest published value at compilation ' +
    '(November 2026) is shown for each indicator.</p>' +
    '<p>Figures are rounded for display: two decimals for rates, one for ' +
    'shares, whole dollars for per-capita GDP. Provincial GRDP per capita is ' +
    'converted at the annual average rupiah rate. Nothing here is estimated by ' +
    'this site — where a survey round was skipped (2020 fieldwork), the published ' +
    'figure for that year is used as printed.</p>' +
    '<p>This site is an independent compilation. It is not affiliated with BPS ' +
    'and does not republish BPS text or branding; indicator names and notes are ' +
    'written for this site.</p></div>';
}

function buildCsv() {
  var lines = ["indicator,topic,year,value,unit,source"];
  INDICATORS.forEach(function (ind) {
    YEARS.forEach(function (y) {
      lines.push('"' + ind.name + '","' + ind.topic + '",' + y + ',' +
        ind.values[y] + ',"' + ind.unit + '","' + ind.source + '"');
    });
  });
  return lines.join("\n");
}

function bindData() {
  var topic = document.getElementById("data-topic");
  if (topic) {
    topic.addEventListener("change", function () {
      dataTopic = topic.value;
      renderRoute();
    });
  }
  var search = document.getElementById("data-search");
  if (search) {
    search.addEventListener("input", function () {
      dataQuery = search.value;
      renderRoute();
      var again = document.getElementById("data-search");
      if (again) {
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
      }
    });
  }
  var dl = document.getElementById("download-csv");
  if (dl) {
    dl.addEventListener("click", function () {
      var blob = new Blob([buildCsv()], { type: "text/csv" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "nusastats-indonesia-2019-2024.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }
}
