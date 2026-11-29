How each of the 27 EU member states has moved against the EU average since 2000: GDP per head in purchasing power standards (PPS) as a percentage of the EU-27 average, and population on 1 January with its two components, natural change (births minus deaths) and net migration plus statistical adjustment. One row per country and year, from Eurostat, with Eurostat's provisional, estimated and break-in-series flags kept, and each country's EU accession year so that, for example, Romania and Bulgaria (members since 1 January 2007) can be compared with the 2004 joiners or the founders.

The data are updated annually: a scheduled job checks Eurostat four times a year and rebuilds the table when the figures change. This version, retrieved on 29 November 2026, has GDP to 2025 and population to 1 January 2026; the figures quoted below are from this version and may be revised.

## What stands out

In 2007, the year it joined the EU, Romania's GDP per head in PPS was 43.8% of the EU-27 average. By 2025 (a provisional figure) it was 78.0%. The gain of 34.2 points is the second largest of the 27 members over those years, after Ireland (+74.0, a figure swollen by the accounts of multinational companies based there). Bulgaria, which joined on the same day, went from 40.4% to 68.1%. In 2007 the two were the lowest of the 27 on this measure; in 2025 Bulgaria still was, while Romania was sixth lowest, above Greece, Latvia, Slovakia and Hungary.

Over the same period Romania's population fell by 9.9%, from 21,130,503 on 1 January 2007 to 19,041,322 on 1 January 2026, while the EU-27's grew by 3.3%. Romania's January 2026 population is estimated; the EU-27 figure is estimated and provisional. Deaths outnumbered births by 1,284,815 over the 19 years 2007 to 2025, 61% of the fall of 2,089,181; the rest, 804,366, is Eurostat's net migration plus statistical adjustment. Bulgaria's population fell by 15.2%, the second largest fall among the 27 after Latvia's (16.5%).

## Data

`data/eu-gdp-population.csv`: one row per geography and year, 2000 to 2026, for the EU-27 aggregate and the 27 member states (756 rows). GDP, natural change and net migration run to 2025; the 2026 rows hold only population on 1 January 2026.

- `geo`: Eurostat code. `EU27_2020` is the EU of 27 members from 2020, used for every year, including years before Croatia joined (2013), and never including the UK. Greece is `EL`.
- `country`: name in English.
- `eu_accession_year`: year the country joined the EU or its predecessor, the European Economic Community (1958 for the six founders: Belgium, France, Germany, Italy, Luxembourg, the Netherlands). Germany joined as West Germany; the former East Germany became part of it in 1990. Added for this dataset.
- `year`: calendar year.
- `gdp_per_capita_pps_index`: GDP at market prices per head in PPS, as a percentage of the EU-27 figure for the same year (EU-27 = 100 every year). Eurostat's label: "Percentage of EU27 (from 2020) total per capita (based on million purchasing power standards, EU27 from 2020), current prices".
- `gdp_per_capita_pps`: GDP per head, current prices, in PPS (EU27 from 2020).
- `population_1jan`: population on 1 January of the year.
- `natural_change`: live births minus deaths during the year.
- `net_migration_plus_adjustment`: Eurostat's "Net migration plus statistical adjustment" during the year.
- Each value column has a `_flag` column with Eurostat's flag letters as published: `p` provisional, `e` estimated, `b` break in time series, combined where Eurostat combines them (`ep`, `be`, `bep`). Empty means no flag.

Values are copied from Eurostat unchanged; nothing is recalculated, interpolated or filled in. A gap means Eurostat published no value.

## Caveats

- **The index compares levels in one year, not growth.** Each year's index is relative to that year's EU-27 average, so a rising index means a country is catching up, not that its own GDP grew by that amount. PPS remove differences in price levels between countries; the PPS level column is in current prices, so it is not comparable across years without deflating.
- **GDP is production, not income.** It counts output produced in a country, including profits that may go abroad. Ireland's and Luxembourg's figures are high partly for these reasons (in Luxembourg, many workers live in neighbouring countries).
- **Net migration here is a remainder.** Eurostat derives it as population change minus natural change, so it includes statistical adjustments, such as corrections after a census, as well as migration. It says nothing about how many people left or arrived. Population on 1 January next year equals population this year plus the two components in 680 of 702 country-year transitions over 2000-2025. The remaining discrepancies are not consistently marked by break flags. Bulgaria's 2012 balance has an unexplained shortfall of 81,996, with no break flag on either population endpoint or component; Germany's 2010 balance has a shortfall of 1,529,537, with the January 2011 population flagged `b`. The archived extracts do not establish the specific causes.
- **Revisions.** Eurostat revises past years, particularly when a new census is taken. The latest year is usually provisional. The refresh job picks up revisions; `archive/` holds the files this version was built from.
- **Membership changes.** The EU-27 aggregate covers the same 27 countries in every year. Bulgaria and Romania appear from 2000, before they joined.

## Source and licence

Eurostat, retrieved 2026-11-29 through the Eurostat dissemination API (JSON-stat 2.0, no key required, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/):

- Main GDP aggregates per capita (nama_10_pc), gross domestic product at market prices (B1GQ), units PC_EU27_2020_HAB_MPPS_CP and CP_PPS_EU27_2020_HAB: https://ec.europa.eu/eurostat/databrowser/view/nama_10_pc/default/table?lang=en (Eurostat last updated 27 November 2026)
- Population change, demographic balance and crude rates at national level (demo_gind), indicators JAN, NATGROW and CNMIGRAT: https://ec.europa.eu/eurostat/databrowser/view/demo_gind/default/table?lang=en (Eurostat last updated 26 November 2026)

Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Eurostat's copyright notice (https://ec.europa.eu/eurostat/help/copyright-notice) says: "Reuse of statistical data, metadata, publications, and other dissemination tools published on this website for commercial or non-commercial purposes is authorised provided the source is acknowledged." It licenses its editorial content under CC BY 4.0. The data here are for EU member states, which are not among the notice's exceptions. Source: Eurostat. This dataset is an extract that combines two Eurostat tables and adds the accession year; Eurostat bears no responsibility for it.

`scripts/fetch.mjs` downloads the raw API responses into `archive/` and `scripts/build.mjs` rebuilds the CSV from them.
