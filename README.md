# BDMA Assignment 2 — Hotel Booking Demand

Individual assignment: two distinct business problems analysed with MongoDB queries.

## Business questions
1. Which market segments have the highest cancellation rates and volumes? Groups have the highest ranked rate (61.11%); Online TA has the highest volume (20,735 cancellations).
2. How does estimated monthly room revenue vary by hotel in 2016? August is the peak for both hotels; January is the lowest. Total estimated revenue: 11,666,705.28 source monetary units.

## Repository contents
| File / folder | Purpose |
|---|---|
| `raw_data/` | Original source CSV (unchanged) |
| `cleaned_data/` | Cleaned 44-field CSV |
| `data_dictionary.xlsx` | Field meanings and types |
| `relationship_model.md` | Record grain and model |
| `cleaning_log.md`, `data_validation.md`, `validation_counts.json` | Evidence and cleaning rules |
| `problem_statements.md` | Stakeholder, decision, population, period, metric and fields |
| `mongodb_queries.js`, `queries/` | Runnable mongosh script and Compass pipelines |
| `query_outputs.json`, `results/` | Captured live Atlas outputs and independent CSV benchmarks |
| `mongodb_reconciliation.md`, `verify_results.py` | Reconciliation evidence and independent checks |
| `inferences.md` | Findings, business meaning, recommendations, limitations |
| `clean_validate.py` | Reproducible cleaning |

## Reproduce
From `assignment2/`, run `pip install -r requirements.txt`, then `python clean_validate.py` and `python verify_results.py`. To generate the typed newline-delimited JSON for MongoDB import, use `python clean_validate.py --json`. The generated JSON is excluded from Git because it exceeds 100 MB. Both complete CSV files are included; raw records remain unchanged. Import only one cleaned format into an empty `hotel_booking_db.bookings` collection. Verify 119,390 documents. Connect to Atlas using your own credentials. In mongosh, run `load("/absolute/path/to/assignment2/mongodb_queries.js")`; or paste each JSON pipeline in Compass Aggregations TEXT mode and click Run (not preview). The script is read-only and prints reconciliation checks. No database credentials are included.

## Source, licence and attribution
Hotel Booking Demand, distributed by Jesse Mostipak on Kaggle: https://www.kaggle.com/jessemostipak/hotel-booking-demand (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Original research: Nuno Antonio, Ana de Almeida and Luis Nunes (2019), *Hotel booking demand datasets*, Data in Brief 22, 41–49, https://doi.org/10.1016/j.dib.2018.11.126. Data covers two Portuguese hotels and arrivals from July 2015 to August 2017. Changes are recorded in cleaning_log.md. One booking row is not a unique customer.

## Disclosure and limitations
AI assisted cleaning code, query preparation, live Atlas execution, verification and documentation. Review and reproduce before submitting. Actual query responses were captured on 13 December 2026. The professor's supplied Assignment 2 screenshot requires two business problems, queries and analysis; no native dashboard is claimed. Course website was inaccessible during final packaging; repository layout follows the earlier recorded individual format. Confirm any additional requirements on LMS.
