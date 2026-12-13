# Data model and relationships

Database: `hotel_booking_db`; collection: `bookings`. One document represents one source booking record, not a unique customer. 119,390 records; 44 cleaned fields. Original data combines two hotels and has no original booking primary key. A sequential `booking_id` is generated for traceability; MongoDB assigns `_id`. Identical-looking bookings are retained because the source does not identify duplicate reservations reliably.

The model is a flat document collection: hotel, market segment, country, booking attributes, arrival attributes, status and derived fields are stored together. This supports filters and aggregations without joins. Agent and company are nullable source codes; no master tables were supplied, so referential integrity cannot be established. Hotel and market segment are grouping attributes, not unique identifiers. Dates are ISO strings in the JSON and CSV; month is a sortable YYYY-MM string. Eligibility flags are 0/1 numeric fields. No invented relationships or customer identifiers are introduced.

`total_nights` = weekend + weekday nights. `arrival_year_month` is derived from the arrival date. `cancellation_eligible` and `revenue_eligible` define the analysis populations. `estimated_room_revenue` is a derived proxy, not actual receipts. See data_dictionary.xlsx for each field.

Optional Atlas collections `ps1_chart_data` and `ps2_chart_data` are derived summaries, not inputs to the main queries. No dashboard is required by the supplied Assignment 2 screenshot.
