// Build data/eu-gdp-population.csv from the Eurostat JSON-stat files in archive/.
//   node scripts/build.mjs        (no dependencies; Node 18+)
// Values and flags are copied as Eurostat gives them; nothing is recalculated or filled in.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const FIRST_YEAR = 2000;

// Year each country joined the EU or its predecessor (the European Economic Community,
// whose treaty took effect on 1 January 1958). Germany joined as West Germany; the former
// East Germany became part of it on reunification in 1990.
const COUNTRIES = [
  ["EU27_2020", "European Union (27 countries from 2020)", ""],
  ["BE", "Belgium", 1958], ["BG", "Bulgaria", 2007], ["CZ", "Czechia", 2004], ["DK", "Denmark", 1973],
  ["DE", "Germany", 1958], ["EE", "Estonia", 2004], ["IE", "Ireland", 1973], ["EL", "Greece", 1981],
  ["ES", "Spain", 1986], ["FR", "France", 1958], ["HR", "Croatia", 2013], ["IT", "Italy", 1958],
  ["CY", "Cyprus", 2004], ["LV", "Latvia", 2004], ["LT", "Lithuania", 2004], ["LU", "Luxembourg", 1958],
  ["HU", "Hungary", 2004], ["MT", "Malta", 2004], ["NL", "Netherlands", 1958], ["AT", "Austria", 1995],
  ["PL", "Poland", 2004], ["PT", "Portugal", 1986], ["RO", "Romania", 2007], ["SI", "Slovenia", 2004],
  ["SK", "Slovakia", 2004], ["FI", "Finland", 1995], ["SE", "Sweden", 1995],
];

// Read a JSON-stat 2.0 dataset into Map("dim1=code|dim2=code|...") -> [value, flag].
function readJsonStat(file) {
  const d = JSON.parse(readFileSync(join(ROOT, "archive", file), "utf8"));
  const codes = d.id.map((k) => {
    const idx = d.dimension[k].category.index;
    const arr = [];
    for (const [c, p] of Object.entries(idx)) arr[p] = c;
    return arr;
  });
  const out = new Map();
  const keys = new Set([...Object.keys(d.value), ...Object.keys(d.status || {})]);
  for (const key of keys) {
    let i = Number(key);
    const lab = {};
    for (let n = d.id.length - 1; n >= 0; n--) {
      lab[d.id[n]] = codes[n][i % d.size[n]];
      i = Math.floor(i / d.size[n]);
    }
    const v = d.value[key];
    out.set(key, { lab, value: v === undefined || v === null ? "" : v, flag: (d.status || {})[key] || "" });
  }
  return { d, obs: [...out.values()] };
}

function index(obs, dim) {
  const m = new Map();
  for (const o of obs) m.set(`${o.lab[dim]}|${o.lab.geo}|${o.lab.time}`, o);
  return m;
}

const gdp = readJsonStat("nama_10_pc.json");
const demo = readJsonStat("demo_gind.json");
const G = index(gdp.obs, "unit");
const P = index(demo.obs, "indic_de");

const lastYear = Math.max(...[...gdp.obs, ...demo.obs].filter((o) => o.value !== "").map((o) => +o.lab.time));
const cols = [
  "geo", "country", "eu_accession_year", "year",
  "gdp_per_capita_pps_index", "gdp_per_capita_pps_index_flag",
  "gdp_per_capita_pps", "gdp_per_capita_pps_flag",
  "population_1jan", "population_1jan_flag",
  "natural_change", "natural_change_flag",
  "net_migration_plus_adjustment", "net_migration_plus_adjustment_flag",
];
const rows = [cols.join(",")];
let n = 0;
for (const [geo, name, joined] of COUNTRIES) {
  for (let y = FIRST_YEAR; y <= lastYear; y++) {
    const get = (m, dim) => m.get(`${dim}|${geo}|${y}`) || { value: "", flag: "" };
    const cells = [
      get(G, "PC_EU27_2020_HAB_MPPS_CP"), get(G, "CP_PPS_EU27_2020_HAB"),
      get(P, "JAN"), get(P, "NATGROW"), get(P, "CNMIGRAT"),
    ];
    if (cells.every((c) => c.value === "" && c.flag === "")) continue;
    rows.push([geo, name, joined, y, ...cells.flatMap((c) => [c.value, c.flag])].join(","));
    n++;
  }
}
writeFileSync(join(ROOT, "data", "eu-gdp-population.csv"), rows.join("\n") + "\n");
console.log(`data/eu-gdp-population.csv  ${n} rows, ${FIRST_YEAR}-${lastYear}`);
