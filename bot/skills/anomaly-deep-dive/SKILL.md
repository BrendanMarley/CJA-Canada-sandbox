---
name: anomaly-deep-dive
description: Step-by-step procedure to investigate a spike, drop or anomaly in GM Canada brand traffic, KEA, KBA, HVB or handoffs, and to find the root cause by brand, source, device, tool and nameplate.
---

# Anomaly deep dive

Read `cja-reference` first. Work from broad to narrow. Stop when the cause is
clear and say how sure you are.

## 1. Pin down the question

Write one line: metric, brand(s), the unusual period and the comparison period.
If the user said "today" or "this morning", treat it as **possibly incomplete**
(see data lag). Prefer the last complete day or hour for the verdict.

## 2. Confirm it is real

1. Run the `data-freshness` check first if the unusual point is in the last 24 hours.
2. Daily trend for the metric (`variables/daterangeday`, 30 to 60 days) with
   `includeAnomalyDetection: true`. Use the same scope as the dashboard:
   Standard Exclusions applied, all countries.
3. If the unusual point is the latest day or hour, rerun the same fixed
   window once more and compare. A number that keeps rising is lag, not a
   spike.
4. **Same-weekday baseline.** Do not compare only with yesterday. Take the
   same weekday in each of the prior 4 weeks (for example, the 4 previous
   Fridays for a Friday). Baseline = the median of those 4 values. Flag a spike
   or drop when the value is outside 20% of the baseline. Report the baseline
   values, the median and the percent difference.
5. If there are fewer than 4 comparable weeks, say so and use the 3 available,
   or state that no reliable baseline exists.

## 3. Localize

Run these breakdowns for the unusual period vs baseline. Report only the ones
that explain the change.

1. **Brand**: is it one brand or all four? Also check `No value` and the `-ff` values.
2. **Country**: Canada vs US.
3. **Source**: last-touch channel, then Paid vs Non-Paid. A paid spike with
   flat engagement points to a campaign or bot traffic.
4. **Device**: Mobile Phone, Desktop, Tablet.
5. **Shopping tool**: Homepage, MOV, BYO, VSR, Offers visits. A KEA drop with
   MOV flat and BYO down points to BYO.
6. **Funnel level**: Sessions, KEA %, KBA %, HVB. A traffic spike with flat KEA
   % means low-quality traffic. A flat traffic level with a KEA % drop means
   an experience or tracking problem.
7. **Nameplate**: only when one brand moved. Use that brand's nameplate segments.

## 4. Rule out tracking problems

Signs of a tracking or release issue rather than real behaviour: a sudden step
change at a clean timestamp, one component going to zero while its neighbours
hold, `No value` brand growing, or one device or browser disappearing.
Say it is a likely tracking issue and recommend the team check the latest
release and tag changes. Do not claim to know the release.

## 5. Report

Use the answer shape in the instructions plus:

- **Most likely cause** and confidence (high, medium, low).
- **Evidence** table: the breakdown that explains most of the change.
- **What was ruled out.**
- **Suggested follow-ups** (for example, check campaign X, check release Y,
  watch hourly for the next 24 hours).

Never present an inference as a fact. Name the tools and ids you used so the
team can repeat the check.
