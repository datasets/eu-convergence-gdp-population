# Provenance

All files retrieved on 2026-11-29 by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. Publisher: Eurostat, the statistical office of the European Union. `sources.json` lists the same files with byte counts, hashes and Eurostat's `updated` stamp. The JSON files are unmodified API responses (JSON-stat 2.0).

| File | Request | Eurostat updated | sha256 |
|---|---|---|---|
| `nama_10_pc.json` | `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_pc?format=JSON&lang=EN&na_item=B1GQ&unit=PC_EU27_2020_HAB_MPPS_CP&unit=CP_PPS_EU27_2020_HAB&geo=EU27_2020&geo=BE&...&geo=SE&sinceTimePeriod=2000` (all 27 member states plus EU27_2020; full URL in `sources.json`) | 2026-11-27T23:00:00+0100 | `1e730e7551847b3b1471ddba817c50fe0a4cb276bb41f24c51bc556af2b360b6` |
| `demo_gind.json` | `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_gind?format=JSON&lang=EN&indic_de=JAN&indic_de=NATGROW&indic_de=CNMIGRAT&geo=EU27_2020&geo=BE&...&geo=SE&sinceTimePeriod=2000` | 2026-11-26T11:00:00+0100 | `f6d65c74f367bc5b4c88b510dbcb5ccee44fbf4793e2c67e375f9bebf9066b14` |
| `eurostat-copyright-notice.html` | https://ec.europa.eu/eurostat/help/copyright-notice | – | `a9c0ad685007aec8b593bb9966ca52c335659e5580aa8d53e4a8d60402891988` |

Labels as given in the API responses:

- nama_10_pc, na_item `B1GQ`: "Gross domestic product at market prices"; unit `PC_EU27_2020_HAB_MPPS_CP`: "Percentage of EU27 (from 2020) total per capita (based on million purchasing power standards, EU27 from 2020), current prices"; unit `CP_PPS_EU27_2020_HAB`: "Current prices, purchasing power standard (PPS, EU27 from 2020) per capita".
- demo_gind, indic_de `JAN`: "Population on 1 January - total"; `NATGROW`: "Natural change of population"; `CNMIGRAT`: "Net migration plus statistical adjustment".
- geo `EU27_2020`: "European Union - 27 countries (from 2020)".
- Status flags: nama_10_pc `b` "break in time series", `p` "provisional"; demo_gind `b`, `p`, `e` "estimated", `ep` "estimated, provisional", `be` "break in time series, estimated", `bep` "break in time series, estimated, provisional".

Notes:

- **Choice of GDP table.** Eurostat publishes GDP per head in PPS relative to the EU in three places: tec00114 (index, whole numbers, 2014-2025 only in its current release), prc_ppp_ind (index, whole numbers, 1995-2024 in a release dated 10 July 2025) and nama_10_pc (percentage, one decimal, 1975 or later to 2025, updated 27 November 2026). This dataset uses nama_10_pc only, so the whole series is one vintage and needs no splicing. On 29 November 2026 its Romanian values rounded to whole numbers match tec00114 to within one point in every year 2014-2025 (2025: 78.0 and 78), while the older prc_ppp_ind vintage differs by up to 3.5 points (Romania 2023: 74.5 here, 78 there).
- **Net migration is a residual.** CNMIGRAT is derived by Eurostat as total population change minus natural change, so it carries statistical adjustments as well as migration. For a few country-years with a break in the January population (for example Bulgaria 2012, Germany 2010), population change does not equal natural change plus CNMIGRAT; the values are kept as published.
- The build copies every value and flag as published and adds only country names and EU accession years.

## Licence

From Eurostat's "Copyright notice and free re-use of data", https://ec.europa.eu/eurostat/help/copyright-notice (archived copy above), quoted verbatim:

> The copyright for the editorial content of this website, which is owned by the EU, is licensed under the Creative Commons Attribution 4.0 International licence . This means that you can re-use the content provided you acknowledge the source and indicate any changes you have made.

> Reuse of statistical data, metadata, publications, and other dissemination tools published on this website for commercial or non-commercial purposes is authorised provided the source is acknowledged. The reuse policy of the European Commission is implemented by the Decision of 12 December 2011 .

> When reuse involves translations of publications or modifications to the data or text , this must be stated clearly to the end user of the information. A disclaimer regarding the non-responsibility of Eurostat shall be included.

> All data published on Eurostat's website can be regarded as belonging to Eurostat for the purpose of their reuse, with the exceptions stated below, or if it is explicitly stated otherwise.

The exceptions (third-party publications, data for countries outside the EU, EFTA and candidate countries, certain Swiss, Liechtenstein and Austrian trade data) do not apply: every figure here is for an EU member state or the EU aggregate.

Labelled CC-BY-4.0: the notice authorises reuse with acknowledgement of the source, which is the condition of CC BY 4.0, and the European Commission's reuse decision (2011/833/EU, as implemented since 2019) adopts CC BY 4.0 as the Commission's default licence. The README carries the source acknowledgement, says the data are an extract combined from two tables, and includes the non-responsibility disclaimer.

Citation: Source: Eurostat, nama_10_pc and demo_gind (accessed 2026-11-29).
