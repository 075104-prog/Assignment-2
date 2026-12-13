# Assignment 2 — Problem statements

## PS1: Booking cancellation risk
Which market segments have the highest cancellation rates, and which account for the most canceled bookings?

- Stakeholder: hotel operations manager.
- Decision: prioritize review of cancellation and deposit policies.
- Population: 119,210 guest-eligible bookings, July 2015–August 2017.
- Metric: canceled eligible bookings / all eligible bookings in each segment × 100 (%). Includes no-shows. Also report cancellation counts.
- Fields: `market_segment`, `cancellation_eligible`, `is_canceled`.
- Ranking: at least 100 eligible bookings per segment, an operational stability heuristic rather than a significance test. Reconcile all segments separately.

## PS2: Seasonal revenue planning
Which arrival months generate the highest estimated room revenue for City Hotel and Resort Hotel?

- Stakeholder: revenue manager.
- Decision: plan seasonal pricing tests, promotions and staffing.
- Population: 35,929 revenue-eligible bookings arriving January–December 2016, the only complete calendar year.
- Metric: sum of `adr × total_nights` in source monetary units; not a rate, so no denominator.
- Fields: `hotel`, `arrival_date_year`, `arrival_year_month`, `revenue_eligible`, `adr`, `total_nights`.
- Eligibility: non-canceled, guest-eligible, positive nights, nonnegative non-null ADR, ADR not above 1,000. Revenue is attributed to the arrival month, not actual accounting revenue.

See inferences.md for findings, business relevance, recommendations and limitations, and mongodb_queries.js for runnable analysis.
