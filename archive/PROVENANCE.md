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

- **Choice of GDP table.** This dataset uses nama_10_pc for the entire GDP series, without splicing tables. The archived extract covers 2000-2025 and carries Eurostat's updated timestamp of 27 November 2026. Romania's GDP per head in PPS as a percentage of the EU-27 average is 74.5 in 2023 and 78.0 in 2025.
- **Net migration is a residual.** Eurostat defines CNMIGRAT as total population change minus natural change, including statistical adjustment. Nevertheless, some published population stocks and components do not reconcile in this extract. Bulgaria's 2012 discrepancy is -81,996 and Germany's 2010 discrepancy is -1,529,537. Break flags do not identify every discrepancy; the values are retained unchanged.
- The build copies every value and flag as published and adds only country names and EU accession years.

## Licence

From Eurostat's "Copyright notice and free re-use of data", https://ec.europa.eu/eurostat/help/copyright-notice (archived copy above), quoted verbatim:

> The copyright for the editorial content of this website, which is owned by the EU, is licensed under the Creative Commons Attribution 4.0 International licence . This means that you can re-use the content provided you acknowledge the source and indicate any changes you have made.

> Reuse of statistical data, metadata, publications, and other dissemination tools published on this website for commercial or non-commercial purposes is authorised provided the source is acknowledged. The reuse policy of the European Commission is implemented by the Decision of 12 December 2011 .

> When reuse involves translations of publications or modifications to the data or text , this must be stated clearly to the end user of the information. A disclaimer regarding the non-responsibility of Eurostat shall be included.

> All data published on Eurostat's website can be regarded as belonging to Eurostat for the purpose of their reuse, with the exceptions stated below, or if it is explicitly stated otherwise.

The listed exceptions do not apply to these extracts: both API responses identify Eurostat as the source institution, every geography is an EU member state or the EU aggregate, and the figures are GDP and demographic statistics rather than the specified trade data. No third-party publications are included.

Licence label: CC-BY-4.0. The archived Eurostat notice expressly authorises commercial and non-commercial reuse of statistical data with source acknowledgement and identifies CC BY 4.0 as the licence for its editorial content. The README acknowledges Eurostat, identifies this dataset as an extract combining two tables, and includes the non-responsibility disclaimer.

Citation: Source: Eurostat, nama_10_pc and demo_gind (accessed 2026-11-29).
