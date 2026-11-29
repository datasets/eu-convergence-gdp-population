# Fact check: eu-convergence-gdp-population

Claims (README "What stands out", version retrieved 2026-11-29): Romania's GDP per head in PPS was 43.8% of the EU-27 average in 2007 and 78.0% in 2025 (provisional, flag `p`); the 34.2-point gain is the second largest of the 27 over 2007-2025, after Ireland (+74.0). Bulgaria went from 40.4% to 68.1%. In 2007 Bulgaria and Romania were the two lowest; in 2025 Bulgaria was lowest and Romania sixth lowest, above Greece, Latvia, Slovakia and Hungary. Romania's population fell 9.9%, from 21,130,503 (1 January 2007) to 19,041,322 (1 January 2026); the EU-27 grew 3.3%. Natural change summed over 2007-2025 is -1,284,815, 61% (61.5%) of the 2,089,181 fall; net migration plus statistical adjustment summed is -804,366. Bulgaria's population fell 15.2%, second after Latvia (16.5%).

Also in README and PACK: 756 rows, 28 geographies, 2000-2026. Population identity holds in 680 of 702 country-year transitions (2000-2025); Bulgaria 2012 gap -81,996; Germany 2010 gap -1,529,537. Chart values: Romania 2000 index 26.4; Greece 2007 92.4 and 2025 69.6.

Recompute (run in the dataset root; plain comma split is safe because no field contains a comma or quote: `grep -c '"' data/eu-gdp-population.csv` gives 0):

```sh
node -e 'const L=require("fs").readFileSync("data/eu-gdp-population.csv","utf8").trim().split("\n");const H=L[0].split(",");const R=L.slice(1).map(l=>Object.fromEntries(l.split(",").map((v,i)=>[H[i],v])));const g=(c,y)=>R.find(r=>r.geo==c&&r.year==y);const M=R.filter(r=>r.geo!="EU27_2020");const sum=(c,k)=>R.filter(r=>r.geo==c&&r.year>=2007&&r.year<=2025).reduce((s,r)=>s+ +r[k],0);const pc=(a,b)=>(100*(a/b-1)).toFixed(1);const out={rows:R.length,geos:new Set(R.map(r=>r.geo)).size,years:[R[0].year,R.at(-1).year]};for(const c of ["RO","BG"]){const p0=+g(c,2007).population_1jan,p1=+g(c,2026).population_1jan,nat=sum(c,"natural_change"),mig=sum(c,"net_migration_plus_adjustment");out[c]={gdp2007:g(c,2007).gdp_per_capita_pps_index,gdp2025:g(c,2025).gdp_per_capita_pps_index,flag2025:g(c,2025).gdp_per_capita_pps_index_flag,gain:(g(c,2025).gdp_per_capita_pps_index-g(c,2007).gdp_per_capita_pps_index).toFixed(1),pop2007:p0,pop2026:p1,popchg:pc(p1,p0),fall:p0-p1,natural_2007_2025:nat,natural_share_of_fall:(100*-nat/(p0-p1)).toFixed(1),migration_plus_adj_2007_2025:mig,identity_gap:p1-p0-nat-mig}}out.EU_popchg=pc(g("EU27_2020",2026).population_1jan,g("EU27_2020",2007).population_1jan);out.gain_rank=M.filter(r=>r.year==2007).map(r=>[r.geo,+(g(r.geo,2025).gdp_per_capita_pps_index-r.gdp_per_capita_pps_index).toFixed(1)]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x.join(":")).join(" ");out.popfall_rank=M.filter(r=>r.year==2007).map(r=>[r.geo,pc(g(r.geo,2026).population_1jan,r.population_1jan)]).sort((a,b)=>a[1]-b[1]).slice(0,5).map(x=>x.join(":")).join(" ");out.rank2025=M.filter(r=>r.year==2025).sort((a,b)=>a.gdp_per_capita_pps_index-b.gdp_per_capita_pps_index).slice(0,6).map(r=>r.geo+":"+r.gdp_per_capita_pps_index).join(" ");out.rank2007=M.filter(r=>r.year==2007).sort((a,b)=>a.gdp_per_capita_pps_index-b.gdp_per_capita_pps_index).slice(0,3).map(r=>r.geo+":"+r.gdp_per_capita_pps_index).join(" ");console.log(out)'
```

