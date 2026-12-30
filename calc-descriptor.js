'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "at-strom-snap",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "E",
    "A"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "AT",
    "jurisdiction": "AT-National",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-01",
    "authority": "E-Control Austria · BMF · RIS (SNE-V 2018-Novelle 2026 · EAG)",
    "officialUrl": "https://www.e-control.at/konsumenten/strom/strompreis/was-steckt-hinter-den-netzentgelten",
    "checkedAt": "2026-12-30",
    "timeZone": "Europe/Vienna",
    "sources": [
      "E-Control Systemnutzungsentgelte-Verordnung 2018 (SNE-V 2018-Novelle 2026, BGBl. II Nr. 305/2025, § 2 Abs. 1 Z 9 & § 5): Sommer-Nieder-Arbeitspreis (SNAP) ab 01.04.2026 bis 30.09.2026 täglich 10:00–16:00 Uhr mit veröffentlichten 2-Dezimal-Sätzen (−20 % auf 0,01 ct/kWh gerundet: Wien 5,58, NÖ 7,03, OÖ 5,03, Stmk 7,06 ct/kWh) ausschließlich auf den Netznutzungsentgelt-Arbeitspreis (NE7, Smart Meter Viertelstundenwerte / IME Opt-in)",
      "Regionale 2026er NE7-Netztarife (ohne Leistungsmessung, netto vor 20 % USt): Wien (Wiener Netze) 6,98 ct/kWh Arbeit + 0,700 ct Verlust + 26,16 €/J Messung; Niederösterreich (Netz NÖ) 8,79 ct/kWh Arbeit + 0,384 ct Verlust + 26,16 €/J Messung; Oberösterreich (Netz OÖ) 6,29 ct/kWh Arbeit + 0,528 ct Verlust + 26,16 €/J Messung (SNE-V § 10 Höchstpreis-Referenz); Steiermark (Energienetze Steiermark, Preisblatt EN_03-2026) 8,82 ct/kWh Arbeit + 0,336 ct Verlust + 28,80 €/J Messung (2,40 €/Mo); Grundpreis jeweils 54,00 €/Jahr",
      "Erneuerbaren-Förderbeitragsverordnung 2026 (BGBl. II Nr. 301/2025, NE7 nicht gemessene Leistung): 0,583 ct/kWh (Netznutzung) + 0,037 ct/kWh (Netzverlust) = 0,620 ct/kWh netto zzgl. Grundkomponente 3,796 €/Jahr netto; Erneuerbaren-Förderpauschale 2025–2027 (NE7): 19,02 €/Jahr netto (zusammen 22,816 €/Jahr fix netto)",
      "Elektrizitätsabgabegesetz (ElAbgG, 2026 befristet gesenkt für Privathaushalte laut BMF/E-Control/USP): 0,100 ct/kWh netto (0,001 €/kWh; Regelsatz 1,5 ct/kWh, Unternehmen 0,82 ct/kWh) · Umsatzsteuer (USt): 20 % auf Energie, Netzkosten und gesetzliche Abgaben"
    ],
    "exclusions": [
      "Der 20 %-SNAP-Abschlag gilt ausschließlich für den Netznutzungsentgelt-Arbeitspreis (NE7) vom 1. April bis 30. September zwischen 10:00 und 16:00 Uhr bei aktivierten Smart-Meter-Viertelstundenwerten; aus einer Erneuerbaren Energiegemeinschaft (EEG) zugewiesene Strommengen sind gemäß BGBl. II Nr. 305/2025 § 5 Abs. 1b vom SNAP ausgenommen. Netzverlustentgelt, Grundpreis (54,00 €/Jahr), Messentgelt (26,16 €/Jahr bzw. 28,80 €/Jahr Steiermark), Energiepreis, Elektrizitätsabgabe und EAG-Förderkosten werden nicht rabattiert. Kommunale Gebrauchsabgaben (z. B. Wiener Gebrauchsabgabe), der EAG-Haushalts-Kostendeckel (§ 72a EAG), soziale EAG-Befreiungen sowie die ab 2027/2028 geplante Leistungspreis-Umstellung (SNE-G-V) sind nicht separat abgebildet"
    ],
    "assumptions": [
      "Alle Beträge werden deterministisch in Euro-Cent bzw. Millicent (BigInt, HALF_UP) berechnet; gesetzliche Abgaben 2026 sind exakt auf 0,001 ct/kWh bzw. 0,001 €/Jahr hinterlegt, USt beträgt exakt 20 % auf die gesamte Netto-Rechnungssumme"
    ]
  },
  "ruleSets": [
    {
      "id": "at-strom-snap-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "at2026"
    }
  ],
  "format": {
    "currency": "EUR",
    "moneyDigits": 2,
    "decimal": ",",
    "group": ".",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "annualKwh",
      "type": "integer",
      "min": "0",
      "max": "50000",
      "default": "3500",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "gridArea",
      "type": "enum",
      "options": [
        "wien",
        "noe",
        "ooe",
        "stmk"
      ],
      "default": "wien",
      "privacy": "public",
      "required": true
    },
    {
      "id": "energyUnitNetCt",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "8000",
      "default": "14,50",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "energyBaseMonthlyEur",
      "type": "money",
      "min": "0",
      "max": "10000",
      "default": "4,00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "gridUsageNetCt",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "4000",
      "default": "6,98",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "snapSharePct",
      "type": "integer",
      "min": "0",
      "max": "80",
      "default": "15",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "wien-apt-2000",
      "kind": "synthetic",
      "values": {
        "annualKwh": "2000",
        "gridArea": "wien",
        "energyUnitNetCt": "14,50",
        "energyBaseMonthlyEur": "4,00",
        "gridUsageNetCt": "6,98",
        "snapSharePct": "15"
      }
    },
    {
      "id": "wien-family-3500",
      "kind": "synthetic",
      "values": {
        "annualKwh": "3500",
        "gridArea": "wien",
        "energyUnitNetCt": "14,50",
        "energyBaseMonthlyEur": "4,00",
        "gridUsageNetCt": "6,98",
        "snapSharePct": "15"
      }
    },
    {
      "id": "noe-smart-5000",
      "kind": "synthetic",
      "values": {
        "annualKwh": "5000",
        "gridArea": "noe",
        "energyUnitNetCt": "14,50",
        "energyBaseMonthlyEur": "4,00",
        "gridUsageNetCt": "8,79",
        "snapSharePct": "25"
      }
    },
    {
      "id": "stmk-ev-hp-8500",
      "kind": "synthetic",
      "values": {
        "annualKwh": "8500",
        "gridArea": "stmk",
        "energyUnitNetCt": "13,90",
        "energyBaseMonthlyEur": "4,00",
        "gridUsageNetCt": "8,82",
        "snapSharePct": "40"
      }
    }
  ],
  "params": {
    "at2026": {
      "maxAnnualKwh": "50000",
      "maxEnergyUnitCct": "8000",
      "maxBaseMonthlyCents": "10000",
      "maxGridUsageCct": "4000",
      "maxSnapSharePct": "80",
      "snapDiscountPct": "20",
      "snapRetainPct": "80",
      "elAbgNetMct": "100",
      "eagContribWorkNetMct": "620",
      "statutoryWorkNetMct": "720",
      "eagFlatAnnualMct": "1902000",
      "eagContribBaseAnnualMct": "379600",
      "statutoryFixedAnnualMct": "2281600",
      "vatRatePct": "20",
      "gridAreaTable": {
        "wien": {
          "defaultGridUsageCct": "698",
          "gridLossNetMct": "700",
          "gridBaseAnnualCents": "5400",
          "meterAnnualCents": "2616"
        },
        "noe": {
          "defaultGridUsageCct": "879",
          "gridLossNetMct": "384",
          "gridBaseAnnualCents": "5400",
          "meterAnnualCents": "2616"
        },
        "ooe": {
          "defaultGridUsageCct": "629",
          "gridLossNetMct": "528",
          "gridBaseAnnualCents": "5400",
          "meterAnnualCents": "2616"
        },
        "stmk": {
          "defaultGridUsageCct": "882",
          "gridLossNetMct": "336",
          "gridBaseAnnualCents": "5400",
          "meterAnnualCents": "2880"
        }
      }
    }
  },
  "nodes": [
    {
      "id": "checkedKwh",
      "op": "round.clamp",
      "args": [
        "$in.annualKwh"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxAnnualKwh",
      "errorField": "annualKwh"
    },
    {
      "id": "checkedEnergyUnitNetCct",
      "op": "round.clamp",
      "args": [
        "$in.energyUnitNetCt"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxEnergyUnitCct",
      "errorField": "energyUnitNetCt"
    },
    {
      "id": "checkedEnergyBaseMonthlyCents",
      "op": "round.clamp",
      "args": [
        "$in.energyBaseMonthlyEur"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxBaseMonthlyCents",
      "errorField": "energyBaseMonthlyEur"
    },
    {
      "id": "checkedGridUsageNetCct",
      "op": "round.clamp",
      "args": [
        "$in.gridUsageNetCt"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxGridUsageCct",
      "errorField": "gridUsageNetCt"
    },
    {
      "id": "checkedSnapSharePct",
      "op": "round.clamp",
      "args": [
        "$in.snapSharePct"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": "$p.maxSnapSharePct",
      "errorField": "snapSharePct"
    },
    {
      "id": "gridLossNetMct",
      "op": "lookup.exact",
      "args": [
        "$p.gridAreaTable",
        "$in.gridArea"
      ],
      "field": "gridLossNetMct"
    },
    {
      "id": "gridBaseAnnualCents",
      "op": "lookup.exact",
      "args": [
        "$p.gridAreaTable",
        "$in.gridArea"
      ],
      "field": "gridBaseAnnualCents"
    },
    {
      "id": "meterAnnualCents",
      "op": "lookup.exact",
      "args": [
        "$p.gridAreaTable",
        "$in.gridArea"
      ],
      "field": "meterAnnualCents"
    },
    {
      "id": "snapKwh",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedKwh",
        "$n.checkedSnapSharePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "regularKwh",
      "op": "math.sub",
      "args": [
        "$n.checkedKwh",
        "$n.snapKwh"
      ]
    },
    {
      "id": "snapUnitNetCct",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedGridUsageNetCct",
        "$p.snapRetainPct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "energyWorkNetCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedKwh",
        "$n.checkedEnergyUnitNetCct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "energyBaseAnnualNetCents",
      "op": "math.mul",
      "args": [
        "$n.checkedEnergyBaseMonthlyCents",
        {
          "int": "12"
        }
      ]
    },
    {
      "id": "energyTotalNetCents",
      "op": "math.add",
      "args": [
        "$n.energyWorkNetCents",
        "$n.energyBaseAnnualNetCents"
      ]
    },
    {
      "id": "gridUsageNoSnapNetCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedKwh",
        "$n.checkedGridUsageNetCct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "snapDiscountPerKwhCct",
      "op": "math.sub",
      "args": [
        "$n.checkedGridUsageNetCct",
        "$n.snapUnitNetCct"
      ]
    },
    {
      "id": "snapSavingsNetCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.snapKwh",
        "$n.snapDiscountPerKwhCct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "gridUsageAfterSnapNetCents",
      "op": "math.sub",
      "args": [
        "$n.gridUsageNoSnapNetCents",
        "$n.snapSavingsNetCents"
      ]
    },
    {
      "id": "gridLossNetCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedKwh",
        "$n.gridLossNetMct",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "gridFixedNetCents",
      "op": "math.add",
      "args": [
        "$n.gridBaseAnnualCents",
        "$n.meterAnnualCents"
      ]
    },
    {
      "id": "gridVarNoSnapNetCents",
      "op": "math.add",
      "args": [
        "$n.gridUsageNoSnapNetCents",
        "$n.gridLossNetCents"
      ]
    },
    {
      "id": "gridTotalNoSnapNetCents",
      "op": "math.add",
      "args": [
        "$n.gridVarNoSnapNetCents",
        "$n.gridFixedNetCents"
      ]
    },
    {
      "id": "gridVarAfterSnapNetCents",
      "op": "math.add",
      "args": [
        "$n.gridUsageAfterSnapNetCents",
        "$n.gridLossNetCents"
      ]
    },
    {
      "id": "gridTotalAfterSnapNetCents",
      "op": "math.add",
      "args": [
        "$n.gridVarAfterSnapNetCents",
        "$n.gridFixedNetCents"
      ]
    },
    {
      "id": "leviesWorkNetMctTotal",
      "op": "math.mul",
      "args": [
        "$n.checkedKwh",
        "$p.statutoryWorkNetMct"
      ]
    },
    {
      "id": "leviesTotalNetMct",
      "op": "math.add",
      "args": [
        "$n.leviesWorkNetMctTotal",
        "$p.statutoryFixedAnnualMct"
      ]
    },
    {
      "id": "leviesTotalNetCents",
      "op": "math.divRound",
      "args": [
        "$n.leviesTotalNetMct",
        {
          "int": "1000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "energyPlusGridNoSnapNetCents",
      "op": "math.add",
      "args": [
        "$n.energyTotalNetCents",
        "$n.gridTotalNoSnapNetCents"
      ]
    },
    {
      "id": "totalNetNoSnapCents",
      "op": "math.add",
      "args": [
        "$n.energyPlusGridNoSnapNetCents",
        "$n.leviesTotalNetCents"
      ]
    },
    {
      "id": "energyPlusGridAfterSnapNetCents",
      "op": "math.add",
      "args": [
        "$n.energyTotalNetCents",
        "$n.gridTotalAfterSnapNetCents"
      ]
    },
    {
      "id": "totalNetAfterSnapCents",
      "op": "math.add",
      "args": [
        "$n.energyPlusGridAfterSnapNetCents",
        "$n.leviesTotalNetCents"
      ]
    },
    {
      "id": "vatNoSnapCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalNetNoSnapCents",
        "$p.vatRatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "vatAfterSnapCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalNetAfterSnapCents",
        "$p.vatRatePct",
        {
          "int": "100"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalGrossNoSnapCents",
      "op": "math.add",
      "args": [
        "$n.totalNetNoSnapCents",
        "$n.vatNoSnapCents"
      ]
    },
    {
      "id": "totalGrossAfterSnapCents",
      "op": "math.add",
      "args": [
        "$n.totalNetAfterSnapCents",
        "$n.vatAfterSnapCents"
      ]
    },
    {
      "id": "monthlyGrossNoSnapCents",
      "op": "math.divRound",
      "args": [
        "$n.totalGrossNoSnapCents",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "monthlyGrossAfterSnapCents",
      "op": "math.divRound",
      "args": [
        "$n.totalGrossAfterSnapCents",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "snapSavingsGrossCents",
      "op": "math.sub",
      "args": [
        "$n.totalGrossNoSnapCents",
        "$n.totalGrossAfterSnapCents"
      ]
    },
    {
      "id": "hasConsumption",
      "op": "logic.gt",
      "args": [
        "$n.checkedKwh",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "safeKwh",
      "op": "logic.if",
      "args": [
        "$n.hasConsumption",
        "$n.checkedKwh",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "rawEffectiveGrossUnitCct",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalGrossAfterSnapCents",
        {
          "int": "100"
        },
        "$n.safeKwh"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "effectiveGrossUnitCct",
      "op": "logic.if",
      "args": [
        "$n.hasConsumption",
        "$n.rawEffectiveGrossUnitCct",
        {
          "int": "0"
        }
      ]
    }
  ],
  "outputs": [
    {
      "id": "snapKwh",
      "ref": "$n.snapKwh",
      "type": "integer"
    },
    {
      "id": "regularKwh",
      "ref": "$n.regularKwh",
      "type": "integer"
    },
    {
      "id": "snapUnitNetCct",
      "ref": "$n.snapUnitNetCct",
      "type": "decimal",
      "scale": 2
    },
    {
      "id": "gridLossNetMct",
      "ref": "$n.gridLossNetMct",
      "type": "integer"
    },
    {
      "id": "energyWorkNetCents",
      "ref": "$n.energyWorkNetCents",
      "type": "money"
    },
    {
      "id": "energyBaseAnnualNetCents",
      "ref": "$n.energyBaseAnnualNetCents",
      "type": "money"
    },
    {
      "id": "energyTotalNetCents",
      "ref": "$n.energyTotalNetCents",
      "type": "money"
    },
    {
      "id": "gridUsageNoSnapNetCents",
      "ref": "$n.gridUsageNoSnapNetCents",
      "type": "money"
    },
    {
      "id": "snapSavingsNetCents",
      "ref": "$n.snapSavingsNetCents",
      "type": "money"
    },
    {
      "id": "gridUsageAfterSnapNetCents",
      "ref": "$n.gridUsageAfterSnapNetCents",
      "type": "money"
    },
    {
      "id": "gridLossNetCents",
      "ref": "$n.gridLossNetCents",
      "type": "money"
    },
    {
      "id": "gridFixedNetCents",
      "ref": "$n.gridFixedNetCents",
      "type": "money"
    },
    {
      "id": "gridTotalNoSnapNetCents",
      "ref": "$n.gridTotalNoSnapNetCents",
      "type": "money"
    },
    {
      "id": "gridTotalAfterSnapNetCents",
      "ref": "$n.gridTotalAfterSnapNetCents",
      "type": "money"
    },
    {
      "id": "leviesTotalNetCents",
      "ref": "$n.leviesTotalNetCents",
      "type": "money"
    },
    {
      "id": "totalNetNoSnapCents",
      "ref": "$n.totalNetNoSnapCents",
      "type": "money"
    },
    {
      "id": "totalNetAfterSnapCents",
      "ref": "$n.totalNetAfterSnapCents",
      "type": "money"
    },
    {
      "id": "vatNoSnapCents",
      "ref": "$n.vatNoSnapCents",
      "type": "money"
    },
    {
      "id": "vatAfterSnapCents",
      "ref": "$n.vatAfterSnapCents",
      "type": "money"
    },
    {
      "id": "totalGrossNoSnapCents",
      "ref": "$n.totalGrossNoSnapCents",
      "type": "money"
    },
    {
      "id": "totalGrossAfterSnapCents",
      "ref": "$n.totalGrossAfterSnapCents",
      "type": "money"
    },
    {
      "id": "monthlyGrossNoSnapCents",
      "ref": "$n.monthlyGrossNoSnapCents",
      "type": "money"
    },
    {
      "id": "monthlyGrossAfterSnapCents",
      "ref": "$n.monthlyGrossAfterSnapCents",
      "type": "money"
    },
    {
      "id": "snapSavingsGrossCents",
      "ref": "$n.snapSavingsGrossCents",
      "type": "money"
    },
    {
      "id": "hasConsumption",
      "ref": "$n.hasConsumption",
      "type": "boolean"
    },
    {
      "id": "effectiveGrossUnitCct",
      "ref": "$n.effectiveGrossUnitCct",
      "type": "decimal",
      "scale": 2
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "totalGrossAfterSnapCents",
          "snapSavingsGrossCents",
          "snapUnitNetCct",
          "effectiveGrossUnitCct"
        ]
      },
      {
        "type": "compare"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "AT-SNAP-01-DEFAULT-WIEN-FAMILY-3500",
      "AT-SNAP-02-WIEN-APT-2000",
      "AT-SNAP-03-NOE-SMART-5000",
      "AT-SNAP-04-STMK-EV-HP-8500",
      "AT-SNAP-05-OOE-FAMILY-3500",
      "AT-SNAP-06-NO-SNAP-ZERO-SHARE",
      "AT-SNAP-07-MAX-SNAP-80PCT",
      "AT-SNAP-08-ZERO-KWH-FIXED-ONLY",
      "AT-SNAP-09-SINGLE-KWH-BOUNDARY",
      "AT-SNAP-10-SNAP-ONLY-GRID-NOT-ENERGY",
      "AT-SNAP-11-CUSTOM-TIROL-GRID-RATE",
      "AT-SNAP-12-MAX-50000-KWH-SCALE",
      "AT-SNAP-13-NOE-ZERO-ENERGY-GRID-REFERENCE",
      "AT-SNAP-14-HALF-UP-ROUNDING-EXACT",
      "AT-SNAP-15-UPPER-PRICE-CAPS",
      "AT-SNAP-16-ALL-ZERO-STATUTORY-FLOOR"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ],
    "print": true,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
