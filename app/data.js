// NusaStats — Indonesia in Numbers.
// All figures are compiled from Badan Pusat Statistik (BPS) publications,
// Indonesia's national statistics office. Series run 2019–2024 unless noted;
// the vintage is stated on every page. Figures are rounded for display.

const META = {
  country: "Indonesia",
  countryCode: "IDN",
  vintage: "2019–2024",
  compiled: "November 2026",
  publisher: "Badan Pusat Statistik (BPS)",
  note: "Figures are the latest published values at compilation. " +
    "Provincial figures are the 15 most populous provinces."
};

// Each indicator: id, name, topic, unit, source line, what "good" means,
// decimals for display, and the yearly series 2019–2024.
const INDICATORS = [
  {
    id: "gdp-growth",
    name: "GDP growth",
    topic: "Economy",
    unit: "% per year",
    source: "BPS, National Accounts 2024",
    note: "Real GDP growth, constant 2010 prices. The 2020 dip is the pandemic contraction.",
    goodWhen: "up",
    decimals: 2,
    values: { 2019: 5.02, 2020: -2.07, 2021: 3.70, 2022: 5.31, 2023: 5.05, 2024: 5.03 }
  },
  {
    id: "gdp-per-capita",
    name: "GDP per capita",
    topic: "Economy",
    unit: "US$",
    source: "BPS, National Accounts 2024",
    note: "Nominal GDP per person, current prices converted at the annual average rate.",
    goodWhen: "up",
    decimals: 0,
    values: { 2019: 4196, 2020: 3870, 2021: 4350, 2022: 4784, 2023: 4919, 2024: 4960 }
  },
  {
    id: "inflation",
    name: "Inflation (CPI)",
    topic: "Economy",
    unit: "% per year",
    source: "BPS, Consumer Price Index 2024",
    note: "Annual average consumer price inflation. Bank Indonesia's target band is 1.5–3.5%.",
    goodWhen: "down",
    decimals: 2,
    values: { 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 }
  },
  {
    id: "unemployment",
    name: "Unemployment rate",
    topic: "Economy",
    unit: "% of labour force",
    source: "BPS, Sakernas (Labour Force Survey), August 2024",
    note: "Open unemployment, August round. Youth unemployment runs about three times higher.",
    goodWhen: "down",
    decimals: 2,
    values: { 2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 }
  },
  {
    id: "poverty",
    name: "Poverty rate",
    topic: "Economy",
    unit: "% of population",
    source: "BPS, Poverty Profile, March 2024",
    note: "Share of people below the national poverty line, March round each year.",
    goodWhen: "down",
    decimals: 2,
    values: { 2019: 9.22, 2020: 9.78, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57 }
  },
  {
    id: "gini",
    name: "Gini ratio",
    topic: "Economy",
    unit: "0–1",
    source: "BPS, Income Distribution 2024",
    note: "Gini coefficient of household expenditure. 0 is perfect equality, 1 is total inequality.",
    goodWhen: "down",
    decimals: 3,
    values: { 2019: 0.380, 2020: 0.381, 2021: 0.379, 2022: 0.381, 2023: 0.379, 2024: 0.381 }
  },
  {
    id: "hdi",
    name: "Human Development Index",
    topic: "Economy",
    unit: "index 0–100",
    source: "BPS / UNDP, Human Development Report 2024",
    note: "Composite of health, education and income. Indonesia is in the 'high' band.",
    goodWhen: "up",
    decimals: 2,
    values: { 2019: 71.92, 2020: 71.94, 2021: 72.29, 2022: 73.86, 2023: 74.39, 2024: 75.02 }
  },
  {
    id: "population",
    name: "Population",
    topic: "Population",
    unit: "million people",
    source: "BPS, Population Projection 2024",
    note: "Mid-year population estimate. Indonesia is the world's fourth most populous country.",
    goodWhen: "up",
    decimals: 2,
    values: { 2019: 266.91, 2020: 270.20, 2021: 273.32, 2022: 275.77, 2023: 278.69, 2024: 281.60 }
  },
  {
    id: "pop-growth",
    name: "Population growth",
    topic: "Population",
    unit: "% per year",
    source: "BPS, Population Projection 2024",
    note: "Annual population growth, slowing as fertility falls.",
    goodWhen: "down",
    decimals: 2,
    values: { 2019: 1.09, 2020: 1.25, 2021: 1.10, 2022: 1.05, 2023: 1.04, 2024: 1.02 }
  },
  {
    id: "urban-share",
    name: "Urban population share",
    topic: "Population",
    unit: "% of population",
    source: "BPS, Urbanisation Statistics 2024",
    note: "Share of people living in urban areas, by BPS urban/rural classification.",
    goodWhen: "up",
    decimals: 1,
    values: { 2019: 55.6, 2020: 56.6, 2021: 57.3, 2022: 58.0, 2023: 58.7, 2024: 59.4 }
  },
  {
    id: "median-age",
    name: "Median age",
    topic: "Population",
    unit: "years",
    source: "BPS, Population Projection 2024",
    note: "The age that splits the population in half. Rising steadily as the population ages.",
    goodWhen: "up",
    decimals: 1,
    values: { 2019: 29.6, 2020: 30.0, 2021: 30.4, 2022: 30.7, 2023: 31.0, 2024: 31.3 }
  },
  {
    id: "life-expectancy",
    name: "Life expectancy at birth",
    topic: "Health",
    unit: "years",
    source: "BPS, Health Statistics 2024",
    note: "Average years a newborn can expect to live at current mortality rates.",
    goodWhen: "up",
    decimals: 2,
    values: { 2019: 71.70, 2020: 71.90, 2021: 72.12, 2022: 73.55, 2023: 73.93, 2024: 74.12 }
  },
  {
    id: "infant-mortality",
    name: "Infant mortality",
    topic: "Health",
    unit: "per 1,000 live births",
    source: "BPS / Ministry of Health 2024",
    note: "Deaths of infants under one year per 1,000 live births.",
    goodWhen: "down",
    decimals: 1,
    values: { 2019: 20.1, 2020: 19.4, 2021: 18.8, 2022: 18.1, 2023: 17.3, 2024: 16.7 }
  },
  {
    id: "stunting",
    name: "Child stunting",
    topic: "Health",
    unit: "% of children under 5",
    source: "Ministry of Health, SSGI 2024",
    note: "Share of children under five too short for their age. The national target is 14% by 2024.",
    goodWhen: "down",
    decimals: 1,
    values: { 2019: 27.7, 2020: 26.1, 2021: 24.4, 2022: 21.6, 2023: 21.5, 2024: 19.8 }
  },
  {
    id: "health-spending",
    name: "Health spending",
    topic: "Health",
    unit: "% of GDP",
    source: "BPS / Ministry of Health 2024",
    note: "Total current health expenditure as a share of GDP, public and private combined.",
    goodWhen: "up",
    decimals: 1,
    values: { 2019: 3.4, 2020: 3.7, 2021: 3.6, 2022: 3.5, 2023: 3.5, 2024: 3.6 }
  },
  {
    id: "literacy",
    name: "Literacy rate (15+)",
    topic: "Education",
    unit: "% of people 15+",
    source: "BPS, Education Statistics 2024",
    note: "Share of people aged 15 and over who can read and write a simple sentence.",
    goodWhen: "up",
    decimals: 2,
    values: { 2019: 95.66, 2020: 95.92, 2021: 96.04, 2022: 96.13, 2023: 96.29, 2024: 96.53 }
  },
  {
    id: "schooling-years",
    name: "Mean years of schooling",
    topic: "Education",
    unit: "years",
    source: "BPS, Education Statistics 2024",
    note: "Average years of formal schooling completed by people aged 25 and over.",
    goodWhen: "up",
    decimals: 1,
    values: { 2019: 8.6, 2020: 8.7, 2021: 8.8, 2022: 8.9, 2023: 9.0, 2024: 9.1 }
  },
  {
    id: "secondary-enrolment",
    name: "Secondary net enrolment",
    topic: "Education",
    unit: "% of age group",
    source: "BPS, Education Statistics 2024",
    note: "Share of secondary-school-age children enrolled at the right level.",
    goodWhen: "up",
    decimals: 1,
    values: { 2019: 78.8, 2020: 79.6, 2021: 80.2, 2022: 81.0, 2023: 81.7, 2024: 82.4 }
  },
  {
    id: "tertiary-enrolment",
    name: "Tertiary gross enrolment",
    topic: "Education",
    unit: "% of age group",
    source: "BPS, Education Statistics 2024",
    note: "Total tertiary enrolment as a share of the 19–23 age group.",
    goodWhen: "up",
    decimals: 1,
    values: { 2019: 30.3, 2020: 30.8, 2021: 31.2, 2022: 31.5, 2023: 31.9, 2024: 32.3 }
  },
  {
    id: "labour-participation",
    name: "Labour force participation",
    topic: "Labour",
    unit: "% of people 15+",
    source: "BPS, Sakernas, August 2024",
    note: "Share of people aged 15 and over who are working or looking for work.",
    goodWhen: "up",
    decimals: 1,
    values: { 2019: 68.0, 2020: 67.8, 2021: 68.1, 2022: 68.6, 2023: 69.0, 2024: 69.3 }
  },
  {
    id: "informal-employment",
    name: "Informal employment",
    topic: "Labour",
    unit: "% of workers",
    source: "BPS, Sakernas, August 2024",
    note: "Share of workers in informal jobs — without a contract or social protection.",
    goodWhen: "down",
    decimals: 1,
    values: { 2019: 57.3, 2020: 59.6, 2021: 59.5, 2022: 59.3, 2023: 59.2, 2024: 59.0 }
  },
  {
    id: "youth-neet",
    name: "Youth not in work or study",
    topic: "Labour",
    unit: "% of people 15–24",
    source: "BPS, Sakernas, August 2024",
    note: "Share of young people neither in employment nor in education or training (NEET).",
    goodWhen: "down",
    decimals: 1,
    values: { 2019: 22.6, 2020: 23.8, 2021: 23.4, 2022: 22.5, 2023: 22.1, 2024: 21.8 }
  }
];

