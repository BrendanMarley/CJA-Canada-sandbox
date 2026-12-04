---
name: cja-reference
description: GM Canada CJA data model, KPI definitions, saved segment and metric ids, and known data caveats. Read before answering any question about brand traffic, KEA, KBA, HVB, handoffs, sources, devices or nameplates.
---

# GM Canada CJA reference

Data view: `dv_689e0dc5399e4245e4d8e17f` (PROD, US/Eastern). Org suffix for
saved ids: `757A02BE532B22BA0A490D4C@AdobeOrg`. Segment ids look like
`s757A02BE532B22BA0A490D4C@AdobeOrg_<hash>`; calculated metrics like
`cm757A02BE532B22BA0A490D4C@AdobeOrg_<hash>`.

## Dimensions (pass with the `variables/` prefix to `runReport`)

| Use | Id |
| --- | --- |
| Brand | `variables/_generalmotors.websdk.digitalData.pageInfo.brand` |
| Country | `variables/placeContext.geo.countryCode` |
| Last-touch channel | `variables/_generalmotors.websdk.digitalData.sessionInfo.channel` |
| Device type | `variables/device.type` (Mobile Phone, Desktop, Tablet) |
| New vs repeat (90 day) | `variables/_generalmotors.websdk.digitalData.visitorProfile.newrepeatvisitor90` (new, repeat) |
| Day / hour | `variables/daterangeday`, `variables/daterangehour` |

`describeDimension` and `describeMetric` take ids **without** the prefix.
Metrics: Sessions `metrics/visits`, People `metrics/visitors`.

## Brand values

Use `chevrolet`, `gmc`, `cadillac`, `buick`. The data also holds `-ff` variants
(for example `chevrolet-ff`, under 0.1% of sessions), `No value` (about 9% of
sessions, mostly hits without a brand such as click events) and `undefined`.
Report them separately and never fold them into a brand without saying so.
Brand is hit-level: a session that touched two brands counts under both.

## KPI definitions (visit-level saved segments)

| KPI | Meaning | Segment id suffix |
| --- | --- | --- |
| KEA | Session with Model Overview (MOV) or Build Your Own (BYO) engagement | `6a0c706fab874949d6694b33` |
| KBA | Session with Current Offers, Locate a Vehicle, Payment Estimator, Locate a Dealer, Request a Quote or Request a Test Drive | `6a5655279fa0386355225815` |
| HVB | Session with a lead submission or a VIN / dealer-website handoff | `6a5655be6d7bf53a38004bc3` |
| Handoffs | VIN + dealer-website handoffs (event-level) | `6a6b9e2c0839f8685160a26e` |
| KEA % | calculated metric | `6a85dbc4ea16b46faf072ca0` |
| KBA % | calculated metric | `6a85dc47d845d64db79dadbf` |

Pass a KPI to `runReport` as a global segment with `metrics/visits`. KEA /
KBA / HVB are **session counts**, not event counts.

### Components

- KEA: MOV `6a5f926ae80bf37b051e4f43`, BYO `6a6b8d238dd1326aa2f1add0`.
- KBA: Current Offers `6a6b99b6efb2775a6624bd1e`, Locate a Vehicle
  `6a6b9ad7efb2775a6624bd20`, Payment Estimator `6a6b98708d29227461c6c97d`,
  Locate a Dealer `6a6b9aa29d17054b4c2423f9`, Request a Quote
  `6a6b9c8dcbbea77acec21968`, Request a Test Drive `6a6b9b23b70b984330fd0bee`.
- HVB: Hand Off (VIN) `6a6b9de89d17054b4c2423fa`, Handoffs (Dealer Website)
  `6a6b9e6ddf40e112b7668473`, Lead Submission `6a6b9eb00c33485eb3490016`.

## Shopping tool segments

Homepage `6ac5420b8c20d24ff2c675cf`, MOV `6ac541992c5cba19d8ab4aba`, BYO
`6ac541d40d177e63359d48c0`, VSR `6ac5422f37d3632956d17024`, Offers
`6ac5431f8c20d24ff2c675d3`. Variants: VSR BYO Inventory Page
`6ac542f3b301ec7ab1f2a981`, VSR Standalone Inventory Page
`6ac542c237d3632956d17026`.

## Scope filters

| Filter | Id suffix |
| --- | --- |
| Exclude Wbraid Traffic | `6a5e5d23975f472abf4476d1` |
| All Brands exclude Match & Win + Contest (event) | `6a85e4d5bf995f3a85d03eae` |
| Paid Media / Non-Paid Media | `6abfc4bd39415a29942edb6a` / `6abfc4f676068e0b77cfc5cb` |
| T1 + Organic Site Visits / T2 Site Visits (session) | `6a79d6920f9486157f698b31` / `6a79d6830f9486157f698b30` |

Nameplates are per-brand event segments named `<Brand> | <Model> Nameplate | EVENT`.
Find the id with `findSegments` before using one. Do not guess ids.

## Known caveats

- **Data lag.** Recent hours are incomplete (a test showed roughly 50 minutes
  to the last full-volume minute). The day-level `variables/timestamp` is date
  only. Trust complete days and complete hours only.
- Canada is about 86% of sessions and the US about 13%. The default scope is
  all countries. Filter `placeContext.geo.countryCode` for Canada-only.
- The existing "CA Leadership" reports are per-brand and built on the AA /
  ConsumerId data view. This agent and the master dashboard use the PROD Web
  SDK data view (the Digital Team and Daily & Weekly report basis), so totals
  can differ slightly from Leadership.
- The HVB segment definition carries a month-specific condition. When HVB
  looks odd for one month, inspect it with `describeSegment`.
- Connection-level details of the data view need the CJA product-admin role
  and are not readable here.
