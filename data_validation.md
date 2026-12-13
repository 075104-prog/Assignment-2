# Data validation and reconciliation

These checks were run in Python on the raw data and re-read cleaned CSV. Subsequent Atlas checks are in mongodb_reconciliation.md.

| Validation | Result |
|---|---:|
| Raw records | 119,390 |
| Clean records | 119,390 |
| Unique generated booking IDs | 119,390 |
| City Hotel bookings | 79,330 |
| Resort Hotel bookings | 40,060 |
| Raw canceled incl. no-show | 44,224 |
| Raw not canceled | 75,166 |
| Cancellation analysis population | 119,210 |
| Eligible cancellations | 44,199 |
| Eligible non-cancellations | 75,011 |
| Eligible cancellation rate | 37.0766% |
| Revenue analysis population | 74,388 |
| Eligible total nights | 254,282 |
| Eligible estimated lodging revenue | 25,986,976.03 (source ADR monetary units) |
| First scheduled arrival | 2015-07-01 |
| Last scheduled arrival | 2017-08-31 |

Reconciliation: 79,330 + 40,060 = 119,390; 44,224 + 75,166 = 119,390; 119,390 − 180 = 119,210; 44,199 + 75,011 = 119,210. From eligible non-canceled rows, 623 additional records fail revenue eligibility (zero nights and/or invalid ADR). The extreme ADR is already excluded by canceled status. Total bookings are not unique customers.

Programmatic checks passed: booking ID uniqueness; binary cancellation and repeated-guest flags; nights sum per record; checkout vs cancellation consistency; no negative cleaned ADR; revenue eligibility matches non-null estimate; per-record revenue calculation agrees; hotel counts match original; valid arrival and status date parsing.

For exact counts of missing fields and flags see `validation_counts.json`. Remaining blanks are intentional. Re-run MongoDB counts after import and reconcile against these independent expected totals. See mongodb_reconciliation.md and query_outputs.json for the subsequent live execution.
