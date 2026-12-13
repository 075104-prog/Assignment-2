from pathlib import Path
import pandas as pd
import json

BASE = Path(__file__).resolve().parent
RAW = BASE / 'raw_data/hotel_bookings.csv'
OUT = BASE / 'cleaned_data/cleaned_data.csv'
DOC = BASE
DOC.mkdir(exist_ok=True)
d = pd.read_csv(RAW)
original = d.copy()
# No booking key in the source: identical rows may represent separate reservations.
d.insert(0, 'booking_id', range(1, len(d)+1))
d['identical_record_flag'] = original.duplicated(keep=False).astype(int)
for c in ['children','agent','company']:
    d[c] = d[c].astype('Int64')
d['country'] = d['country'].fillna('Unknown')
d['arrival_date'] = pd.to_datetime(d['arrival_date_year'].astype(str)+'-'+d['arrival_date_month']+'-'+d['arrival_date_day_of_month'].astype(str),format='%Y-%B-%d',errors='raise').dt.strftime('%Y-%m-%d')
d['reservation_status_date'] = pd.to_datetime(d['reservation_status_date'],format='%Y-%m-%d',errors='raise').dt.strftime('%Y-%m-%d')
d['arrival_year_month'] = d['arrival_date'].str[:7]
d['total_nights'] = d['stays_in_week_nights']+d['stays_in_weekend_nights']
d['total_guests'] = d['adults']+d['children']+d['babies']
# Known zero-guest records excluded from guest-booking analysis; missing children
# do not prevent eligibility when at least one adult or baby is recorded.
d['zero_guest_flag'] = d['total_guests'].eq(0).fillna(False).astype(int)
d['adr_issue_flag'] = (d['adr']<0).astype(int)
d['adr_outlier_flag'] = (d['adr']>1000).astype(int)
d['adr'] = d['adr'].mask(d['adr_issue_flag'].eq(1))
d['cancellation_eligible'] = ((d['adults']+d['babies']>0)|d['children'].gt(0).fillna(False)).astype(int)
d['revenue_eligible'] = (d['cancellation_eligible'].eq(1)&d['is_canceled'].eq(0)&d['total_nights'].gt(0)&d['adr'].notna()&d['adr_outlier_flag'].eq(0)).astype(int)
d['estimated_room_revenue'] = (d['adr']*d['total_nights']).round(2).where(d['revenue_eligible'].eq(1))
d.to_csv(OUT,index=False)
# JSON Lines preserves nulls and integer identifiers; import as JSON (one document per line).
if '--json' in __import__('sys').argv:
    d.to_json(BASE/'cleaned_data/cleaned_data.json',orient='records',lines=True,force_ascii=False,double_precision=10)
# Reconcile with independently re-read clean CSV, rather than assuming the write succeeded.
r = pd.read_csv(OUT)
assert len(r)==len(original) and r.booking_id.is_unique
assert r.is_canceled.isin([0,1]).all() and r.is_repeated_guest.isin([0,1]).all()
assert (r.total_nights==r.stays_in_week_nights+r.stays_in_weekend_nights).all()
assert (r.is_canceled.eq(0)==r.reservation_status.eq('Check-Out')).all()
assert r.adr.dropna().ge(0).all()
assert r.estimated_room_revenue.notna().eq(r.revenue_eligible.eq(1)).all()
assert (r.loc[r.revenue_eligible.eq(1),'estimated_room_revenue']-(r.loc[r.revenue_eligible.eq(1),'adr']*r.loc[r.revenue_eligible.eq(1),'total_nights']).round(2)).abs().max()<0.000001
assert original.groupby('hotel').size().to_dict()==r.groupby('hotel').size().to_dict()
a=r[r.cancellation_eligible.eq(1)]; b=r[r.revenue_eligible.eq(1)]
checks = {'raw_rows':len(original),'clean_rows':len(r),'raw_columns':len(original.columns),'clean_columns':len(r.columns),'exact_repeat_rows_after_first':int(original.duplicated().sum()),'all_rows_in_identical_groups':int(r.identical_record_flag.sum()),'missing_raw':{k:int(v) for k,v in original.isna().sum().items() if v},'missing_clean':{k:int(v) for k,v in r.isna().sum().items() if v},'zero_guests':int(r.zero_guest_flag.sum()),'zero_nights':int(r.total_nights.eq(0).sum()),'negative_adr':int(r.adr_issue_flag.sum()),'adr_over_1000':int(r.adr_outlier_flag.sum()),'raw_canceled':int(original.is_canceled.sum()),'raw_non_canceled':int(original.is_canceled.eq(0).sum()),'cancellation_population':len(a),'cancellations':int(a.is_canceled.sum()),'cancellation_rate_pct':round(a.is_canceled.mean()*100,4),'revenue_population':len(b),'revenue_nights':int(b.total_nights.sum()),'estimated_room_revenue':round(b.estimated_room_revenue.sum(),2),'arrival_start':r.arrival_date.min(),'arrival_end':r.arrival_date.max(),'hotel_counts':{k:int(v) for k,v in r.hotel.value_counts().items()}}
(DOC/'validation_counts.json').write_text(json.dumps(checks,indent=2))
print(json.dumps(checks,indent=2))
