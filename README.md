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

## Source, licence and attribution
Hotel Booking Demand, distributed by Jesse Mostipak on Kaggle: https://www.kaggle.com/jessemostipak/hotel-booking-demand (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). Original research: Nuno Antonio, Ana de Almeida and Luis Nunes (2019), *Hotel booking demand datasets*, Data in Brief 22, 41–49, https://doi.org/10.1016/j.dib.2018.11.126. Data covers two Portuguese hotels and arrivals from July 2015 to August 2017. 
