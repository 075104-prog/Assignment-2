# MongoDB reconciliation — 13 December 2026

Cluster0 / hotel_booking_db.bookings. Actual outputs captured via live Atlas connector, not Compass preview. Independent Python calculation from cleaned CSV repeated and compared at every group.

| Check | CSV | Atlas | Status |
|---|---:|---:|---|
| Documents | 119390 | 119390 | Match |
| Cancellation eligible | 119210 | 119210 | Match |
| Cancelled eligible | 44199 | 44199 | Match |
| 2016 revenue eligible | 35929 | 35929 | Match |
| 2016 nights | 119390 | 119390 | Match |
| 2016 revenue | 11666705.28 | 11666705.28 | Match |
| All segments | 8 | 8 | Match |
| Ranked segments | 7 | 7 | Match |
| Month-hotel groups | 24 | 24 | Match |

Each group was checked individually. Ranked groups omit Undefined (2 bookings, 2 cancellations), so totals are 119208 and 44197, respectively. Use full execution rather than Compass preview. The data_validation.md file records the earlier Python-only preparation checks; this document adds subsequent MongoDB verification.
