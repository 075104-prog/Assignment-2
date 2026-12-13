// Run in mongosh connected to your Atlas cluster. No writes.
const bookings = db.getSiblingDB("hotel_booking_db").getCollection("bookings");
const expected = {
  "total_documents": 119390,
  "cancellation_population": 119210,
  "cancelled": 44199,
  "revenue_population_2016": 35929,
  "nights_2016": 119390,
  "revenue_2016": 11666705.28,
  "ps1_all_segments": [
    {
      "segment": "Undefined",
      "bookings": 2,
      "cancelled": 2,
      "rate_pct": 100.0
    },
    {
      "segment": "Groups",
      "bookings": 19791,
      "cancelled": 12094,
      "rate_pct": 61.1086
    },
    {
      "segment": "Online TA",
      "bookings": 56408,
      "cancelled": 20735,
      "rate_pct": 36.759
    },
    {
      "segment": "Offline TA/TO",
      "bookings": 24182,
      "cancelled": 8302,
      "rate_pct": 34.3313
    },
    {
      "segment": "Aviation",
      "bookings": 235,
      "cancelled": 52,
      "rate_pct": 22.1277
    },
    {
      "segment": "Corporate",
      "bookings": 5282,
      "cancelled": 991,
      "rate_pct": 18.7618
    },
    {
      "segment": "Direct",
      "bookings": 12582,
      "cancelled": 1934,
      "rate_pct": 15.3712
    },
    {
      "segment": "Complementary",
      "bookings": 728,
      "cancelled": 89,
      "rate_pct": 12.2253
    }
  ],
  "ps1_ranked": [
    {
      "segment": "Groups",
      "bookings": 19791,
      "cancelled": 12094,
      "rate_pct": 61.1086
    },
    {
      "segment": "Online TA",
      "bookings": 56408,
      "cancelled": 20735,
      "rate_pct": 36.759
    },
    {
      "segment": "Offline TA/TO",
      "bookings": 24182,
      "cancelled": 8302,
      "rate_pct": 34.3313
    },
    {
      "segment": "Aviation",
      "bookings": 235,
      "cancelled": 52,
      "rate_pct": 22.1277
    },
    {
      "segment": "Corporate",
      "bookings": 5282,
      "cancelled": 991,
      "rate_pct": 18.7618
    },
    {
      "segment": "Direct",
      "bookings": 12582,
      "cancelled": 1934,
      "rate_pct": 15.3712
    },
    {
      "segment": "Complementary",
      "bookings": 728,
      "cancelled": 89,
      "rate_pct": 12.2253
    }
  ],
  "ps2_monthly": [
    {
      "month": "2016-01",
      "hotel": "City Hotel",
      "bookings": 919,
      "nights": 2289,
      "revenue": 175232.07
    },
    {
      "month": "2016-01",
      "hotel": "Resort Hotel",
      "bookings": 748,
      "nights": 1946,
      "revenue": 89289.31
    },
    {
      "month": "2016-02",
      "hotel": "City Hotel",
      "bookings": 1422,
      "nights": 3857,
      "revenue": 318750.98
    },
    {
      "month": "2016-02",
      "hotel": "Resort Hotel",
      "bookings": 1103,
      "nights": 3176,
      "revenue": 165082.12
    },
    {
      "month": "2016-03",
      "hotel": "City Hotel",
      "bookings": 1921,
      "nights": 5809,
      "revenue": 510550.81
    },
    {
      "month": "2016-03",
      "hotel": "Resort Hotel",
      "bookings": 1386,
      "nights": 4409,
      "revenue": 256759.57
    },
    {
      "month": "2016-04",
      "hotel": "City Hotel",
      "bookings": 2012,
      "nights": 5784,
      "revenue": 578236.36
    },
    {
      "month": "2016-04",
      "hotel": "Resort Hotel",
      "bookings": 1328,
      "nights": 4736,
      "revenue": 317536.26
    },
    {
      "month": "2016-05",
      "hotel": "City Hotel",
      "bookings": 2204,
      "nights": 6256,
      "revenue": 691974.92
    },
    {
      "month": "2016-05",
      "hotel": "Resort Hotel",
      "bookings": 1295,
      "nights": 5376,
      "revenue": 380692.27
    },
    {
      "month": "2016-06",
      "hotel": "City Hotel",
      "bookings": 2195,
      "nights": 5851,
      "revenue": 634281.95
    },
    {
      "month": "2016-06",
      "hotel": "Resort Hotel",
      "bookings": 970,
      "nights": 5546,
      "revenue": 510518.43
    },
    {
      "month": "2016-07",
      "hotel": "City Hotel",
      "bookings": 2069,
      "nights": 6600,
      "revenue": 743551.81
    },
    {
      "month": "2016-07",
      "hotel": "Resort Hotel",
      "bookings": 972,
      "nights": 5340,
      "revenue": 780924.53
    },
    {
      "month": "2016-08",
      "hotel": "City Hotel",
      "bookings": 2115,
      "nights": 6744,
      "revenue": 805804.03
    },
    {
      "month": "2016-08",
      "hotel": "Resort Hotel",
      "bookings": 1094,
      "nights": 5674,
      "revenue": 1001850.12
    },
    {
      "month": "2016-09",
      "hotel": "City Hotel",
      "bookings": 2295,
      "nights": 6407,
      "revenue": 770081.0
    },
    {
      "month": "2016-09",
      "hotel": "Resort Hotel",
      "bookings": 1063,
      "nights": 5432,
      "revenue": 518866.35
    },
    {
      "month": "2016-10",
      "hotel": "City Hotel",
      "bookings": 2239,
      "nights": 6458,
      "revenue": 719643.48
    },
    {
      "month": "2016-10",
      "hotel": "Resort Hotel",
      "bookings": 1396,
      "nights": 5289,
      "revenue": 352458.36
    },
    {
      "month": "2016-11",
      "hotel": "City Hotel",
      "bookings": 1725,
      "nights": 5104,
      "revenue": 494472.78
    },
    {
      "month": "2016-11",
      "hotel": "Resort Hotel",
      "bookings": 1040,
      "nights": 3713,
      "revenue": 192628.72
    },
    {
      "month": "2016-12",
      "hotel": "City Hotel",
      "bookings": 1391,
      "nights": 4265,
      "revenue": 413031.66
    },
    {
      "month": "2016-12",
      "hotel": "Resort Hotel",
      "bookings": 1027,
      "nights": 3329,
      "revenue": 244487.39
    }
  ]
};
const ps1_all_segments = [
  {
    "$match": {
      "cancellation_eligible": 1
    }
  },
  {
    "$group": {
      "_id": "$market_segment",
      "bookings": {
        "$sum": 1
      },
      "cancelled": {
        "$sum": "$is_canceled"
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "segment": "$_id",
      "bookings": 1,
      "cancelled": 1,
      "rate_pct": {
        "$round": [
          {
            "$multiply": [
              {
                "$divide": [
                  "$cancelled",
                  "$bookings"
                ]
              },
              100
            ]
          },
          4
        ]
      }
    }
  },
  {
    "$sort": {
      "rate_pct": -1,
      "segment": 1
    }
  }
];
const ps1_ranked = [
  {
    "$match": {
      "cancellation_eligible": 1
    }
  },
  {
    "$group": {
      "_id": "$market_segment",
      "bookings": {
        "$sum": 1
      },
      "cancelled": {
        "$sum": "$is_canceled"
      }
    }
  },
  {
    "$match": {
      "bookings": {
        "$gte": 100
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "segment": "$_id",
      "bookings": 1,
      "cancelled": 1,
      "rate_pct": {
        "$round": [
          {
            "$multiply": [
              {
                "$divide": [
                  "$cancelled",
                  "$bookings"
                ]
              },
              100
            ]
          },
          4
        ]
      }
    }
  },
  {
    "$sort": {
      "rate_pct": -1,
      "segment": 1
    }
  }
];
const ps2_monthly = [
  {
    "$match": {
      "revenue_eligible": 1,
      "arrival_date_year": 2016
    }
  },
  {
    "$group": {
      "_id": {
        "month": "$arrival_year_month",
        "hotel": "$hotel"
      },
      "bookings": {
        "$sum": 1
      },
      "nights": {
        "$sum": "$total_nights"
      },
      "revenue": {
        "$sum": {
          "$multiply": [
            "$adr",
            "$total_nights"
          ]
        }
      }
    }
  },
  {
    "$project": {
      "_id": 0,
      "month": "$_id.month",
      "hotel": "$_id.hotel",
      "bookings": 1,
      "nights": 1,
      "revenue": {
        "$round": [
          "$revenue",
          2
        ]
      }
    }
  },
  {
    "$sort": {
      "month": 1,
      "hotel": 1
    }
  }
];
const actual = {total_documents: bookings.countDocuments({}), cancellation_population: bookings.countDocuments({cancellation_eligible:1}), cancelled: bookings.countDocuments({cancellation_eligible:1,is_canceled:1}), revenue_population_2016: bookings.countDocuments({revenue_eligible:1,arrival_date_year:2016}), ps1_all_segments: bookings.aggregate(ps1_all_segments).toArray(), ps1_ranked: bookings.aggregate(ps1_ranked).toArray(), ps2_monthly: bookings.aggregate(ps2_monthly).toArray()};
actual.nights_2016 = actual.ps2_monthly.reduce((s,x)=>s+x.nights,0);
actual.revenue_2016 = Math.round(actual.ps2_monthly.reduce((s,x)=>s+x.revenue,0)*100)/100;
function canonical(x){if(Array.isArray(x))return x.map(canonical); if(x && typeof x === "object")return Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])); return x;}
const checks = Object.keys(expected).map(k=>({check:k,passed:JSON.stringify(canonical(actual[k]))===JSON.stringify(canonical(expected[k]))}));
print(JSON.stringify({actual,checks,all_passed:checks.every(x=>x.passed)},null,2));
if(!checks.every(x=>x.passed)) throw new Error("Reconciliation failed: inspect counts, field types and outputs.");