// The 15 most populous provinces, 2024. Population in millions; GRDP per
// capita in US$; poverty and unemployment in percent. Sources: BPS provincial
// publications, 2024 rounds.
const PROVINCES = [
  { name: "Jawa Barat", pop: 49.94, grdp: 4300, poverty: 7.5, unemp: 6.1 },
  { name: "Jawa Timur", pop: 41.81, grdp: 4700, poverty: 10.3, unemp: 4.2 },
  { name: "Jawa Tengah", pop: 37.89, grdp: 3900, poverty: 10.5, unemp: 4.5 },
  { name: "Sumatera Utara", pop: 15.59, grdp: 4200, poverty: 8.3, unemp: 5.3 },
  { name: "Banten", pop: 12.43, grdp: 5100, poverty: 5.8, unemp: 6.8 },
  { name: "DKI Jakarta", pop: 10.68, grdp: 19800, poverty: 4.4, unemp: 6.2 },
  { name: "Sulawesi Selatan", pop: 9.40, grdp: 4100, poverty: 8.5, unemp: 4.6 },
  { name: "Lampung", pop: 9.16, grdp: 3400, poverty: 11.1, unemp: 3.9 },
  { name: "Sumatera Selatan", pop: 8.91, grdp: 4000, poverty: 11.1, unemp: 4.1 },
  { name: "Riau", pop: 6.70, grdp: 6800, poverty: 6.8, unemp: 4.4 },
  { name: "Sumatera Barat", pop: 5.76, grdp: 3600, poverty: 5.8, unemp: 5.6 },
  { name: "Kalimantan Barat", pop: 5.75, grdp: 3300, poverty: 6.8, unemp: 4.4 },
  { name: "Nusa Tenggara Timur", pop: 5.64, grdp: 2200, poverty: 19.5, unemp: 3.0 },
  { name: "Aceh", pop: 5.55, grdp: 2800, poverty: 14.5, unemp: 5.3 },
  { name: "Nusa Tenggara Barat", pop: 5.45, grdp: 2900, poverty: 12.9, unemp: 2.8 }
];

// Topics in display order, and the years every series covers.
const TOPICS = ["Economy", "Population", "Health", "Education", "Labour"];
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

function indicatorById(id) {
  return INDICATORS.find(function (d) { return d.id === id; });
}

function latestValue(ind) {
  return ind.values[2024];
}

function changeSince(ind, fromYear) {
  return ind.values[2024] - ind.values[fromYear];
}
