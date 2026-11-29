// Download the Eurostat extracts this dataset is built from into archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// Data files (required; the build reads these), from the Eurostat dissemination API
// (JSON-stat 2.0, keyless):
//   nama_10_pc.json   GDP per capita (B1GQ), in PPS and as % of the EU27_2020 total per capita (PPS)
//   demo_gind.json    population on 1 January (JAN), natural change (NATGROW),
//                     net migration plus statistical adjustment (CNMIGRAT)
//   Both for the 27 EU member states and the EU27_2020 aggregate, from 2000.
//
// Provenance page (optional; kept from the last successful fetch if it fails):
//   eurostat-copyright-notice.html   Eurostat "Copyright notice and free re-use of data"
//
// Then writes archive/sources.json (URL, bytes, sha256, Eurostat "updated" stamp, retrieval date).
// Requests carry an identified User-Agent with a project contact; no personal details.

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const API = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data";
const GEOS = ["EU27_2020", "BE", "BG", "CZ", "DK", "DE", "EE", "IE", "EL", "ES", "FR", "HR", "IT", "CY", "LV", "LT", "LU", "HU", "MT", "NL", "AT", "PL", "PT", "RO", "SI", "SK", "FI", "SE"];
const geo = GEOS.map((g) => `geo=${g}`).join("&");
const FILES = [
  {
    name: "nama_10_pc.json",
    url: `${API}/nama_10_pc?format=JSON&lang=EN&na_item=B1GQ&unit=PC_EU27_2020_HAB_MPPS_CP&unit=CP_PPS_EU27_2020_HAB&${geo}&sinceTimePeriod=2000`,
    required: true,
    json: true,
  },
  {
    name: "demo_gind.json",
    url: `${API}/demo_gind?format=JSON&lang=EN&indic_de=JAN&indic_de=NATGROW&indic_de=CNMIGRAT&${geo}&sinceTimePeriod=2000`,
    required: true,
    json: true,
  },
  { name: "eurostat-copyright-notice.html", url: "https://ec.europa.eu/eurostat/help/copyright-notice", required: false, expect: /Creative Commons Attribution 4\.0/ },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const prev = existsSync(join(ARCHIVE, "sources.json")) ? JSON.parse(readFileSync(join(ARCHIVE, "sources.json"), "utf8")) : { files: [] };
const out = { retrieved: new Date().toISOString().slice(0, 10), userAgent: UA, files: [] };

for (const f of FILES) {
  let buf, updated;
  try {
    const res = await fetch(f.url, { headers: { "User-Agent": UA }, signal: AbortSignal.timeout(120000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    buf = Buffer.from(await res.arrayBuffer());
    if (f.json) {
      const d = JSON.parse(buf.toString("utf8"));
      if (d.class !== "dataset" || !d.value || !d.dimension?.geo) throw new Error("not a JSON-stat dataset (Eurostat may have queued the request)");
      const got = Object.keys(d.dimension.geo.category.index);
      const missing = GEOS.filter((g) => !got.includes(g));
      if (missing.length) throw new Error(`missing geo ${missing.join(" ")}`);
      updated = d.updated;
    } else if (!f.expect.test(buf.toString("utf8"))) throw new Error("unexpected content");
  } catch (e) {
    if (f.required) throw new Error(`${f.name}: ${e.message}`);
    const old = prev.files.find((p) => p.name === f.name);
    console.log(`${f.name}  fetch failed (${e.message}); keeping archived copy`);
    if (old) out.files.push(old);
    continue;
  }
  writeFileSync(join(ARCHIVE, f.name), buf);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  out.files.push({ name: f.name, url: f.url, bytes: buf.length, sha256, ...(updated ? { eurostat_updated: updated } : {}), retrieved: out.retrieved });
  console.log(`${f.name}  ${buf.length} bytes  sha256 ${sha256}${updated ? `  updated ${updated}` : ""}`);
  await sleep(1500);
}

writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify(out, null, 2) + "\n");
