"""Independently reconcile the cleaned CSV against captured live Atlas output."""
from pathlib import Path
import json
import pandas as pd
P = Path(__file__).resolve().parent
d = pd.read_csv(P/'cleaned_data/cleaned_data.csv')
a = json.loads((P/'query_outputs.json').read_text())['actual']
s = d[d.cancellation_eligible.eq(1)]
b = d[d.revenue_eligible.eq(1) & d.arrival_date_year.eq(2016)].copy()
b['revenue'] = b.adr * b.total_nights
checks = {'total_documents':len(d),'cancellation_population':len(s),'cancelled':int(s.is_canceled.sum()),'revenue_population_2016':len(b),'nights_2016':int(b.total_nights.sum()),'revenue_2016':round(float(b.revenue.sum()),2)}
for k,v in checks.items(): assert v == a[k], (k,v,a[k])
g = s.groupby('market_segment').is_canceled.agg(['size','sum'])
assert len(g)==len(a['ps1_all_segments'])
for x in a['ps1_all_segments']:
    r=g.loc[x['segment']]; assert int(r['size'])==x['bookings'] and int(r['sum'])==x['cancelled']; assert abs(100*r['sum']/r['size']-x['rate_pct'])<0.000051
assert {x['segment'] for x in a['ps1_ranked']}==set(g[g['size']>=100].index)
for x in a['ps1_ranked']:
    r=g.loc[x['segment']]; assert int(r['size'])==x['bookings'] and int(r['sum'])==x['cancelled']; assert abs(100*r['sum']/r['size']-x['rate_pct'])<0.0051
h=b.groupby(['arrival_year_month','hotel']).agg(bookings=('booking_id','size'),nights=('total_nights','sum'),revenue=('revenue','sum'))
assert len(h)==len(a['ps2_monthly'])
for x in a['ps2_monthly']:
    r=h.loc[(x['month'],x['hotel'])]; assert int(r.bookings)==x['bookings'] and int(r.nights)==x['nights']; assert round(float(r.revenue),2)==x['revenue']
print(json.dumps(checks,indent=2)); print('PASS: all 8 segment groups, 7 ranked groups and 24 month-hotel groups reconcile.')
