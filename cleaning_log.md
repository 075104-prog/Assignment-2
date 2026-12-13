# Cleaning log — Hotel Booking Demand

Source: uploaded `hotel_bookings.csv` (119,390 rows, 32 fields). Public distribution: https://www.kaggle.com/datasets/jessemostipak/hotel-booking-demand
Original research: Antonio, de Almeida and Nunes (2019), *Hotel booking demand datasets*, Data in Brief 22, 41–49. https://doi.org/10.1016/j.dib.2018.11.126. Original article is CC BY 4.0: https://creativecommons.org/licenses/by/4.0/. Kaggle explicitly lists the dataset licence as CC BY 4.0 (https://www.kaggle.com/jessemostipak/hotel-booking-demand); the uploaded archive has no separate licence file. Credit the original authors and Kaggle distributor. Changes described below.

Grain: one source booking row, with scheduled arrival from 2015-07-01 to 2017-08-31, for two Portuguese hotels. Single flat table; no separate lookup tables. Agent and company are coded references rather than verified foreign keys. `booking_id` is a generated row key, not an original reservation identifier.

| Check | Evidence | Action / justification |
|---|---:|---|
| Exact repeated rows after first | 31,994 | Retain all rows; mark all 40,165 rows in identical groups. No original booking key to establish duplicate identity. |
| Missing children | 4 | Keep null; do not impute zero. Total guests remains null; positive adult counts establish guest eligibility. |
| Missing country | 488 | Replace with Unknown; do not infer nationality. |
| Missing agent | 16,340 | Keep null; nullable coded ID; missing can indicate no agency. |
| Missing company | 112,593 | Keep null; nullable coded ID; missing can indicate no company. |
| Zero total guests | 180 | Retain for audit; exclude from both analytical populations. May include administrative records. |
| Zero total nights | 715 | Retain for audit and cancellation analysis where eligible; exclude from overnight revenue analysis. |
| Negative ADR | 1 | Replace -6.38 with null; flag, retain raw value in unchanged source; no revenue estimate. Could be a credit/adjustment, not necessarily an error. |
| ADR above 1,000 | 1 | Flag for review; cutoff is a conservative screening assumption, not a proven error. The value 5,400 occurs in a canceled booking; no revenue impact. |
| Missing categories | 2 market segment and 5 distribution channel values labeled Undefined | Preserve source category; disclose if ranking segments. |
| Dates | 119,390 parseable arrivals and status dates | Create ISO arrival date and YYYY-MM month. Status date is not arrival date. |
| ID types | Children, agent, company read as floats because of nulls | Convert to nullable integers. |
| Derived values | 12 added fields | Row key, date and month, nights, guests, flags, analysis eligibility and revenue estimate. |
| Record reconciliation | 119,390 raw = 119,390 cleaned | No rows deleted. |

## Analysis rules
- Cancellation population: at least one recorded adult, child or baby. Cancellation numerator: `is_canceled = 1`, which includes no-shows. Denominator: all eligible bookings, not unique people.
- Revenue population: eligible guest bookings, not canceled, at least one night, non-null nonnegative ADR, and no ADR above 1,000. Zero rates are retained because complimentary stays are plausible.
- Revenue proxy = ADR × total nights, rounded to two decimals per booking. This is an estimate of lodging revenue, not verified accounting revenue or profit; assign the entire estimate to the arrival month. No tax/ancillary revenue or refunds inferred. Currency is not explicitly stated in the CSV; report in source ADR monetary units unless verified separately.
- Seasonal comparisons should use complete year 2016 or like-for-like months; 2015 and 2017 are partial years.
- Dates in CSV/JSON are ISO strings. JSON preserves numeric values and nulls. No original unique booking IDs, so duplicate-related uncertainty remains.

Reproduction: from project root run `python clean_validate.py` with pandas installed. Raw file remains unchanged.
