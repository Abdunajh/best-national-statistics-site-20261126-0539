// NusaStats — hash router. Routes: #/ (dashboard), #/indicators[/id],
// #/regions, #/data. Renders into #app and marks the active nav link.

function currentRoute() {
  var hash = window.location.hash || "#/";
  var path = hash.replace(/^#\/?/, "");
  var parts = path.split("/").filter(function (p) { return p.length > 0; });
  return { page: parts[0] || "dashboard", arg: parts[1] || null };
}

function renderRoute() {
  var route = currentRoute();
  var app = document.getElementById("app");
  var html = "";
  var page = route.page;
  if (page === "indicators") {
    if (route.arg && indicatorById(route.arg)) {
      selectedIndicator = route.arg;
    }
    html = renderIndicators();
  } else if (page === "regions") {
    html = renderRegions();
  } else if (page === "data") {
    html = renderData();
  } else {
    page = "dashboard";
    html = renderDashboard();
  }
  app.innerHTML = html;
  markNav(page);
  if (page === "indicators") bindIndicators();
  if (page === "regions") bindRegions();
  if (page === "data") bindData();
  window.scrollTo(0, 0);
}

function markNav(page) {
  var links = document.querySelectorAll("[data-nav]");
  links.forEach(function (a) {
    if (a.getAttribute("data-nav") === page) {
      a.classList.add("active");
    } else {
      a.classList.remove("active");
    }
  });
}

window.addEventListener("hashchange", renderRoute);
