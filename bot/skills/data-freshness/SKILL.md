---
name: data-freshness
description: Check how complete the latest CJA data is before answering any question about today or the last few hours, or before calling something a drop. Use at the start of any real-time, "today", "this morning" or "last hour" question.
---

# Data freshness check

Data for the newest hours is incomplete. A "drop" in the last hours is often lag.
Run this check first whenever the question touches the last 24 hours.

## Procedure

1. Call `describeCja` once per session if it has not run, and set the data view
   (`dv_689e0dc5399e4245e4d8e17f`) as the session default.
2. Call `getServerDateTime` for the current server time (Eastern).
3. Run `runReport` for the last 6 complete hours plus the current hour:
   - `dimensionIds`: `variables/daterangehour`
   - `metricIds`: `metrics/visits`
   - `segmentIds`: the Standard Exclusions (see `cja-reference`), no country filter
   - date range: the last 7 hours, ending at the current server time.
4. Compare each hour with the same hour one week earlier (same weekday, same hour).
5. Decide the freshness state:

| State | Rule | What to tell the user |
| --- | --- | --- |
| Fresh | The latest complete hour is within 1.5 hours of the 7-day same-hour median | Data is current. Answer normally. |
| Lagging | The newest hour is under 60% of the same hour last week and the hour is still open | Data is still arriving. Do not call it a drop. Name the last hour that looks complete. |
| Stale | No volume in the last 2 hours | Say the feed looks stalled. Recommend the team check the tag or the data feed. |

Use the same rule with thresholds stated in the answer. Never assume a number is
final until its hour has closed and one more run confirms it.

## Report

One line, for example: "Data is complete through 1:00 PM ET. The 2:00 PM hour is
still arriving." Put this line at the top of any answer that uses today's data.