Output:

```
{
  rows: 756,
  geos: 28,
  years: [ '2000', '2026' ],
  RO: {
    gdp2007: '43.8',
    gdp2025: '78',
    flag2025: 'p',
    gain: '34.2',
    pop2007: 21130503,
    pop2026: 19041322,
    popchg: '-9.9',
    fall: 2089181,
    natural_2007_2025: -1284815,
    natural_share_of_fall: '61.5',
    migration_plus_adj_2007_2025: -804366,
    identity_gap: 0
  },
  BG: {
    gdp2007: '40.4',
    gdp2025: '68.1',
    flag2025: '',
    gain: '27.7',
    pop2007: 7572673,
    pop2026: 6423207,
    popchg: '-15.2',
    fall: 1149466,
    natural_2007_2025: -872948,
    natural_share_of_fall: '75.9',
    migration_plus_adj_2007_2025: -194522,
    identity_gap: -81996
  },
  EU_popchg: '3.3',
  gain_rank: 'IE:74 RO:34.2 MT:30 BG:27.7',
  popfall_rank: 'LV:-16.5 BG:-15.2 LT:-11.2 HR:-10.1 RO:-9.9',
  rank2025: 'BG:68.1 EL:69.6 LV:71.1 SK:75.8 HU:76.2 RO:78',
  rank2007: 'BG:40.4 RO:43.8 PL:53.9'
}
```

Second command (identity and chart values):

```sh
node -e 'const L=require("fs").readFileSync("data/eu-gdp-population.csv","utf8").trim().split("\n");const H=L[0].split(",");const R=L.slice(1).map(l=>Object.fromEntries(l.split(",").map((v,i)=>[H[i],v])));const g=(c,y)=>R.find(r=>r.geo==c&&r.year==y);let ok=0,n=0;const gap={};for(const r of R.filter(r=>r.geo!="EU27_2020"&&r.year<=2025)){const d=+g(r.geo,+r.year+1).population_1jan-r.population_1jan-r.natural_change-r.net_migration_plus_adjustment;n++;if(d==0)ok++;gap[r.geo+r.year]=d}console.log({identity_holds:ok+" of "+n,BG2012:gap.BG2012,DE2010:gap.DE2010,RO2000:g("RO",2000).gdp_per_capita_pps_index,EL2007:g("EL",2007).gdp_per_capita_pps_index,EL2025:g("EL",2025).gdp_per_capita_pps_index})'
```

Output:

```
{
  identity_holds: '680 of 702',
  BG2012: -81996,
  DE2010: -1529537,
  RO2000: '26.4',
  EL2007: '92.4',
  EL2025: '69.6'
}
```

Things to check:

- The 2007 and 2025 Romanian and Bulgarian index values against the Eurostat data browser for nama_10_pc (unit "Percentage of EU27 (from 2020) total per capita (based on million purchasing power standards, EU27 from 2020), current prices") and the archived `archive/nama_10_pc.json`. The GDP source choice is explained in `archive/PROVENANCE.md`.
- January populations against demo_gind (JAN) and `archive/demo_gind.json`. Romania's 2026 figure carries flag `e` (estimated).
- Romania: population 2026 equals population 2007 plus summed natural change and net migration plus statistical adjustment exactly. Bulgaria: the corresponding discrepancy is -81,996, entirely attributable arithmetically to the 2012 balance; its cause is not established by the archived extracts.
- The licence quote against https://ec.europa.eu/eurostat/help/copyright-notice, and the CC-BY-4.0 label reasoning in PROVENANCE (statistical data: "reuse ... authorised provided the source is acknowledged").
