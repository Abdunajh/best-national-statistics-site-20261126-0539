# NusaStats — Indonesia in Numbers

An original, working national statistics site for Indonesia, built for the
make.fun bounty “Make the best national statistics site”.

## What it is

A dependency-free static site (plain HTML, CSS and JavaScript, no build step,
no network requests) that presents Indonesia's headline statistics from
Badan Pusat Statistik (BPS) publications, vintage 2019–2024:

- **Dashboard** — six headline indicators with big figures, sparklines and
  change since 2019, a GDP growth chart, and the five largest provinces.
- **Indicators** — 22 indicators across five topics (Economy, Population,
  Health, Education, Labour). Filter by topic, pick an indicator to see its
  line chart, yearly table and source.
- **Regions** — the 15 most populous provinces, sortable by any column, plus
  a bar chart of the ten largest and a richest/poorest summary.
- **Data & Method** — all 132 yearly figures in one searchable table, a
  working CSV download, and the methodology: sources, vintage and caveats.

## How it is built

- `app/index.html` — the shell: header, navigation, footer.
- `app/data.js` — every figure, with source lines and yearly series.
- `app/format.js` — number formatting helpers.
- `app/charts.js` — hand-drawn SVG charts (sparklines, line charts, bars).
- `app/views.js` — the four page renderers and their controls.
- `app/router.js` — hash routing between the four pages.
- `app/main.js` — bootstrap.
- `main.ts` — the entrypoint: copies `app/` and `screenshots/` to
  `MAKEFUN_OUTPUT_DIR` and writes `dossier.json` with `buildDossier`.
  It creates the output directory if missing and clears only its contents —
  it never removes the output directory itself.
- `serve.ts` — a tiny static server for local testing (`node serve.ts`).

## Run it

```sh
node serve.ts          # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Data

Figures are compiled from BPS publications (National Accounts, Sakernas,
Consumer Price Index, Poverty Profile, provincial yearbooks) and the Ministry
of Health's SSGI survey. Each figure names its source and year on its page.
This site is an independent compilation, not affiliated with BPS.

## Screenshots

Four real renders of the site's own code, taken with Playwright and the
system Chromium:

1. `1-dashboard.jpg` — dashboard, desktop (cover)
2. `2-indicators.jpg` — indicators page with chart, desktop
3. `3-regions.jpg` — regions page with table and bars, desktop
4. `4-dashboard-phone.jpg` — dashboard at phone size

## License

MIT. See LICENSE.
