// Staged PAAT-43 data for /analysis. Generated from impact/parties/party_raw.json and the PAAT-42 final Reclaim run.
// Do not hand-edit; regenerate with site-analysis-update/model/build_site_party_data.py.
export const PARTY_SERIES_FINAL = {
 "generated": "Sat Dec 26 2026, America/Chicago",
 "reclaim_scenario": "PAAT-42 final: Survival Deduction design D ($60K per adult, couples capped at $90K, +$12K per dependent; partner rule; phase-down above $400K) + offsets + Ch 31 Raise Credit final design (75% Y1-4, 50% Y12, 40/30/20, permanent 10% from Y16) + profit sharing at the book $75K cap: survival-deduction/results_final.json integrated.final",
 "cases": [
  "cautious",
  "middle",
  "design"
 ],
 "case_note": "middle = central shown line; band = min..max across cautious, middle, as designed",
 "horizon_note": "Party and Reclaim model outputs exist at Yr 10 and Yr 20 (fiscal metrics also Yr 1, 5, 15). Yr 1 / Yr 5 for non-fiscal metrics are not modeled for parties; leave them null rather than interpolating, or mark any interpolation.",
 "platforms": {
  "cbo": "CBO Baseline",
  "rcl": "Reclaim (PAAT-42 final)",
  "gop": "Republican",
  "dem": "Democratic",
  "lib": "Libertarian",
  "soc": "Socialist/DSA"
 },
 "metrics": {
  "debt": {
   "label": "Debt-to-GDP",
   "unit": "% of GDP",
   "values": {
    "rcl": {
     "cautious": {
      "yr1": 101.79,
      "yr5": 112.04,
      "yr10": 117.71,
      "yr15": 128.48,
      "yr20": 143.93
     },
     "middle": {
      "yr1": 101.72,
      "yr5": 109.07,
      "yr10": 108.61,
      "yr15": 111.45,
      "yr20": 116.87
     },
     "design": {
      "yr1": 101.62,
      "yr5": 105.84,
      "yr10": 98.19,
      "yr15": 92.02,
      "yr20": 86.6
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr1": 102.18,
      "yr5": 112.14,
      "yr10": 127.59,
      "yr15": 144.28,
      "yr20": 163.09
     },
     "middle": {
      "yr1": 102.32,
      "yr5": 114.11,
      "yr10": 132.52,
      "yr15": 152.6,
      "yr20": 175.59
     },
     "design": {
      "yr1": 102.46,
      "yr5": 116.11,
      "yr10": 137.41,
      "yr15": 160.75,
      "yr20": 187.84
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr1": 102.33,
      "yr5": 110.76,
      "yr10": 123.09,
      "yr15": 136.27,
      "yr20": 151.15
     },
     "middle": {
      "yr1": 102.2,
      "yr5": 109.16,
      "yr10": 118.85,
      "yr15": 128.81,
      "yr20": 139.74
     },
     "design": {
      "yr1": 102.06,
      "yr5": 107.4,
      "yr10": 114.08,
      "yr15": 120.32,
      "yr20": 126.73
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr1": 102.69,
      "yr5": 112.51,
      "yr10": 125.8,
      "yr15": 139.29,
      "yr20": 154.02
     },
     "middle": {
      "yr1": 102.62,
      "yr5": 108.65,
      "yr10": 111.01,
      "yr15": 111.57,
      "yr20": 111.22
     },
     "design": {
      "yr1": 102.53,
      "yr5": 100.94,
      "yr10": 84.66,
      "yr15": 70.34,
      "yr20": 58.62
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr1": 101.65,
      "yr5": 122.9,
      "yr10": 170.06,
      "yr15": 224.28,
      "yr20": 291.87
     },
     "middle": {
      "yr1": 101.9,
      "yr5": 132.53,
      "yr10": 200.65,
      "yr15": 280.95,
      "yr20": 387.65
     },
     "design": {
      "yr1": 101.65,
      "yr5": 131.15,
      "yr10": 200.53,
      "yr15": 281.62,
      "yr20": 389.09
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr1": [
      101.62,
      101.79
     ],
     "yr5": [
      105.84,
      112.04
     ],
     "yr10": [
      98.19,
      117.71
     ],
     "yr15": [
      92.02,
      128.48
     ],
     "yr20": [
      86.6,
      143.93
     ]
    },
    "gop": {
     "yr1": [
      102.18,
      102.46
     ],
     "yr5": [
      112.14,
      116.11
     ],
     "yr10": [
      127.59,
      137.41
     ],
     "yr15": [
      144.28,
      160.75
     ],
     "yr20": [
      163.09,
      187.84
     ]
    },
    "dem": {
     "yr1": [
      102.06,
      102.33
     ],
     "yr5": [
      107.4,
      110.76
     ],
     "yr10": [
      114.08,
      123.09
     ],
     "yr15": [
      120.32,
      136.27
     ],
     "yr20": [
      126.73,
      151.15
     ]
    },
    "lib": {
     "yr1": [
      102.53,
      102.69
     ],
     "yr5": [
      100.94,
      112.51
     ],
     "yr10": [
      84.66,
      125.8
     ],
     "yr15": [
      70.34,
      139.29
     ],
     "yr20": [
      58.62,
      154.02
     ]
    },
    "soc": {
     "yr1": [
      101.65,
      101.9
     ],
     "yr5": [
      122.9,
      132.53
     ],
     "yr10": [
      170.06,
      200.65
     ],
     "yr15": [
      224.28,
      281.62
     ],
     "yr20": [
      291.87,
      389.09
     ]
    }
   },
   "horizons_modeled": [
    "yr1",
    "yr5",
    "yr10",
    "yr15",
    "yr20"
   ],
   "basis": "fiscal_path from the model (party_raw.json detail.fiscal_path; Reclaim final run detail fiscal_path)"
  },
  "deficit": {
   "label": "Deficit % of GDP",
   "unit": "% of GDP",
   "values": {
    "rcl": {
     "cautious": {
      "yr1": 5.46,
      "yr5": 2.74,
      "yr10": 4.77,
      "yr15": 5.84,
      "yr20": 7.12
     },
     "middle": {
      "yr1": 5.38,
      "yr5": 1.81,
      "yr10": 3.16,
      "yr15": 3.69,
      "yr20": 4.28
     },
     "design": {
      "yr1": 5.28,
      "yr5": 0.71,
      "yr10": 1.31,
      "yr15": 1.27,
      "yr20": 1.25
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr1": 5.84,
      "yr5": 6.67,
      "yr10": 7.81,
      "yr15": 8.53,
      "yr20": 9.62
     },
     "middle": {
      "yr1": 5.98,
      "yr5": 7.3,
      "yr10": 8.58,
      "yr15": 9.53,
      "yr20": 10.95
     },
     "design": {
      "yr1": 6.12,
      "yr5": 7.92,
      "yr10": 9.32,
      "yr15": 10.51,
      "yr20": 12.26
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr1": 5.99,
      "yr5": 6.09,
      "yr10": 6.99,
      "yr15": 7.54,
      "yr20": 8.39
     },
     "middle": {
      "yr1": 5.86,
      "yr5": 5.58,
      "yr10": 6.28,
      "yr15": 6.6,
      "yr20": 7.16
     },
     "design": {
      "yr1": 5.73,
      "yr5": 5.02,
      "yr10": 5.47,
      "yr15": 5.52,
      "yr20": 5.76
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr1": 6.35,
      "yr5": 6.45,
      "yr10": 7.2,
      "yr15": 7.67,
      "yr20": 8.43
     },
     "middle": {
      "yr1": 6.28,
      "yr5": 4.9,
      "yr10": 4.36,
      "yr15": 4.03,
      "yr20": 3.81
     },
     "design": {
      "yr1": 6.19,
      "yr5": 1.86,
      "yr10": 0.0,
      "yr15": 0.0,
      "yr20": 0.0
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr1": 5.31,
      "yr5": 12.75,
      "yr10": 15.84,
      "yr15": 19.3,
      "yr20": 24.86
     },
     "middle": {
      "yr1": 5.57,
      "yr5": 16.65,
      "yr10": 21.23,
      "yr15": 27.06,
      "yr20": 37.39
     },
     "design": {
      "yr1": 5.31,
      "yr5": 16.67,
      "yr10": 21.4,
      "yr15": 27.23,
      "yr20": 37.61
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr1": [
      5.28,
      5.46
     ],
     "yr5": [
      0.71,
      2.74
     ],
     "yr10": [
      1.31,
      4.77
     ],
     "yr15": [
      1.27,
      5.84
     ],
     "yr20": [
      1.25,
      7.12
     ]
    },
    "gop": {
     "yr1": [
      5.84,
      6.12
     ],
     "yr5": [
      6.67,
      7.92
     ],
     "yr10": [
      7.81,
      9.32
     ],
     "yr15": [
      8.53,
      10.51
     ],
     "yr20": [
      9.62,
      12.26
     ]
    },
    "dem": {
     "yr1": [
      5.73,
      5.99
     ],
     "yr5": [
      5.02,
      6.09
     ],
     "yr10": [
      5.47,
      6.99
     ],
     "yr15": [
      5.52,
      7.54
     ],
     "yr20": [
      5.76,
      8.39
     ]
    },
    "lib": {
     "yr1": [
      6.19,
      6.35
     ],
     "yr5": [
      1.86,
      6.45
     ],
     "yr10": [
      0.0,
      7.2
     ],
     "yr15": [
      0.0,
      7.67
     ],
     "yr20": [
      0.0,
      8.43
     ]
    },
    "soc": {
     "yr1": [
      5.31,
      5.57
     ],
     "yr5": [
      12.75,
      16.67
     ],
     "yr10": [
      15.84,
      21.4
     ],
     "yr15": [
      19.3,
      27.23
     ],
     "yr20": [
      24.86,
      37.61
     ]
    }
   },
   "horizons_modeled": [
    "yr1",
    "yr5",
    "yr10",
    "yr15",
    "yr20"
   ],
   "basis": "fiscal_path from the model (party_raw.json detail.fiscal_path; Reclaim final run detail fiscal_path)"
  },
  "spending": {
   "label": "Fed Spending % of GDP",
   "unit": "% of GDP",
   "values": {
    "rcl": {
     "cautious": {
      "yr1": 23.24,
      "yr5": 22.55,
      "yr10": 22.52,
      "yr15": 22.58,
      "yr20": 23.1
     },
     "middle": {
      "yr1": 23.22,
      "yr5": 22.21,
      "yr10": 21.69,
      "yr15": 21.25,
      "yr20": 21.17
     },
     "design": {
      "yr1": 23.2,
      "yr5": 21.87,
      "yr10": 20.81,
      "yr15": 19.89,
      "yr20": 19.27
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr1": 23.32,
      "yr5": 23.66,
      "yr10": 24.76,
      "yr15": 25.74,
      "yr20": 27.09
     },
     "middle": {
      "yr1": 23.32,
      "yr5": 23.72,
      "yr10": 24.98,
      "yr15": 26.19,
      "yr20": 27.84
     },
     "design": {
      "yr1": 23.32,
      "yr5": 23.79,
      "yr10": 25.21,
      "yr15": 26.64,
      "yr20": 28.61
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr1": 23.32,
      "yr5": 23.63,
      "yr10": 24.57,
      "yr15": 25.33,
      "yr20": 26.4
     },
     "middle": {
      "yr1": 23.32,
      "yr5": 23.58,
      "yr10": 24.38,
      "yr15": 24.96,
      "yr20": 25.78
     },
     "design": {
      "yr1": 23.32,
      "yr5": 23.53,
      "yr10": 24.18,
      "yr15": 24.55,
      "yr20": 25.1
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr1": 23.32,
      "yr5": 23.69,
      "yr10": 24.7,
      "yr15": 25.51,
      "yr20": 26.6
     },
     "middle": {
      "yr1": 23.32,
      "yr5": 23.59,
      "yr10": 24.1,
      "yr15": 24.19,
      "yr20": 24.39
     },
     "design": {
      "yr1": 23.32,
      "yr5": 19.67,
      "yr10": 18.48,
      "yr15": 18.94,
      "yr20": 19.38
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr1": 23.32,
      "yr5": 23.87,
      "yr10": 26.65,
      "yr15": 30.38,
      "yr20": 36.21
     },
     "middle": {
      "yr1": 23.32,
      "yr5": 24.12,
      "yr10": 28.2,
      "yr15": 34.39,
      "yr20": 45.09
     },
     "design": {
      "yr1": 23.32,
      "yr5": 24.06,
      "yr10": 28.16,
      "yr15": 34.42,
      "yr20": 45.21
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr1": [
      23.2,
      23.24
     ],
     "yr5": [
      21.87,
      22.55
     ],
     "yr10": [
      20.81,
      22.52
     ],
     "yr15": [
      19.89,
      22.58
     ],
     "yr20": [
      19.27,
      23.1
     ]
    },
    "gop": {
     "yr1": [
      23.32,
      23.32
     ],
     "yr5": [
      23.66,
      23.79
     ],
     "yr10": [
      24.76,
      25.21
     ],
     "yr15": [
      25.74,
      26.64
     ],
     "yr20": [
      27.09,
      28.61
     ]
    },
    "dem": {
     "yr1": [
      23.32,
      23.32
     ],
     "yr5": [
      23.53,
      23.63
     ],
     "yr10": [
      24.18,
      24.57
     ],
     "yr15": [
      24.55,
      25.33
     ],
     "yr20": [
      25.1,
      26.4
     ]
    },
    "lib": {
     "yr1": [
      23.32,
      23.32
     ],
     "yr5": [
      19.67,
      23.69
     ],
     "yr10": [
      18.48,
      24.7
     ],
     "yr15": [
      18.94,
      25.51
     ],
     "yr20": [
      19.38,
      26.6
     ]
    },
    "soc": {
     "yr1": [
      23.32,
      23.32
     ],
     "yr5": [
      23.87,
      24.12
     ],
     "yr10": [
      26.65,
      28.2
     ],
     "yr15": [
      30.38,
      34.42
     ],
     "yr20": [
      36.21,
      45.21
     ]
    }
   },
   "horizons_modeled": [
    "yr1",
    "yr5",
    "yr10",
    "yr15",
    "yr20"
   ],
   "basis": "non-interest outlays + net interest from fiscal_path (equals the stored outlays field on the Reclaim run)",
   "derived": "nonint + interest"
  },
  "purchasing": {
   "label": "Purchasing Power (cumulative real wages)",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 13.71,
      "yr20": 24.53
     },
     "middle": {
      "yr10": 19.03,
      "yr20": 29.17
     },
     "design": {
      "yr10": 26.78,
      "yr20": 40.91
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 5.47,
      "yr20": 12.82
     },
     "middle": {
      "yr10": 6.69,
      "yr20": 12.33
     },
     "design": {
      "yr10": 7.23,
      "yr20": 12.23
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 7.08,
      "yr20": 14.56
     },
     "middle": {
      "yr10": 8.88,
      "yr20": 16.53
     },
     "design": {
      "yr10": 10.1,
      "yr20": 18.76
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 7.79,
      "yr20": 14.87
     },
     "middle": {
      "yr10": 9.81,
      "yr20": 19.77
     },
     "design": {
      "yr10": 13.95,
      "yr20": 24.4
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 1.53,
      "yr20": 12.26
     },
     "middle": {
      "yr10": 8.05,
      "yr20": 15.68
     },
     "design": {
      "yr10": 13.27,
      "yr20": 20.84
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      13.71,
      26.78
     ],
     "yr20": [
      24.53,
      40.91
     ]
    },
    "gop": {
     "yr10": [
      5.47,
      7.23
     ],
     "yr20": [
      12.23,
      12.82
     ]
    },
    "dem": {
     "yr10": [
      7.08,
      10.1
     ],
     "yr20": [
      14.56,
      18.76
     ]
    },
    "lib": {
     "yr10": [
      7.79,
      13.95
     ],
     "yr20": [
      14.87,
      24.4
     ]
    },
    "soc": {
     "yr10": [
      1.53,
      13.27
     ],
     "yr20": [
      12.26,
      20.84
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "wages_yr10 / wages_yr20 (cumulative real wage growth from today)"
  },
  "wages_cum": {
   "label": "Real Wage Growth (cumulative)",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 13.71,
      "yr20": 24.53
     },
     "middle": {
      "yr10": 19.03,
      "yr20": 29.17
     },
     "design": {
      "yr10": 26.78,
      "yr20": 40.91
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 5.47,
      "yr20": 12.82
     },
     "middle": {
      "yr10": 6.69,
      "yr20": 12.33
     },
     "design": {
      "yr10": 7.23,
      "yr20": 12.23
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 7.08,
      "yr20": 14.56
     },
     "middle": {
      "yr10": 8.88,
      "yr20": 16.53
     },
     "design": {
      "yr10": 10.1,
      "yr20": 18.76
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 7.79,
      "yr20": 14.87
     },
     "middle": {
      "yr10": 9.81,
      "yr20": 19.77
     },
     "design": {
      "yr10": 13.95,
      "yr20": 24.4
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 1.53,
      "yr20": 12.26
     },
     "middle": {
      "yr10": 8.05,
      "yr20": 15.68
     },
     "design": {
      "yr10": 13.27,
      "yr20": 20.84
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      13.71,
      26.78
     ],
     "yr20": [
      24.53,
      40.91
     ]
    },
    "gop": {
     "yr10": [
      5.47,
      7.23
     ],
     "yr20": [
      12.23,
      12.82
     ]
    },
    "dem": {
     "yr10": [
      7.08,
      10.1
     ],
     "yr20": [
      14.56,
      18.76
     ]
    },
    "lib": {
     "yr10": [
      7.79,
      13.95
     ],
     "yr20": [
      14.87,
      24.4
     ]
    },
    "soc": {
     "yr10": [
      1.53,
      13.27
     ],
     "yr20": [
      12.26,
      20.84
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "wages_yr10 / wages_yr20 (cumulative real wage growth from today)"
  },
  "wage": {
   "label": "Real Wage Growth (annualised)",
   "unit": "%/yr",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 1.29
     },
     "middle": {
      "yr10": 1.76
     },
     "design": {
      "yr10": 2.4
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 0.53
     },
     "middle": {
      "yr10": 0.65
     },
     "design": {
      "yr10": 0.7
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 0.69
     },
     "middle": {
      "yr10": 0.85
     },
     "design": {
      "yr10": 0.97
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 0.75
     },
     "middle": {
      "yr10": 0.94
     },
     "design": {
      "yr10": 1.31
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 0.15
     },
     "middle": {
      "yr10": 0.78
     },
     "design": {
      "yr10": 1.25
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      1.29,
      2.4
     ]
    },
    "gop": {
     "yr10": [
      0.53,
      0.7
     ]
    },
    "dem": {
     "yr10": [
      0.69,
      0.97
     ]
    },
    "lib": {
     "yr10": [
      0.75,
      1.31
     ]
    },
    "soc": {
     "yr10": [
      0.15,
      1.25
     ]
    }
   },
   "horizons_modeled": [
    "yr10"
   ],
   "basis": "annualised from cumulative wages over 10 years from today (Yr 10 only)",
   "notes": [
    "Yr 20 annual rate not staged: the site Reclaim Yr 20 value (2.6%/yr) does not reproduce from annualising the cumulative series, so that convention is unverified. Use purchasing / wages_cum for Yr 20."
   ],
   "derived": "annualised cumulative wages"
  },
  "earn": {
   "label": "Avg Earnings",
   "unit": "$K (2026)",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 70.5,
      "yr20": 77.21
     },
     "middle": {
      "yr10": 73.8,
      "yr20": 80.08
     },
     "design": {
      "yr10": 78.61,
      "yr20": 87.36
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 65.39,
      "yr20": 69.95
     },
     "middle": {
      "yr10": 66.15,
      "yr20": 69.64
     },
     "design": {
      "yr10": 66.48,
      "yr20": 69.58
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 66.39,
      "yr20": 71.03
     },
     "middle": {
      "yr10": 67.5,
      "yr20": 72.25
     },
     "design": {
      "yr10": 68.26,
      "yr20": 73.63
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 66.83,
      "yr20": 71.22
     },
     "middle": {
      "yr10": 68.08,
      "yr20": 74.26
     },
     "design": {
      "yr10": 70.65,
      "yr20": 77.13
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 62.95,
      "yr20": 69.6
     },
     "middle": {
      "yr10": 66.99,
      "yr20": 71.72
     },
     "design": {
      "yr10": 70.23,
      "yr20": 74.92
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      70.5,
      78.61
     ],
     "yr20": [
      77.21,
      87.36
     ]
    },
    "gop": {
     "yr10": [
      65.39,
      66.48
     ],
     "yr20": [
      69.58,
      69.95
     ]
    },
    "dem": {
     "yr10": [
      66.39,
      68.26
     ],
     "yr20": [
      71.03,
      73.63
     ]
    },
    "lib": {
     "yr10": [
      66.83,
      70.65
     ],
     "yr20": [
      71.22,
      77.13
     ]
    },
    "soc": {
     "yr10": [
      62.95,
      70.23
     ],
     "yr20": [
      69.6,
      74.92
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "site Today value $62K x (1 + cumulative real wage growth); reproduces the site Reclaim note ($73.9K integrated middle Yr 10)",
   "notes": [
    "The CBO earnings column on the site is the Feb 2026 deck figure, not 62 x CBO wage growth; compare party earnings with Reclaim on this definition, not with the deck baseline."
   ],
   "derived": "62 x (1 + wages/100)"
  },
  "gdp_level": {
   "label": "Real GDP level vs CBO",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 0.67,
      "yr20": 1.05
     },
     "middle": {
      "yr10": 2.22,
      "yr20": 3.81
     },
     "design": {
      "yr10": 4.03,
      "yr20": 6.68
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": -1.62,
      "yr20": -1.92
     },
     "middle": {
      "yr10": -1.36,
      "yr20": -1.86
     },
     "design": {
      "yr10": -0.57,
      "yr20": -1.27
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": -0.61,
      "yr20": -1.51
     },
     "middle": {
      "yr10": 0.39,
      "yr20": 0.14
     },
     "design": {
      "yr10": 1.98,
      "yr20": 2.59
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 2.82,
      "yr20": 3.63
     },
     "middle": {
      "yr10": 5.44,
      "yr20": 7.54
     },
     "design": {
      "yr10": 8.84,
      "yr20": 11.41
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": -5.65,
      "yr20": -5.64
     },
     "middle": {
      "yr10": -4.08,
      "yr20": -2.82
     },
     "design": {
      "yr10": -1.56,
      "yr20": 0.61
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      0.67,
      4.03
     ],
     "yr20": [
      1.05,
      6.68
     ]
    },
    "gop": {
     "yr10": [
      -1.62,
      -0.57
     ],
     "yr20": [
      -1.92,
      -1.27
     ]
    },
    "dem": {
     "yr10": [
      -0.61,
      1.98
     ],
     "yr20": [
      -1.51,
      2.59
     ]
    },
    "lib": {
     "yr10": [
      2.82,
      8.84
     ],
     "yr20": [
      3.63,
      11.41
     ]
    },
    "soc": {
     "yr10": [
      -5.65,
      -1.56
     ],
     "yr20": [
      -5.64,
      0.61
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "gdp_yr10 / gdp_yr20 (level difference from CBO)"
  },
  "gdp": {
   "label": "GDP Growth (annualised, Yr 10)",
   "unit": "%/yr",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 1.87
     },
     "middle": {
      "yr10": 2.02
     },
     "design": {
      "yr10": 2.2
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 1.63
     },
     "middle": {
      "yr10": 1.66
     },
     "design": {
      "yr10": 1.74
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 1.74
     },
     "middle": {
      "yr10": 1.84
     },
     "design": {
      "yr10": 2.0
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 2.08
     },
     "middle": {
      "yr10": 2.34
     },
     "design": {
      "yr10": 2.67
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 1.21
     },
     "middle": {
      "yr10": 1.38
     },
     "design": {
      "yr10": 1.64
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      1.87,
      2.2
     ]
    },
    "gop": {
     "yr10": [
      1.63,
      1.74
     ]
    },
    "dem": {
     "yr10": [
      1.74,
      2.0
     ]
    },
    "lib": {
     "yr10": [
      2.08,
      2.67
     ]
    },
    "soc": {
     "yr10": [
      1.21,
      1.64
     ]
    }
   },
   "horizons_modeled": [
    "yr10"
   ],
   "basis": "CBO Yr-10 real growth 1.8%/yr compounded 10 years, scaled by the modeled level gap, annualised; reproduces the site note 2.04% for the integrated middle case",
   "notes": [
    "Yr 20 annual growth is not staged: the site Reclaim Yr 20 value (2.2%) does not reproduce from this conversion, so the Yr 20 convention is unverified. Use gdp_level for Yr 20."
   ],
   "derived": "annualised level"
  },
  "unemployment": {
   "label": "Unemployment",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 3.97,
      "yr20": 3.79
     },
     "middle": {
      "yr10": 3.78,
      "yr20": 3.6
     },
     "design": {
      "yr10": 3.57,
      "yr20": 3.4
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 4.17,
      "yr20": 3.99
     },
     "middle": {
      "yr10": 4.17,
      "yr20": 3.99
     },
     "design": {
      "yr10": 4.17,
      "yr20": 3.99
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 4.17,
      "yr20": 3.99
     },
     "middle": {
      "yr10": 4.17,
      "yr20": 3.99
     },
     "design": {
      "yr10": 4.17,
      "yr20": 3.99
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 4.17,
      "yr20": 3.99
     },
     "middle": {
      "yr10": 4.12,
      "yr20": 3.94
     },
     "design": {
      "yr10": 4.07,
      "yr20": 3.89
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 4.97,
      "yr20": 4.79
     },
     "middle": {
      "yr10": 4.17,
      "yr20": 3.99
     },
     "design": {
      "yr10": 3.4,
      "yr20": 3.4
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      3.57,
      3.97
     ],
     "yr20": [
      3.4,
      3.79
     ]
    },
    "gop": {
     "yr10": [
      4.17,
      4.17
     ],
     "yr20": [
      3.99,
      3.99
     ]
    },
    "dem": {
     "yr10": [
      4.17,
      4.17
     ],
     "yr20": [
      3.99,
      3.99
     ]
    },
    "lib": {
     "yr10": [
      4.07,
      4.17
     ],
     "yr20": [
      3.89,
      3.99
     ]
    },
    "soc": {
     "yr10": [
      3.4,
      4.97
     ],
     "yr20": [
      3.4,
      4.79
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "unemp_yr10 / unemp_yr20"
  },
  "taxrate": {
   "label": "Total federal tax rate, middle fifth (all-in)",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 15.54,
      "yr20": 12.14
     },
     "middle": {
      "yr10": 15.24,
      "yr20": 11.84
     },
     "design": {
      "yr10": 14.99,
      "yr20": 11.59
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 14.1,
      "yr20": 14.1
     },
     "middle": {
      "yr10": 13.8,
      "yr20": 13.8
     },
     "design": {
      "yr10": 13.5,
      "yr20": 13.5
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 13.48,
      "yr20": 13.48
     },
     "middle": {
      "yr10": 13.25,
      "yr20": 13.25
     },
     "design": {
      "yr10": 13.02,
      "yr20": 13.02
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 13.1,
      "yr20": 13.1
     },
     "middle": {
      "yr10": 11.9,
      "yr20": 10.9
     },
     "design": {
      "yr10": 9.2,
      "yr20": 5.7
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 15.0,
      "yr20": 15.0
     },
     "middle": {
      "yr10": 13.75,
      "yr20": 13.75
     },
     "design": {
      "yr10": 11.5,
      "yr20": 11.5
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      14.99,
      15.54
     ],
     "yr20": [
      11.59,
      12.14
     ]
    },
    "gop": {
     "yr10": [
      13.5,
      14.1
     ],
     "yr20": [
      13.5,
      14.1
     ]
    },
    "dem": {
     "yr10": [
      13.02,
      13.48
     ],
     "yr20": [
      13.02,
      13.48
     ]
    },
    "lib": {
     "yr10": [
      9.2,
      13.1
     ],
     "yr20": [
      5.7,
      13.1
     ]
    },
    "soc": {
     "yr10": [
      11.5,
      15.0
     ],
     "yr20": [
      11.5,
      15.0
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "tax_yr10 / tax_yr20"
  },
  "poverty": {
   "label": "Poverty Rate (official)",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 9.54,
      "yr20": 9.41
     },
     "middle": {
      "yr10": 9.14,
      "yr20": 8.88
     },
     "design": {
      "yr10": 8.44,
      "yr20": 7.92
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 10.3,
      "yr20": 10.3
     },
     "middle": {
      "yr10": 10.3,
      "yr20": 10.3
     },
     "design": {
      "yr10": 10.29,
      "yr20": 10.29
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 10.18,
      "yr20": 10.18
     },
     "middle": {
      "yr10": 10.11,
      "yr20": 10.1
     },
     "design": {
      "yr10": 10.01,
      "yr20": 9.98
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 10.07,
      "yr20": 10.07
     },
     "middle": {
      "yr10": 10.75,
      "yr20": 11.48
     },
     "design": {
      "yr10": 11.24,
      "yr20": 12.67
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 9.98,
      "yr20": 9.98
     },
     "middle": {
      "yr10": 6.13,
      "yr20": 6.13
     },
     "design": {
      "yr10": 2.07,
      "yr20": 2.08
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      8.44,
      9.54
     ],
     "yr20": [
      7.92,
      9.41
     ]
    },
    "gop": {
     "yr10": [
      10.29,
      10.3
     ],
     "yr20": [
      10.29,
      10.3
     ]
    },
    "dem": {
     "yr10": [
      10.01,
      10.18
     ],
     "yr20": [
      9.98,
      10.18
     ]
    },
    "lib": {
     "yr10": [
      10.07,
      11.24
     ],
     "yr20": [
      10.07,
      12.67
     ]
    },
    "soc": {
     "yr10": [
      2.07,
      9.98
     ],
     "yr20": [
      2.08,
      9.98
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "opm_yr10 / opm_yr20"
  },
  "col": {
   "label": "Cost of Living (burden)",
   "unit": "index, CBO=100",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 99.15,
      "yr20": 94.32
     },
     "middle": {
      "yr10": 96.94,
      "yr20": 92.65
     },
     "design": {
      "yr10": 94.35,
      "yr20": 88.85
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 100.43,
      "yr20": 100.4
     },
     "middle": {
      "yr10": 99.57,
      "yr20": 100.26
     },
     "design": {
      "yr10": 97.99,
      "yr20": 98.95
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 98.18,
      "yr20": 98.15
     },
     "middle": {
      "yr10": 96.19,
      "yr20": 96.13
     },
     "design": {
      "yr10": 94.39,
      "yr20": 93.99
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 97.71,
      "yr20": 97.85
     },
     "middle": {
      "yr10": 96.05,
      "yr20": 94.43
     },
     "design": {
      "yr10": 92.33,
      "yr20": 88.99
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 103.66,
      "yr20": 102.09
     },
     "middle": {
      "yr10": 97.75,
      "yr20": 97.69
     },
     "design": {
      "yr10": 90.28,
      "yr20": 90.36
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      94.35,
      99.15
     ],
     "yr20": [
      88.85,
      94.32
     ]
    },
    "gop": {
     "yr10": [
      97.99,
      100.43
     ],
     "yr20": [
      98.95,
      100.4
     ]
    },
    "dem": {
     "yr10": [
      94.39,
      98.18
     ],
     "yr20": [
      93.99,
      98.15
     ]
    },
    "lib": {
     "yr10": [
      92.33,
      97.71
     ],
     "yr20": [
      88.99,
      97.85
     ]
    },
    "soc": {
     "yr10": [
      90.28,
      103.66
     ],
     "yr20": [
      90.36,
      102.09
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "col_yr10 / col_yr20"
  },
  "trust": {
   "label": "Trust in Government",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 22.0,
      "yr20": 23.0
     },
     "middle": {
      "yr10": 30.49,
      "yr20": 28.72
     },
     "design": {
      "yr10": 43.0,
      "yr20": 39.0
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 18.0,
      "yr20": 18.0
     },
     "middle": {
      "yr10": 18.0,
      "yr20": 18.0
     },
     "design": {
      "yr10": 18.52,
      "yr20": 18.5
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 18.0,
      "yr20": 18.0
     },
     "middle": {
      "yr10": 18.93,
      "yr20": 18.67
     },
     "design": {
      "yr10": 21.27,
      "yr20": 20.39
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 18.0,
      "yr20": 18.0
     },
     "middle": {
      "yr10": 19.34,
      "yr20": 19.29
     },
     "design": {
      "yr10": 24.7,
      "yr20": 22.63
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 18.0,
      "yr20": 18.0
     },
     "middle": {
      "yr10": 19.13,
      "yr20": 18.94
     },
     "design": {
      "yr10": 25.76,
      "yr20": 22.6
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      22.0,
      43.0
     ],
     "yr20": [
      23.0,
      39.0
     ]
    },
    "gop": {
     "yr10": [
      18.0,
      18.52
     ],
     "yr20": [
      18.0,
      18.5
     ]
    },
    "dem": {
     "yr10": [
      18.0,
      21.27
     ],
     "yr20": [
      18.0,
      20.39
     ]
    },
    "lib": {
     "yr10": [
      18.0,
      24.7
     ],
     "yr20": [
      18.0,
      22.63
     ]
    },
    "soc": {
     "yr10": [
      18.0,
      25.76
     ],
     "yr20": [
      18.0,
      22.6
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "trust_yr10 / trust_yr20"
  },
  "healthcare": {
   "label": "Healthcare % of GDP",
   "unit": "% of GDP",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 20.14
     },
     "middle": {
      "yr10": 19.67
     },
     "design": {
      "yr10": 19.17
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 21.05
     },
     "middle": {
      "yr10": 21.04
     },
     "design": {
      "yr10": 21.03
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 21.11
     },
     "middle": {
      "yr10": 21.06
     },
     "design": {
      "yr10": 21.01
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 21.07
     },
     "middle": {
      "yr10": 20.86
     },
     "design": {
      "yr10": 20.24
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 20.82
     },
     "middle": {
      "yr10": 19.57
     },
     "design": {
      "yr10": 18.33
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      19.17,
      20.14
     ]
    },
    "gop": {
     "yr10": [
      21.03,
      21.05
     ]
    },
    "dem": {
     "yr10": [
      21.01,
      21.11
     ]
    },
    "lib": {
     "yr10": [
      20.24,
      21.07
     ]
    },
    "soc": {
     "yr10": [
      18.33,
      20.82
     ]
    }
   },
   "horizons_modeled": [
    "yr10"
   ],
   "basis": "health_share_gdp_yr10",
   "yr20_pct_below_extended_cms_path": {
    "rcl": {
     "cautious": {
      "yr20": 4.64
     },
     "middle": {
      "yr20": 6.95
     },
     "design": {
      "yr20": 9.42
     }
    },
    "gop": {
     "cautious": {
      "yr20": 0.09
     },
     "middle": {
      "yr20": 0.14
     },
     "design": {
      "yr20": 0.19
     }
    },
    "dem": {
     "cautious": {
      "yr20": -0.2
     },
     "middle": {
      "yr20": 0.05
     },
     "design": {
      "yr20": 0.3
     }
    },
    "lib": {
     "cautious": {
      "yr20": 0.0
     },
     "middle": {
      "yr20": 1.0
     },
     "design": {
      "yr20": 3.96
     }
    },
    "soc": {
     "cautious": {
      "yr20": 1.2
     },
     "middle": {
      "yr20": 7.1
     },
     "design": {
      "yr20": 13.0
     }
    }
   },
   "notes": [
    "Yr 20 is modeled only as % below the extended CMS path (CMS publishes no level past 2034); shown separately."
   ]
  },
  "healthcare_cost": {
   "label": "Healthcare Cost per Family (premium)",
   "unit": "$K",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 42.01,
      "yr20": 65.64
     },
     "middle": {
      "yr10": 40.81,
      "yr20": 63.69
     },
     "design": {
      "yr10": 39.57,
      "yr20": 61.69
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 44.2,
      "yr20": 69.2
     },
     "middle": {
      "yr10": 44.07,
      "yr20": 68.99
     },
     "design": {
      "yr10": 43.76,
      "yr20": 68.51
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 44.2,
      "yr20": 69.2
     },
     "middle": {
      "yr10": 44.13,
      "yr20": 69.1
     },
     "design": {
      "yr10": 44.07,
      "yr20": 68.99
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 44.2,
      "yr20": 69.2
     },
     "middle": {
      "yr10": 43.76,
      "yr20": 68.51
     },
     "design": {
      "yr10": 42.43,
      "yr20": 66.43
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 43.67,
      "yr20": 68.37
     },
     "middle": {
      "yr10": 41.06,
      "yr20": 64.29
     },
     "design": {
      "yr10": 38.45,
      "yr20": 60.2
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      39.57,
      42.01
     ],
     "yr20": [
      61.69,
      65.64
     ]
    },
    "gop": {
     "yr10": [
      43.76,
      44.2
     ],
     "yr20": [
      68.51,
      69.2
     ]
    },
    "dem": {
     "yr10": [
      44.07,
      44.2
     ],
     "yr20": [
      68.99,
      69.2
     ]
    },
    "lib": {
     "yr10": [
      42.43,
      44.2
     ],
     "yr20": [
      66.43,
      69.2
     ]
    },
    "soc": {
     "yr10": [
      38.45,
      43.67
     ],
     "yr20": [
      60.2,
      68.37
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "premium_yr10 / premium_yr20"
  },
  "housing_pti": {
   "label": "Housing Price-to-Income",
   "unit": "x",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 4.62,
      "yr20": 4.62
     },
     "middle": {
      "yr10": 4.7,
      "yr20": 4.7
     },
     "design": {
      "yr10": 4.86,
      "yr20": 4.87
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 4.72,
      "yr20": 4.72
     },
     "middle": {
      "yr10": 4.61,
      "yr20": 4.62
     },
     "design": {
      "yr10": 4.44,
      "yr20": 4.44
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 4.73,
      "yr20": 4.74
     },
     "middle": {
      "yr10": 4.7,
      "yr20": 4.7
     },
     "design": {
      "yr10": 4.72,
      "yr20": 4.72
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 4.71,
      "yr20": 4.71
     },
     "middle": {
      "yr10": 4.8,
      "yr20": 4.8
     },
     "design": {
      "yr10": 5.17,
      "yr20": 5.17
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 4.6,
      "yr20": 4.6
     },
     "middle": {
      "yr10": 4.14,
      "yr20": 4.14
     },
     "design": {
      "yr10": 3.71,
      "yr20": 3.71
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      4.62,
      4.86
     ],
     "yr20": [
      4.62,
      4.87
     ]
    },
    "gop": {
     "yr10": [
      4.44,
      4.72
     ],
     "yr20": [
      4.44,
      4.72
     ]
    },
    "dem": {
     "yr10": [
      4.7,
      4.73
     ],
     "yr20": [
      4.7,
      4.74
     ]
    },
    "lib": {
     "yr10": [
      4.71,
      5.17
     ],
     "yr20": [
      4.71,
      5.17
     ]
    },
    "soc": {
     "yr10": [
      3.71,
      4.6
     ],
     "yr20": [
      3.71,
      4.6
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "pti_yr10 / pti_yr20"
  },
  "spm": {
   "label": "Poverty Rate (SPM)",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 12.46,
      "yr20": 12.39
     },
     "middle": {
      "yr10": 11.36,
      "yr20": 11.16
     },
     "design": {
      "yr10": 10.41,
      "yr20": 10.08
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 13.26,
      "yr20": 13.26
     },
     "middle": {
      "yr10": 13.25,
      "yr20": 13.25
     },
     "design": {
      "yr10": 13.18,
      "yr20": 13.18
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 11.85,
      "yr20": 11.85
     },
     "middle": {
      "yr10": 11.16,
      "yr20": 11.16
     },
     "design": {
      "yr10": 10.56,
      "yr20": 10.55
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 13.09,
      "yr20": 13.09
     },
     "middle": {
      "yr10": 14.74,
      "yr20": 16.52
     },
     "design": {
      "yr10": 18.04,
      "yr20": 23.41
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 12.71,
      "yr20": 12.71
     },
     "middle": {
      "yr10": 7.79,
      "yr20": 7.79
     },
     "design": {
      "yr10": 2.81,
      "yr20": 2.82
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      10.41,
      12.46
     ],
     "yr20": [
      10.08,
      12.39
     ]
    },
    "gop": {
     "yr10": [
      13.18,
      13.26
     ],
     "yr20": [
      13.18,
      13.26
     ]
    },
    "dem": {
     "yr10": [
      10.56,
      11.85
     ],
     "yr20": [
      10.55,
      11.85
     ]
    },
    "lib": {
     "yr10": [
      13.09,
      18.04
     ],
     "yr20": [
      13.09,
      23.41
     ]
    },
    "soc": {
     "yr10": [
      2.81,
      12.71
     ],
     "yr20": [
      2.82,
      12.71
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "spm_yr10 / spm_yr20"
  },
  "net": {
   "label": "Typical family, net yearly change",
   "unit": "2026 $",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 1836.23,
      "yr20": 6054.09
     },
     "middle": {
      "yr10": 4219.75,
      "yr20": 8207.93
     },
     "design": {
      "yr10": 7393.96,
      "yr20": 12571.18
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": -218.5,
      "yr20": -197.19
     },
     "middle": {
      "yr10": 495.28,
      "yr20": -39.02
     },
     "design": {
      "yr10": 1018.23,
      "yr20": 292.43
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 715.01,
      "yr20": 743.64
     },
     "middle": {
      "yr10": 2029.49,
      "yr20": 2078.1
     },
     "design": {
      "yr10": 2948.94,
      "yr20": 3295.24
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 1111.95,
      "yr20": 998.26
     },
     "middle": {
      "yr10": 2639.42,
      "yr20": 4032.0
     },
     "design": {
      "yr10": 6159.89,
      "yr20": 9386.04
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": -2257.22,
      "yr20": -1042.55
     },
     "middle": {
      "yr10": 2835.03,
      "yr20": 3111.19
     },
     "design": {
      "yr10": 9498.89,
      "yr20": 9827.0
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      1836.23,
      7393.96
     ],
     "yr20": [
      6054.09,
      12571.18
     ]
    },
    "gop": {
     "yr10": [
      -218.5,
      1018.23
     ],
     "yr20": [
      -197.19,
      292.43
     ]
    },
    "dem": {
     "yr10": [
      715.01,
      2948.94
     ],
     "yr20": [
      743.64,
      3295.24
     ]
    },
    "lib": {
     "yr10": [
      1111.95,
      6159.89
     ],
     "yr20": [
      998.26,
      9386.04
     ]
    },
    "soc": {
     "yr10": [
      -2257.22,
      9498.89
     ],
     "yr20": [
      -1042.55,
      9827.0
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "net_yr10 / net_yr20"
  },
  "interest": {
   "label": "Net interest",
   "unit": "% of GDP",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 3.65,
      "yr20": 4.29
     },
     "middle": {
      "yr10": 3.34,
      "yr20": 3.16
     },
     "design": {
      "yr10": 2.99,
      "yr20": 2.08
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 4.91,
      "yr20": 6.74
     },
     "middle": {
      "yr10": 5.13,
      "yr20": 7.49
     },
     "design": {
      "yr10": 5.36,
      "yr20": 8.26
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 4.72,
      "yr20": 6.05
     },
     "middle": {
      "yr10": 4.53,
      "yr20": 5.43
     },
     "design": {
      "yr10": 4.33,
      "yr20": 4.75
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 4.85,
      "yr20": 6.25
     },
     "middle": {
      "yr10": 4.25,
      "yr20": 4.04
     },
     "design": {
      "yr10": 3.2,
      "yr20": 1.76
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 6.8,
      "yr20": 15.86
     },
     "middle": {
      "yr10": 8.35,
      "yr20": 24.74
     },
     "design": {
      "yr10": 8.31,
      "yr20": 24.86
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      2.99,
      3.65
     ],
     "yr20": [
      2.08,
      4.29
     ]
    },
    "gop": {
     "yr10": [
      4.91,
      5.36
     ],
     "yr20": [
      6.74,
      8.26
     ]
    },
    "dem": {
     "yr10": [
      4.33,
      4.72
     ],
     "yr20": [
      4.75,
      6.05
     ]
    },
    "lib": {
     "yr10": [
      3.2,
      4.85
     ],
     "yr20": [
      1.76,
      6.25
     ]
    },
    "soc": {
     "yr10": [
      6.8,
      8.35
     ],
     "yr20": [
      15.86,
      24.86
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "interest_yr10 / interest_yr20"
  },
  "pi_share": {
   "label": "Mortgage payment share of income",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 30.34,
      "yr20": 30.36
     },
     "middle": {
      "yr10": 28.67,
      "yr20": 28.69
     },
     "design": {
      "yr10": 29.7,
      "yr20": 29.72
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 33.44,
      "yr20": 33.46
     },
     "middle": {
      "yr10": 33.9,
      "yr20": 33.92
     },
     "design": {
      "yr10": 34.46,
      "yr20": 34.48
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 33.23,
      "yr20": 33.24
     },
     "middle": {
      "yr10": 32.58,
      "yr20": 32.6
     },
     "design": {
      "yr10": 31.63,
      "yr20": 31.65
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 33.27,
      "yr20": 33.28
     },
     "middle": {
      "yr10": 32.15,
      "yr20": 32.16
     },
     "design": {
      "yr10": 31.57,
      "yr20": 31.59
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 37.42,
      "yr20": 37.44
     },
     "middle": {
      "yr10": 34.32,
      "yr20": 34.34
     },
     "design": {
      "yr10": 30.76,
      "yr20": 30.78
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      28.67,
      30.34
     ],
     "yr20": [
      28.69,
      30.36
     ]
    },
    "gop": {
     "yr10": [
      33.44,
      34.46
     ],
     "yr20": [
      33.46,
      34.48
     ]
    },
    "dem": {
     "yr10": [
      31.63,
      33.23
     ],
     "yr20": [
      31.65,
      33.24
     ]
    },
    "lib": {
     "yr10": [
      31.57,
      33.27
     ],
     "yr20": [
      31.59,
      33.28
     ]
    },
    "soc": {
     "yr10": [
      30.76,
      37.42
     ],
     "yr20": [
      30.78,
      37.44
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "pi_share_yr10 / pi_share_yr20"
  },
  "own": {
   "label": "Homeownership rate",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 65.5,
      "yr20": 64.0
     },
     "middle": {
      "yr10": 67.06,
      "yr20": 65.56
     },
     "design": {
      "yr10": 69.25,
      "yr20": 67.75
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 63.79,
      "yr20": 62.29
     },
     "middle": {
      "yr10": 63.75,
      "yr20": 62.25
     },
     "design": {
      "yr10": 63.71,
      "yr20": 62.21
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 64.22,
      "yr20": 62.72
     },
     "middle": {
      "yr10": 64.55,
      "yr20": 63.05
     },
     "design": {
      "yr10": 64.99,
      "yr20": 63.49
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 63.87,
      "yr20": 62.37
     },
     "middle": {
      "yr10": 64.35,
      "yr20": 62.85
     },
     "design": {
      "yr10": 65.77,
      "yr20": 64.27
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 62.78,
      "yr20": 61.28
     },
     "middle": {
      "yr10": 62.24,
      "yr20": 60.74
     },
     "design": {
      "yr10": 62.29,
      "yr20": 60.79
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      65.5,
      69.25
     ],
     "yr20": [
      64.0,
      67.75
     ]
    },
    "gop": {
     "yr10": [
      63.71,
      63.79
     ],
     "yr20": [
      62.21,
      62.29
     ]
    },
    "dem": {
     "yr10": [
      64.22,
      64.99
     ],
     "yr20": [
      62.72,
      63.49
     ]
    },
    "lib": {
     "yr10": [
      63.87,
      65.77
     ],
     "yr20": [
      62.37,
      64.27
     ]
    },
    "soc": {
     "yr10": [
      62.24,
      62.78
     ],
     "yr20": [
      60.74,
      61.28
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "own_yr10 / own_yr20"
  },
  "goodjob": {
   "label": "Good-job rate",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 76.2,
      "yr20": 79.5
     },
     "middle": {
      "yr10": 77.9,
      "yr20": 82.1
     },
     "design": {
      "yr10": 80.1,
      "yr20": 84.3
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 71.6,
      "yr20": 75.2
     },
     "middle": {
      "yr10": 71.7,
      "yr20": 75.1
     },
     "design": {
      "yr10": 73.1,
      "yr20": 75.1
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 71.7,
      "yr20": 76.3
     },
     "middle": {
      "yr10": 73.3,
      "yr20": 77.0
     },
     "design": {
      "yr10": 73.4,
      "yr20": 77.3
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 71.7,
      "yr20": 76.2
     },
     "middle": {
      "yr10": 73.4,
      "yr20": 77.6
     },
     "design": {
      "yr10": 75.1,
      "yr20": 79.1
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 76.9,
      "yr20": 81.9
     },
     "middle": {
      "yr10": 83.3,
      "yr20": 86.9
     },
     "design": {
      "yr10": 89.0,
      "yr20": 91.5
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      76.2,
      80.1
     ],
     "yr20": [
      79.5,
      84.3
     ]
    },
    "gop": {
     "yr10": [
      71.6,
      73.1
     ],
     "yr20": [
      75.1,
      75.2
     ]
    },
    "dem": {
     "yr10": [
      71.7,
      73.4
     ],
     "yr20": [
      76.3,
      77.3
     ]
    },
    "lib": {
     "yr10": [
      71.7,
      75.1
     ],
     "yr20": [
      76.2,
      79.1
     ]
    },
    "soc": {
     "yr10": [
      76.9,
      89.0
     ],
     "yr20": [
      81.9,
      91.5
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "goodjob_yr10 / goodjob_yr20"
  },
  "epop": {
   "label": "Prime-age employment rate",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 82.11,
      "yr20": 82.98
     },
     "middle": {
      "yr10": 82.75,
      "yr20": 83.57
     },
     "design": {
      "yr10": 83.43,
      "yr20": 84.18
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 82.22,
      "yr20": 82.98
     },
     "middle": {
      "yr10": 82.22,
      "yr20": 82.98
     },
     "design": {
      "yr10": 82.22,
      "yr20": 82.98
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 82.52,
      "yr20": 83.28
     },
     "middle": {
      "yr10": 82.67,
      "yr20": 83.43
     },
     "design": {
      "yr10": 82.82,
      "yr20": 83.58
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 82.22,
      "yr20": 82.98
     },
     "middle": {
      "yr10": 82.29,
      "yr20": 83.06
     },
     "design": {
      "yr10": 82.41,
      "yr20": 83.17
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 79.53,
      "yr20": 80.29
     },
     "middle": {
      "yr10": 80.75,
      "yr20": 81.51
     },
     "design": {
      "yr10": 83.48,
      "yr20": 84.09
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      82.11,
      83.43
     ],
     "yr20": [
      82.98,
      84.18
     ]
    },
    "gop": {
     "yr10": [
      82.22,
      82.22
     ],
     "yr20": [
      82.98,
      82.98
     ]
    },
    "dem": {
     "yr10": [
      82.52,
      82.82
     ],
     "yr20": [
      83.28,
      83.58
     ]
    },
    "lib": {
     "yr10": [
      82.22,
      82.41
     ],
     "yr20": [
      82.98,
      83.17
     ]
    },
    "soc": {
     "yr10": [
      79.53,
      83.48
     ],
     "yr20": [
      80.29,
      84.09
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "epop_yr10 / epop_yr20"
  },
  "retire": {
   "label": "Workers saving in a retirement plan",
   "unit": "%",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 73.73,
      "yr20": 97.14
     },
     "middle": {
      "yr10": 73.73,
      "yr20": 97.14
     },
     "design": {
      "yr10": 73.73,
      "yr20": 97.14
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "middle": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "design": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "middle": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "design": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "middle": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "design": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "middle": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "design": {
      "yr10": 56.0,
      "yr20": 56.0
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      73.73,
      73.73
     ],
     "yr20": [
      97.14,
      97.14
     ]
    },
    "gop": {
     "yr10": [
      56.0,
      56.0
     ],
     "yr20": [
      56.0,
      56.0
     ]
    },
    "dem": {
     "yr10": [
      56.0,
      56.0
     ],
     "yr20": [
      56.0,
      56.0
     ]
    },
    "lib": {
     "yr10": [
      56.0,
      56.0
     ],
     "yr20": [
      56.0,
      56.0
     ]
    },
    "soc": {
     "yr10": [
      56.0,
      56.0
     ],
     "yr20": [
      56.0,
      56.0
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "retire_yr10 / retire_yr20"
  },
  "networth_sra_added": {
   "label": "Middle-fifth net worth: SRA added",
   "unit": "2026 $",
   "values": {
    "rcl": {
     "cautious": {
      "yr10": 9494,
      "yr20": 66021
     },
     "middle": {
      "yr10": 10178,
      "yr20": 77865
     },
     "design": {
      "yr10": 11076,
      "yr20": 94406
     },
     "middle_is_central": true
    },
    "gop": {
     "cautious": {
      "yr10": 0,
      "yr20": 0
     },
     "middle": {
      "yr10": 0,
      "yr20": 0
     },
     "design": {
      "yr10": 0,
      "yr20": 0
     },
     "middle_is_central": true
    },
    "dem": {
     "cautious": {
      "yr10": 0,
      "yr20": 0
     },
     "middle": {
      "yr10": 0,
      "yr20": 0
     },
     "design": {
      "yr10": 0,
      "yr20": 0
     },
     "middle_is_central": true
    },
    "lib": {
     "cautious": {
      "yr10": 0,
      "yr20": 0
     },
     "middle": {
      "yr10": 0,
      "yr20": 0
     },
     "design": {
      "yr10": 0,
      "yr20": 0
     },
     "middle_is_central": true
    },
    "soc": {
     "cautious": {
      "yr10": 0,
      "yr20": 0
     },
     "middle": {
      "yr10": 0,
      "yr20": 0
     },
     "design": {
      "yr10": 0,
      "yr20": 0
     },
     "middle_is_central": true
    }
   },
   "band": {
    "rcl": {
     "yr10": [
      9494,
      11076
     ],
     "yr20": [
      66021,
      94406
     ]
    },
    "gop": {
     "yr10": [
      0,
      0
     ],
     "yr20": [
      0,
      0
     ]
    },
    "dem": {
     "yr10": [
      0,
      0
     ],
     "yr20": [
      0,
      0
     ]
    },
    "lib": {
     "yr10": [
      0,
      0
     ],
     "yr20": [
      0,
      0
     ]
    },
    "soc": {
     "yr10": [
      0,
      0
     ],
     "yr20": [
      0,
      0
     ]
    }
   },
   "horizons_modeled": [
    "yr10",
    "yr20"
   ],
   "basis": "Reclaim: SRA balance from final wage path (net_worth_final.json). Parties: no sized SRA-type position, held at CBO (party model networth = SCF median, no addition)"
  }
 },
 "no_model": {
  "disc": "No model of discretionary-income share for Reclaim or any party.",
  "savings": "Family savings not defined or modeled for Reclaim or any party.",
  "savings_rate": "No household saving-rate model for Reclaim or any party.",
  "assistance": "No model of assistance recipient counts for Reclaim or any party.",
  "housing": "Undefined index; use housing_pti and pi_share.",
  "smallbiz": "No number for anyone (party results: Tie, no number for anyone).",
  "freedom": "Not a measurable outcome; no defined index.",
  "retirement": "Undefined NPV; use retire (workers saving in a plan) and SRA balances.",
  "sp500": "Stock returns are not a policy outcome; row dropped by decision.",
  "inflation": "Reclaim has the Ch 19 1% price path; the party model has no inflation channel, so no party inflation number exists."
 },
 "scoreboard_44": [
  {
   "label": "Health spending, share of GDP",
   "y10": {
    "cbo": "21.1%",
    "projected": false,
    "reclaim": {
     "v": [
      "20.1%",
      "19.7%",
      "19.2%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "21.1%",
       "21.1%",
       "21.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "21.1%",
       "21.0%",
       "21.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "lib": {
      "v": [
       "21.1%",
       "20.9%",
       "20.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "20.8%",
       "19.6%",
       "18.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "CMS path",
    "projected": false,
    "reclaim": {
     "v": [
      "4.6% below",
      "7.0% below",
      "9.4% below"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "0.2% above",
       "0.1% below",
       "0.3% below"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "0.1% below",
       "0.1% below",
       "0.2% below"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "lib": {
      "v": [
       "on CMS path",
       "1.0% below",
       "4.0% below"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "1.2% below",
       "7.1% below",
       "13.0% below"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   }
  },
  {
   "label": "Family health premium",
   "y10": {
    "cbo": "$44.2K",
    "projected": false,
    "reclaim": {
     "v": [
      "$42.0K",
      "$40.8K",
      "$39.6K"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "$44.2K",
       "$44.1K",
       "$44.1K"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "$44.2K",
       "$44.1K",
       "$43.8K"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "$44.2K",
       "$43.8K",
       "$42.4K"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "$43.7K",
       "$41.1K",
       "$38.5K"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "$69.2K",
    "projected": false,
    "reclaim": {
     "v": [
      "$65.6K",
      "$63.7K",
      "$61.7K"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "$69.2K",
       "$69.1K",
       "$69.0K"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "$69.2K",
       "$69.0K",
       "$68.5K"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "$69.2K",
       "$68.5K",
       "$66.4K"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "$68.4K",
       "$64.3K",
       "$60.2K"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   }
  },
  {
   "label": "Home price-to-income",
   "y10": {
    "cbo": "4.73",
    "projected": false,
    "reclaim": {
     "v": [
      "4.62",
      "4.70",
      "4.86"
     ],
     "verdict_vs_cbo": [
      "Lean win",
      "Lean win",
      "Lean loss"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "4.73",
       "4.70",
       "4.72"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Tie",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Tie"
      ]
     },
     "gop": {
      "v": [
       "4.72",
       "4.61",
       "4.44"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "4.71",
       "4.80",
       "5.17"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Via other planks (model chain)",
      "verdict_vs_cbo": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ]
     },
     "soc": {
      "v": [
       "4.60",
       "4.14",
       "3.71"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "4.73 (held)",
    "projected": true,
    "reclaim": {
     "v": [
      "4.62",
      "4.70",
      "4.87"
     ],
     "verdict_vs_cbo": [
      "Lean win",
      "Lean win",
      "Lean loss"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "4.74",
       "4.70",
       "4.72"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Tie",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Tie"
      ]
     },
     "gop": {
      "v": [
       "4.72",
       "4.62",
       "4.44"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "4.71",
       "4.80",
       "5.17"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Via other planks (model chain)",
      "verdict_vs_cbo": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ]
     },
     "soc": {
      "v": [
       "4.60",
       "4.14",
       "3.71"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   }
  },
  {
   "label": "Mortgage payment share of income",
   "y10": {
    "cbo": "33.0%",
    "projected": false,
    "reclaim": {
     "v": [
      "30.3%",
      "28.7%",
      "29.7%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "33.2%",
       "32.6%",
       "31.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "33.4%",
       "33.9%",
       "34.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "33.3%",
       "32.1%",
       "31.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Via other planks (model chain)",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "37.4%",
       "34.3%",
       "30.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean loss",
       "Lean win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "33.0% (held)",
    "projected": true,
    "reclaim": {
     "v": [
      "30.4%",
      "28.7%",
      "29.7%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "33.2%",
       "32.6%",
       "31.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "33.5%",
       "33.9%",
       "34.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "33.3%",
       "32.2%",
       "31.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Via other planks (model chain)",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "37.4%",
       "34.3%",
       "30.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean loss",
       "Lean win"
      ]
     }
    }
   }
  },
  {
   "label": "Homeownership rate",
   "y10": {
    "cbo": "64.0%",
    "projected": false,
    "reclaim": {
     "v": [
      "65.5%",
      "67.1%",
      "69.2%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "64.2%",
       "64.5%",
       "65.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "63.8%",
       "63.8%",
       "63.7%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "63.9%",
       "64.3%",
       "65.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Via other planks (model chain)",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "62.8%",
       "62.2%",
       "62.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   },
   "y20": {
    "cbo": "62.5%",
    "projected": true,
    "reclaim": {
     "v": [
      "64.0%",
      "65.6%",
      "67.7%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "62.7%",
       "63.0%",
       "63.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "62.3%",
       "62.3%",
       "62.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "62.4%",
       "62.8%",
       "64.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Via other planks (model chain)",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "61.3%",
       "60.7%",
       "60.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   }
  },
  {
   "label": "Real wages, growth from today",
   "y10": {
    "cbo": "+7.2%",
    "projected": false,
    "reclaim": {
     "v": [
      "+13.7%",
      "+19.0%",
      "+26.8%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "+7.1%",
       "+8.9%",
       "+10.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "+5.5%",
       "+6.7%",
       "+7.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean loss",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "+7.8%",
       "+9.8%",
       "+13.9%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "+1.5%",
       "+8.0%",
       "+13.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "+14.6%",
    "projected": false,
    "reclaim": {
     "v": [
      "+24.5%",
      "+29.2%",
      "+40.9%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "+14.6%",
       "+16.5%",
       "+18.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "+12.8%",
       "+12.3%",
       "+12.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "+14.9%",
       "+19.8%",
       "+24.4%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "+12.3%",
       "+15.7%",
       "+20.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     }
    }
   }
  },
  {
   "label": "Federal debt, share of GDP",
   "y10": {
    "cbo": "120.2%",
    "projected": false,
    "reclaim": {
     "v": [
      "117.7%",
      "108.6%",
      "98.2%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "123.1%",
       "118.8%",
       "114.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "127.6%",
       "132.5%",
       "137.4%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "125.8%",
       "111.0%",
       "84.7%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "170.1%",
       "200.7%",
       "200.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   },
   "y20": {
    "cbo": "144.5%",
    "projected": false,
    "reclaim": {
     "v": [
      "143.9%",
      "116.9%",
      "86.6%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "151.2%",
       "139.7%",
       "126.7%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "163.1%",
       "175.6%",
       "187.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "154.0%",
       "111.2%",
       "58.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "291.9%",
       "387.6%",
       "389.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   }
  },
  {
   "label": "Federal deficit, share of GDP",
   "y10": {
    "cbo": "6.7%",
    "projected": false,
    "reclaim": {
     "v": [
      "4.8%",
      "3.2%",
      "1.3%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "7.0%",
       "6.3%",
       "5.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "7.8%",
       "8.6%",
       "9.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "7.2%",
       "4.4%",
       "0.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "15.8%",
       "21.2%",
       "21.4%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   },
   "y20": {
    "cbo": "7.7%",
    "projected": false,
    "reclaim": {
     "v": [
      "7.1%",
      "4.3%",
      "1.2%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "8.4%",
       "7.2%",
       "5.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "9.6%",
       "10.9%",
       "12.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "8.4%",
       "3.8%",
       "0.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "24.9%",
       "37.4%",
       "37.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   }
  },
  {
   "label": "Net interest, share of GDP",
   "y10": {
    "cbo": "4.6%",
    "projected": false,
    "reclaim": {
     "v": [
      "3.7%",
      "3.3%",
      "3.0%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "4.7%",
       "4.5%",
       "4.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "4.9%",
       "5.1%",
       "5.4%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "4.9%",
       "4.2%",
       "3.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "6.8%",
       "8.3%",
       "8.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   },
   "y20": {
    "cbo": "5.7%",
    "projected": false,
    "reclaim": {
     "v": [
      "4.3%",
      "3.2%",
      "2.1%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "6.0%",
       "5.4%",
       "4.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "6.7%",
       "7.5%",
       "8.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "6.2%",
       "4.0%",
       "1.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "15.9%",
       "24.7%",
       "24.9%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   }
  },
  {
   "label": "Real GDP level vs CBO",
   "y10": {
    "cbo": "CBO level",
    "projected": false,
    "reclaim": {
     "v": [
      "+0.7%",
      "+2.2%",
      "+4.0%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "-0.6%",
       "+0.4%",
       "+2.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "-1.6%",
       "-1.4%",
       "-0.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "+2.8%",
       "+5.4%",
       "+8.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "-5.7%",
       "-4.1%",
       "-1.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   },
   "y20": {
    "cbo": "CBO level",
    "projected": false,
    "reclaim": {
     "v": [
      "+1.1%",
      "+3.8%",
      "+6.7%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "-1.5%",
       "+0.1%",
       "+2.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "-1.9%",
       "-1.9%",
       "-1.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "+3.6%",
       "+7.5%",
       "+11.4%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "-5.6%",
       "-2.8%",
       "+0.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean loss",
       "Lean win"
      ]
     }
    }
   }
  },
  {
   "label": "Good-job rate ($40K line)",
   "y10": {
    "cbo": "73.1%",
    "projected": false,
    "reclaim": {
     "v": [
      "76.2%",
      "77.9%",
      "80.1%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "71.7%",
       "73.3%",
       "73.4%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "71.6%",
       "71.7%",
       "73.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean loss",
       "Tie"
      ]
     },
     "lib": {
      "v": [
       "71.7%",
       "73.4%",
       "75.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "76.9%",
       "83.3%",
       "89.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "76.7%",
    "projected": false,
    "reclaim": {
     "v": [
      "79.5%",
      "82.1%",
      "84.3%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "76.3%",
       "77.0%",
       "77.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "75.2%",
       "75.1%",
       "75.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "76.2%",
       "77.6%",
       "79.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "81.9%",
       "86.9%",
       "91.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   }
  },
  {
   "label": "Prime-age employment rate (25–54)",
   "y10": {
    "cbo": "82.2%",
    "projected": false,
    "reclaim": {
     "v": [
      "82.1%",
      "82.8%",
      "83.4%"
     ],
     "verdict_vs_cbo": [
      "Tie",
      "Lean win",
      "Lean win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "82.5%",
       "82.7%",
       "82.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean loss",
       "Tie",
       "Lean win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "82.2%",
       "82.2%",
       "82.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Lean win",
       "Lean win"
      ],
      "basis": "Via other planks (model chain)",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "lib": {
      "v": [
       "82.2%",
       "82.3%",
       "82.4%"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Lean win",
       "Lean win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "79.5%",
       "80.8%",
       "83.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Tie"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean loss",
       "Lean win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "83.0%",
    "projected": false,
    "reclaim": {
     "v": [
      "83.0%",
      "83.6%",
      "84.2%"
     ],
     "verdict_vs_cbo": [
      "Tie",
      "Lean win",
      "Lean win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "83.3%",
       "83.4%",
       "83.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean loss",
       "Tie",
       "Lean win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "83.0%",
       "83.0%",
       "83.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Lean win",
       "Lean win"
      ],
      "basis": "Via other planks (model chain)",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "lib": {
      "v": [
       "83.0%",
       "83.1%",
       "83.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Lean win",
       "Lean win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "soc": {
      "v": [
       "80.3%",
       "81.5%",
       "84.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Tie"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean loss",
       "Lean win"
      ]
     }
    }
   }
  },
  {
   "label": "Jobs (Yr 10), unemployment (Yr 20)",
   "y10": {
    "cbo": "BLS +5.9M",
    "projected": false,
    "reclaim": {
     "v": [
      "-0.1M",
      "+1.1M",
      "+2.4M"
     ],
     "verdict_vs_cbo": [
      "Lean loss",
      "Lean win",
      "Lean win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "+0.2M",
       "+0.8M",
       "+1.7M"
      ],
      "verdict_reclaim_vs_party": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "-1.4M",
       "-1.4M",
       "-1.2M"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "+1.8M",
       "+2.9M",
       "+4.0M"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "-7.9M",
       "-4.9M",
       "-0.8M"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     }
    }
   },
   "y20": {
    "cbo": "4.0%",
    "projected": false,
    "reclaim": {
     "v": [
      "3.8%",
      "3.6%",
      "3.4%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "4.0%",
       "4.0%",
       "4.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "gop": {
      "v": [
       "4.0%",
       "4.0%",
       "4.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "lib": {
      "v": [
       "4.0%",
       "3.9%",
       "3.9%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "4.8%",
       "4.0%",
       "3.4%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Tie"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Tie",
       "Lean win"
      ]
     }
    }
   }
  },
  {
   "label": "Trust in federal government",
   "y10": {
    "cbo": "18%",
    "projected": false,
    "reclaim": {
     "v": [
      "22%",
      "30%",
      "43%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "18%",
       "19%",
       "21%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "18%",
       "18%",
       "19%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "18%",
       "19%",
       "25%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "18%",
       "19%",
       "26%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "18%",
    "projected": false,
    "reclaim": {
     "v": [
      "23%",
      "29%",
      "39%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "18%",
       "19%",
       "20%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "18%",
       "18%",
       "18%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "18%",
       "19%",
       "23%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "soc": {
      "v": [
       "18%",
       "19%",
       "23%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     }
    }
   }
  },
  {
   "label": "Federal tax rate, middle fifth",
   "y10": {
    "cbo": "14.5%",
    "projected": false,
    "reclaim": {
     "v": [
      "15.5%",
      "15.2%",
      "15.0%"
     ],
     "verdict_vs_cbo": [
      "Clear loss",
      "Clear loss",
      "Clear loss"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "13.5%",
       "13.2%",
       "13.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "14.1%",
       "13.8%",
       "13.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "lib": {
      "v": [
       "13.1%",
       "11.9%",
       "9.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "15.0%",
       "13.8%",
       "11.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "14.5%",
    "projected": false,
    "reclaim": {
     "v": [
      "12.1%",
      "11.8%",
      "11.6%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "13.5%",
       "13.2%",
       "13.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "14.1%",
       "13.8%",
       "13.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "lib": {
      "v": [
       "13.1%",
       "10.9%",
       "5.7%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "15.0%",
       "13.8%",
       "11.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     }
    }
   }
  },
  {
   "label": "Typical family, net yearly change",
   "y10": {
    "cbo": "$0",
    "projected": false,
    "reclaim": {
     "v": [
      "+$1,836",
      "+$4,220",
      "+$7,394"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "+$715",
       "+$2,029",
       "+$2,949"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "−$218",
       "+$495",
       "+$1,018"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "+$1,112",
       "+$2,639",
       "+$6,160"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "−$2,257",
       "+$2,835",
       "+$9,499"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "$0",
    "projected": false,
    "reclaim": {
     "v": [
      "+$6,054",
      "+$8,208",
      "+$12,571"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "+$744",
       "+$2,078",
       "+$3,295"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "−$197",
       "−$39",
       "+$292"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean loss",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "+$998",
       "+$4,032",
       "+$9,386"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "−$1,043",
       "+$3,111",
       "+$9,827"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     }
    }
   }
  },
  {
   "label": "Poverty rate (SPM, Census 2025 = 13.1%)",
   "y10": {
    "cbo": "13.1% (held)",
    "projected": false,
    "reclaim": {
     "v": [
      "12.5%",
      "11.4%",
      "10.4%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "11.8%",
       "11.2%",
       "10.6%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean loss",
       "Lean loss",
       "Lean win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "13.3%",
       "13.2%",
       "13.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "13.1%",
       "14.7%",
       "18.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean loss",
       "Lean loss"
      ]
     },
     "soc": {
      "v": [
       "12.7%",
       "7.8%",
       "2.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "13.1% (held)",
    "projected": false,
    "reclaim": {
     "v": [
      "12.4%",
      "11.2%",
      "10.1%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "11.8%",
       "11.2%",
       "10.5%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean loss",
       "Tie",
       "Lean win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "13.3%",
       "13.2%",
       "13.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "13.1%",
       "16.5%",
       "23.4%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean loss",
       "Lean loss"
      ]
     },
     "soc": {
      "v": [
       "12.7%",
       "7.8%",
       "2.8%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   }
  },
  {
   "label": "Official poverty rate (cash only)",
   "y10": {
    "cbo": "10.2% (held)",
    "projected": false,
    "reclaim": {
     "v": [
      "9.5%",
      "9.1%",
      "8.4%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "10.2%",
       "10.1%",
       "10.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "10.3%",
       "10.3%",
       "10.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "10.1%",
       "10.7%",
       "11.2%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ]
     },
     "soc": {
      "v": [
       "10.0%",
       "6.1%",
       "2.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "10.2% (held)",
    "projected": false,
    "reclaim": {
     "v": [
      "9.4%",
      "8.9%",
      "7.9%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "10.2%",
       "10.1%",
       "10.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Tie",
       "Lean win",
       "Lean win"
      ]
     },
     "gop": {
      "v": [
       "10.3%",
       "10.3%",
       "10.3%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ]
     },
     "lib": {
      "v": [
       "10.1%",
       "11.5%",
       "12.7%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ]
     },
     "soc": {
      "v": [
       "10.0%",
       "6.1%",
       "2.1%"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean loss",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     }
    }
   }
  },
  {
   "label": "Cost-of-living burden (CBO = 100)",
   "y10": {
    "cbo": "100",
    "projected": false,
    "reclaim": {
     "v": [
      "99.1",
      "96.9",
      "94.4"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "98.2",
       "96.2",
       "94.4"
      ],
      "verdict_reclaim_vs_party": [
       "Lean loss",
       "Lean loss",
       "Tie"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "100.4",
       "99.6",
       "98.0"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "97.7",
       "96.0",
       "92.3"
      ],
      "verdict_reclaim_vs_party": [
       "Clear loss",
       "Clear loss",
       "Clear loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "103.7",
       "97.8",
       "90.3"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Lean loss"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     }
    }
   },
   "y20": {
    "cbo": "100",
    "projected": false,
    "reclaim": {
     "v": [
      "94.3",
      "92.6",
      "88.9"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "98.1",
       "96.1",
       "94.0"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "gop": {
      "v": [
       "100.4",
       "100.3",
       "98.9"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean loss",
       "Lean win"
      ]
     },
     "lib": {
      "v": [
       "97.9",
       "94.4",
       "89.0"
      ],
      "verdict_reclaim_vs_party": [
       "Lean win",
       "Lean win",
       "Tie"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Clear win",
       "Clear win",
       "Clear win"
      ]
     },
     "soc": {
      "v": [
       "102.1",
       "97.7",
       "90.4"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "Platform plank",
      "verdict_vs_cbo": [
       "Lean loss",
       "Lean win",
       "Lean win"
      ]
     }
    }
   }
  },
  {
   "label": "Small-business growth",
   "y10": {
    "cbo": "—",
    "projected": true,
    "reclaim": {
     "v": [
      "Directional: mixed",
      "Directional: mixed",
      "Directional: mixed"
     ],
     "verdict_vs_cbo": [
      "Tie",
      "Tie",
      "Tie"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "—",
       "—",
       "—"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Tie",
       "Tie"
      ],
      "basis": "No number for anyone",
      "verdict_vs_cbo": null
     },
     "gop": {
      "v": [
       "—",
       "—",
       "—"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Tie",
       "Tie"
      ],
      "basis": "No number for anyone",
      "verdict_vs_cbo": null
     },
     "lib": {
      "v": [
       "—",
       "—",
       "—"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Tie",
       "Tie"
      ],
      "basis": "No number for anyone",
      "verdict_vs_cbo": null
     },
     "soc": {
      "v": [
       "—",
       "—",
       "—"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Tie",
       "Tie"
      ],
      "basis": "No number for anyone",
      "verdict_vs_cbo": null
     }
    }
   },
   "y20": {
    "cbo": "—",
    "projected": true,
    "reclaim": {
     "v": [
      "Directional: mixed",
      "Directional: mixed",
      "Directional: mixed"
     ],
     "verdict_vs_cbo": [
      "Tie",
      "Tie",
      "Tie"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "—",
       "—",
       "—"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Tie",
       "Tie"
      ],
      "basis": "No number for anyone",
      "verdict_vs_cbo": null
     },
     "gop": {
      "v": [
       "—",
       "—",
       "—"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Tie",
       "Tie"
      ],
      "basis": "No number for anyone",
      "verdict_vs_cbo": null
     },
     "lib": {
      "v": [
       "—",
       "—",
       "—"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Tie",
       "Tie"
      ],
      "basis": "No number for anyone",
      "verdict_vs_cbo": null
     },
     "soc": {
      "v": [
       "—",
       "—",
       "—"
      ],
      "verdict_reclaim_vs_party": [
       "Tie",
       "Tie",
       "Tie"
      ],
      "basis": "No number for anyone",
      "verdict_vs_cbo": null
     }
    }
   }
  },
  {
   "label": "Workers saving in a retirement plan",
   "y10": {
    "cbo": "56% (held)",
    "projected": true,
    "reclaim": {
     "v": [
      "73.7%",
      "73.7%",
      "73.7%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "56.0%",
       "56.0%",
       "56.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No position: held at CBO",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "gop": {
      "v": [
       "56.0%",
       "56.0%",
       "56.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No position: held at CBO",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "lib": {
      "v": [
       "56.0%",
       "56.0%",
       "56.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No position: held at CBO",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "soc": {
      "v": [
       "56.0%",
       "56.0%",
       "56.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No position: held at CBO",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     }
    }
   },
   "y20": {
    "cbo": "56% (held)",
    "projected": true,
    "reclaim": {
     "v": [
      "97.1%",
      "97.1%",
      "97.1%"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "56.0%",
       "56.0%",
       "56.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No position: held at CBO",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "gop": {
      "v": [
       "56.0%",
       "56.0%",
       "56.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No position: held at CBO",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "lib": {
      "v": [
       "56.0%",
       "56.0%",
       "56.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No position: held at CBO",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     },
     "soc": {
      "v": [
       "56.0%",
       "56.0%",
       "56.0%"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No position: held at CBO",
      "verdict_vs_cbo": [
       "Tie",
       "Tie",
       "Tie"
      ]
     }
    }
   }
  },
  {
   "label": "Middle-fifth net worth: SRA added",
   "y10": {
    "cbo": "$180K (SCF, held)",
    "projected": false,
    "reclaim": {
     "v": [
      "+$9.5K gross · +$0.1K net",
      "+$10.2K gross · +$0.4K net",
      "+$11.1K gross · +$0.7K net"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "$180K (held)",
       "$180K (held)",
       "$180K (held)"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No sized position: held at CBO",
      "verdict_vs_cbo": null
     },
     "gop": {
      "v": [
       "$180K (held)",
       "$180K (held)",
       "$180K (held)"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No sized position: held at CBO",
      "verdict_vs_cbo": null
     },
     "lib": {
      "v": [
       "$180K (held)",
       "$180K (held)",
       "$180K (held)"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No sized position: held at CBO",
      "verdict_vs_cbo": null
     },
     "soc": {
      "v": [
       "$180K (held)",
       "$180K (held)",
       "$180K (held)"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No sized position: held at CBO",
      "verdict_vs_cbo": null
     }
    }
   },
   "y20": {
    "cbo": "$180K (SCF, held)",
    "projected": false,
    "reclaim": {
     "v": [
      "+$66.0K gross · +$1.2K net",
      "+$77.9K gross · +$9.0K net",
      "+$94.4K gross · +$19.2K net"
     ],
     "verdict_vs_cbo": [
      "Clear win",
      "Clear win",
      "Clear win"
     ]
    },
    "parties": {
     "dem": {
      "v": [
       "$180K (held)",
       "$180K (held)",
       "$180K (held)"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No sized position: held at CBO",
      "verdict_vs_cbo": null
     },
     "gop": {
      "v": [
       "$180K (held)",
       "$180K (held)",
       "$180K (held)"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No sized position: held at CBO",
      "verdict_vs_cbo": null
     },
     "lib": {
      "v": [
       "$180K (held)",
       "$180K (held)",
       "$180K (held)"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No sized position: held at CBO",
      "verdict_vs_cbo": null
     },
     "soc": {
      "v": [
       "$180K (held)",
       "$180K (held)",
       "$180K (held)"
      ],
      "verdict_reclaim_vs_party": [
       "Clear win",
       "Clear win",
       "Clear win"
      ],
      "basis": "No sized position: held at CBO",
      "verdict_vs_cbo": null
     }
    }
   }
  }
 ],
 "tallies_reclaim_vs": {
  "cautious": {
   "CBO Baseline": {
    "win": 38,
    "tie": 4,
    "loss": 2,
    "cells": 44
   },
   "Democratic": {
    "win": 35,
    "tie": 2,
    "loss": 7,
    "cells": 44
   },
   "Republican": {
    "win": 39,
    "tie": 4,
    "loss": 1,
    "cells": 44
   },
   "Libertarian": {
    "win": 35,
    "tie": 4,
    "loss": 5,
    "cells": 44
   },
   "Socialist/DSA": {
    "win": 37,
    "tie": 2,
    "loss": 5,
    "cells": 44
   }
  },
  "middle": {
   "CBO Baseline": {
    "win": 41,
    "tie": 2,
    "loss": 1,
    "cells": 44
   },
   "Democratic": {
    "win": 34,
    "tie": 7,
    "loss": 3,
    "cells": 44
   },
   "Republican": {
    "win": 39,
    "tie": 2,
    "loss": 3,
    "cells": 44
   },
   "Libertarian": {
    "win": 34,
    "tie": 2,
    "loss": 8,
    "cells": 44
   },
   "Socialist/DSA": {
    "win": 31,
    "tie": 2,
    "loss": 11,
    "cells": 44
   }
  },
  "design": {
   "CBO Baseline": {
    "win": 39,
    "tie": 2,
    "loss": 3,
    "cells": 44
   },
   "Democratic": {
    "win": 38,
    "tie": 3,
    "loss": 3,
    "cells": 44
   },
   "Republican": {
    "win": 39,
    "tie": 2,
    "loss": 3,
    "cells": 44
   },
   "Libertarian": {
    "win": 30,
    "tie": 3,
    "loss": 11,
    "cells": 44
   },
   "Socialist/DSA": {
    "win": 23,
    "tie": 5,
    "loss": 16,
    "cells": 44
   }
  }
 },
 "reclaim_losses_vs_cbo": {
  "cautious": [
   "Jobs (Yr 10), unemployment (Yr 20) Yr 10",
   "Federal tax rate, middle fifth Yr 10"
  ],
  "middle": [
   "Federal tax rate, middle fifth Yr 10"
  ],
  "design": [
   "Home price-to-income Yr 10",
   "Home price-to-income Yr 20 (projected)",
   "Federal tax rate, middle fifth Yr 10"
  ]
 },
 "party_beats_reclaim": {
  "Democratic": {
   "cautious": [
    "Prime-age employment rate (25–54) Yr 10",
    "Prime-age employment rate (25–54) Yr 20",
    "Jobs (Yr 10), unemployment (Yr 20) Yr 10",
    "Federal tax rate, middle fifth Yr 10",
    "Poverty rate (SPM, Census 2025 = 13.1%) Yr 10",
    "Poverty rate (SPM, Census 2025 = 13.1%) Yr 20",
    "Cost-of-living burden (CBO = 100) Yr 10"
   ],
   "middle": [
    "Federal tax rate, middle fifth Yr 10",
    "Poverty rate (SPM, Census 2025 = 13.1%) Yr 10",
    "Cost-of-living burden (CBO = 100) Yr 10"
   ],
   "design": [
    "Home price-to-income Yr 10",
    "Home price-to-income Yr 20",
    "Federal tax rate, middle fifth Yr 10"
   ]
  },
  "Republican": {
   "cautious": [
    "Federal tax rate, middle fifth Yr 10"
   ],
   "middle": [
    "Home price-to-income Yr 10",
    "Home price-to-income Yr 20",
    "Federal tax rate, middle fifth Yr 10"
   ],
   "design": [
    "Home price-to-income Yr 10",
    "Home price-to-income Yr 20",
    "Federal tax rate, middle fifth Yr 10"
   ]
  },
  "Libertarian": {
   "cautious": [
    "Real GDP level vs CBO Yr 10",
    "Real GDP level vs CBO Yr 20",
    "Jobs (Yr 10), unemployment (Yr 20) Yr 10",
    "Federal tax rate, middle fifth Yr 10",
    "Cost-of-living burden (CBO = 100) Yr 10"
   ],
   "middle": [
    "Federal debt, share of GDP Yr 20",
    "Federal deficit, share of GDP Yr 20",
    "Real GDP level vs CBO Yr 10",
    "Real GDP level vs CBO Yr 20",
    "Jobs (Yr 10), unemployment (Yr 20) Yr 10",
    "Federal tax rate, middle fifth Yr 10",
    "Federal tax rate, middle fifth Yr 20",
    "Cost-of-living burden (CBO = 100) Yr 10"
   ],
   "design": [
    "Federal debt, share of GDP Yr 10",
    "Federal debt, share of GDP Yr 20",
    "Federal deficit, share of GDP Yr 10",
    "Federal deficit, share of GDP Yr 20",
    "Net interest, share of GDP Yr 20",
    "Real GDP level vs CBO Yr 10",
    "Real GDP level vs CBO Yr 20",
    "Jobs (Yr 10), unemployment (Yr 20) Yr 10",
    "Federal tax rate, middle fifth Yr 10",
    "Federal tax rate, middle fifth Yr 20",
    "Cost-of-living burden (CBO = 100) Yr 10"
   ]
  },
  "Socialist": {
   "cautious": [
    "Home price-to-income Yr 10",
    "Home price-to-income Yr 20",
    "Good-job rate ($40K line) Yr 10",
    "Good-job rate ($40K line) Yr 20",
    "Federal tax rate, middle fifth Yr 10"
   ],
   "middle": [
    "Health spending, share of GDP Yr 10",
    "Health spending, share of GDP Yr 20",
    "Home price-to-income Yr 10",
    "Home price-to-income Yr 20",
    "Good-job rate ($40K line) Yr 10",
    "Good-job rate ($40K line) Yr 20",
    "Federal tax rate, middle fifth Yr 10",
    "Poverty rate (SPM, Census 2025 = 13.1%) Yr 10",
    "Poverty rate (SPM, Census 2025 = 13.1%) Yr 20",
    "Official poverty rate (cash only) Yr 10",
    "Official poverty rate (cash only) Yr 20"
   ],
   "design": [
    "Health spending, share of GDP Yr 10",
    "Health spending, share of GDP Yr 20",
    "Family health premium Yr 10",
    "Family health premium Yr 20",
    "Home price-to-income Yr 10",
    "Home price-to-income Yr 20",
    "Good-job rate ($40K line) Yr 10",
    "Good-job rate ($40K line) Yr 20",
    "Federal tax rate, middle fifth Yr 10",
    "Federal tax rate, middle fifth Yr 20",
    "Typical family, net yearly change Yr 10",
    "Poverty rate (SPM, Census 2025 = 13.1%) Yr 10",
    "Poverty rate (SPM, Census 2025 = 13.1%) Yr 20",
    "Official poverty rate (cash only) Yr 10",
    "Official poverty rate (cash only) Yr 20",
    "Cost-of-living burden (CBO = 100) Yr 10"
   ]
  }
 },
 "cbo": {
  "health_share_gdp_yr10": 21.07,
  "health_pct_below_yr20": 0.0,
  "premium_yr10": 44.2,
  "premium_yr20": 69.2,
  "pti_yr10": 4.73,
  "pi_share_yr10": 32.98,
  "own_yr10": 64.0,
  "pti_yr20": 4.73,
  "pi_share_yr20": 33.0,
  "own_yr20": 62.5,
  "wages_yr10": 7.2,
  "wages_yr20": 14.6,
  "debt_yr10": 120.209,
  "debt_yr20": 144.497,
  "deficit_yr10": 6.67,
  "deficit_yr20": 7.7,
  "interest_yr10": 4.591,
  "interest_yr20": 5.676,
  "gdp_yr10": 0.0,
  "gdp_yr20": 0.0,
  "jobs_yr10_m": 0.0,
  "unemp_yr10": 4.17,
  "unemp_yr20": 4.0,
  "trust_yr10": 18,
  "trust_yr20": 18,
  "tax_yr10": 14.5,
  "tax_yr20": 14.5,
  "net_yr10": 0.0,
  "net_yr20": 0.0,
  "goodjob_yr10": 73.1,
  "goodjob_yr20": 76.7,
  "epop_yr10": 82.2,
  "epop_yr20": 83.0,
  "spm_yr10": 13.1,
  "spm_yr20": 13.1,
  "opm_yr10": 10.2,
  "opm_yr20": 10.2,
  "col_yr10": 100.0,
  "col_yr20": 100.0,
  "retire_yr10": 56.0,
  "retire_yr20": 56.0,
  "networth_yr10": 180009.0,
  "networth_yr20": 180009.0
 }
};
export default PARTY_SERIES_FINAL;
