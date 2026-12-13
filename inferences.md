# Assignment 2 — Two business problems

Source: Hotel Booking Demand, uploaded cleaned CSV; one row is one booking record, not a unique customer. Arrival period July 2015–August 2017. One flat MongoDB collection; booking_id is generated for traceability. See cleaning_log.md, data_dictionary.xlsx and relationship_model.md.

## PS1 — Booking cancellation risk
Stakeholder: hotel operations manager. Decision: review booking and deposit policies by market segment. Population: 119,210 cancellation-eligible bookings, all arrival dates in the source. Fields: market_segment, cancellation_eligible, is_canceled. Numerator: eligible bookings with is_canceled=1 (includes no-shows). Denominator: all eligible bookings in that segment. Rate = numerator / denominator × 100. Minimum 100 bookings for ranking, an operational heuristic to avoid unstable tiny groups, not a formal significance test. Retain excluded groups in the reconciliation output.

Pipeline order: $match eligible bookings → $group count and sum binary cancellation → optional $match segment size ≥100 → $project rate → $sort descending. All segments total 119,210 bookings, 44,199 cancellations; ranked segments total 119,208 and 44,197 respectively. Overall rate 37.0766%.

Finding: Groups have the highest ranked cancellation rate (61.11%, 12,094/19,791); Online TA has the highest cancellation volume (20,735/56,408, 36.76%). Direct rate is 15.37% (1,934/12,582). Review group deposit and cancellation terms, and test reminders or flexible rebooking for online travel-agent bookings. Monitor conversion and net revenue to avoid adverse effects. These are associations, not proof of causal effects; no actual lost revenue or room resale data is available. Identical source rows retained because no original unique booking ID exists.

## PS2 — Seasonal room revenue planning
Stakeholder: revenue manager. Decision: seasonal pricing, promotions and staffing. Population: 35,929 revenue-eligible bookings arriving in 2016, the only complete calendar year. Fields: hotel, arrival_year_month, arrival_date_year, revenue_eligible, adr, total_nights. Metric: sum of ADR × total stay nights for eligible bookings. Units: source monetary units (currency not established by uploaded CSV); no rate denominator. Includes non-cancelled positive-night bookings with valid ADR. Revenue is attributed to arrival month; not an accrual/accounting measure.

Pipeline order: $match eligibility and 2016 → $group by month and hotel, summing bookings, nights and ADR × nights → $project rounded monetary total → $sort chronologically. 24 month-hotel groups, 119,390 stay nights, total estimated revenue 11,666,705.28. City Hotel: 6,855,611.85; Resort Hotel: 4,811,093.43. Both peak in August and are lowest in January. Resort August 1,001,850.12 versus January 89,289.31. City August 805,804.03 versus January 175,232.07.

Recommendation: plan resort staffing and pricing tests ahead of summer; test low-season offers in January while monitoring margins. Seasonal estimated revenue does not show occupancy, profitability or optimal prices; capacity, costs and competitor pricing are not provided. One complete year cannot establish recurring seasonality. No causal or price-elasticity claim.

## Verification status
Live Atlas execution on 13 December 2026 confirmed all eight market segment groups, the seven ranked groups and 24 month-hotel groups. Counts, rates, nights and monetary totals agree with independent CSV calculations; see query_outputs.json and the expected outputs. Original bookings collection remains unchanged. Chart-ready collections exist but no native dashboard is claimed or required in the supplied Assignment 2 instructions. AI assisted data cleaning, queries, verification and documentation. Review and demonstrate the work personally.
