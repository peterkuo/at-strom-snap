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
    "taxYear": 2027,
    "effectiveFrom": "2027-01-01",
    "effectiveTo": "2027-12-31",
    "reviewDue": "2028-01-01",
    "authority": "E-Control Austria · BMF · BMWET · RIS (SNE-T-V 2027 BGBl. II 381/2026 · SNE-G-V BGBl. II 299/2026 · EAG BGBl. I 112/2026 · ElAbgG)",
    "officialUrl": "https://www.e-control.at/de/sommer-nieder-arbeitspreis",
    "checkedAt": "2027-01-01",
    "timeZone": "Europe/Vienna",
    "sources": [
      "E-Control Systemnutzungsentgelte-Tarife-Verordnung 2027 (SNE-T-V 2027, BGBl. II Nr. 381/2026, §§ 2, 5 Abs. 1, 11, 17 Abs. 1) & SNE-G-V (BGBl. II Nr. 299/2026, §§ 6 Abs. 3a, 7 Abs. 3–5): NE7 nicht gemessene Leistung 2027 (Wien, NÖ, OÖ, Stmk: Übergang bis 01.01.2028) mit einheitlichem Pauschalpreis 690 Cent/Monat (82,80 €/Jahr netto; gesondertes Messentgelt entfällt) sowie SNAP 01.04.–30.09., täglich 10:00–16:00 Uhr ([10:00, 16:00), 24 Viertelstunden, Smart Meter Viertelstundenwerte)",
      "Regionale 2027er NE7-Netztarife (bb) nicht gemessene Leist., netto vor 20 % USt, BGBl. II Nr. 381/2026): Wien 6,58 ct/kWh AP (SNAP 5,26) + 0,588 ct Verlust; Niederösterreich 7,52 ct/kWh AP (SNAP 6,02) + 0,269 ct Verlust; Oberösterreich 6,42 ct/kWh AP (SNAP 5,14) + 0,559 ct Verlust; Steiermark 8,29 ct/kWh AP (SNAP 6,63) + 0,346 ct Verlust; Pauschalpreis jeweils 82,80 €/Jahr (690 ct/Mo)",
      "EAG-Novelle Dez. 2026 (BGBl. I Nr. 112/2026, § 73 Abs. 1 EAG): Erneuerbaren-Förderpauschale für das Kalenderjahr 2027 ausgesetzt (0,00 €/Jahr); Erneuerbaren-Förderbeitrag 2027 laut BMWET-Gutachten ebenfalls ausgesetzt (0,000 ct/kWh + 0,00 €/Jahr)",
      "Elektrizitätsabgabegesetz (ElAbgG § 4 Abs. 2): ab 01.01.2027 gilt wieder der Regelsatz von 1,500 ct/kWh netto (0,015 €/kWh; die befristete Haushalts-Senkung auf 0,100 ct/kWh nach BGBl. I Nr. 95/2025 § 7 Abs. 16 endete am 31.12.2026) · Umsatzsteuer (UStG 1994 § 10 Abs. 1): 20 % auf Energie, Netzkosten und gesetzliche Abgaben",
      "Historisches Regelwerk 2026 (at-strom-snap-2026, 2026-01-01 bis 2026-12-31): SNE-V 2018-Novelle 2026 (BGBl. II Nr. 305/2025), EAG-Förderbeitrag 0,620 ct/kWh + 3,796 €/J (BGBl. II Nr. 301/2025), Förderpauschale 19,02 €/J (BGBl. II Nr. 416/2024), ElAbg 0,100 ct/kWh (BGBl. I Nr. 95/2025), SNE-V § 10(1) Drehstrom-Messentgelt-Höchstpreis 2,40 €/Mo = 28,80 €/J (OÖ/Stmk; Wien/NÖ 26,16 €/J)"
    ],
    "exclusions": [
      "Der 20 %-SNAP-Abschlag gilt ausschließlich für den Netznutzungsentgelt-Arbeitspreis (NE7) vom 1. April bis 30. September täglich 10:00–16:00 Uhr ([10:00, 16:00) bei aktivierten Smart-Meter-Viertelstundenwerten); EEG-Zuweisungen sind vom SNAP ausgenommen. Netzverlustentgelt, Pauschalpreis (2027: 82,80 €/Jahr), Energiepreis und Elektrizitätsabgabe werden nicht rabattiert. Kommunale Gebrauchsabgaben (z. B. Wiener Gebrauchsabgabe), der ab 01.10.2027 geltende Winter-Nieder-Arbeitspreis (WiNAP, 23:00–05:00 Uhr), § 72a EAG-Kostendeckel, soziale Befreiungen sowie die ab 01.01.2028 in Wien/NÖ/OÖ/Stmk greifende Leistungspreis-Umstellung (SNE-G-V) sind nicht separat abgebildet"
    ],
    "assumptions": [
      "Alle Beträge werden deterministisch in Euro-Cent bzw. Millicent (BigInt, HALF_UP) berechnet; gesetzliche Abgaben sind exakt auf 0,001 ct/kWh bzw. 0,001 €/Jahr hinterlegt, USt beträgt exakt 20 % auf die gesamte Netto-Rechnungssumme"
    ]
  },
  "ruleSets": [
    {
      "id": "at-strom-snap-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "at2026"
    },
    {
      "id": "at-strom-snap-2027",
      "from": "2027-01-01",
      "toExclusive": "2028-01-01",
      "paramsRef": "at2027"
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
      "default": "6,58",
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
        "gridUsageNetCt": "6,58",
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
        "gridUsageNetCt": "6,58",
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
        "gridUsageNetCt": "7,52",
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
        "gridUsageNetCt": "8,29",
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
          "meterAnnualCents": "2880"
        },
        "stmk": {
          "defaultGridUsageCct": "882",
          "gridLossNetMct": "336",
          "gridBaseAnnualCents": "5400",
          "meterAnnualCents": "2880"
        }
      }
    },
    "at2027": {
      "maxAnnualKwh": "50000",
      "maxEnergyUnitCct": "8000",
      "maxBaseMonthlyCents": "10000",
      "maxGridUsageCct": "4000",
      "maxSnapSharePct": "80",
      "snapDiscountPct": "20",
      "snapRetainPct": "80",
      "elAbgNetMct": "1500",
      "eagContribWorkNetMct": "0",
      "statutoryWorkNetMct": "1500",
      "eagFlatAnnualMct": "0",
      "eagContribBaseAnnualMct": "0",
      "statutoryFixedAnnualMct": "0",
      "vatRatePct": "20",
      "gridAreaTable": {
        "wien": {
          "defaultGridUsageCct": "658",
          "gridLossNetMct": "588",
          "gridBaseAnnualCents": "8280",
          "meterAnnualCents": "0"
        },
        "noe": {
          "defaultGridUsageCct": "752",
          "gridLossNetMct": "269",
          "gridBaseAnnualCents": "8280",
          "meterAnnualCents": "0"
        },
        "ooe": {
          "defaultGridUsageCct": "642",
          "gridLossNetMct": "559",
          "gridBaseAnnualCents": "8280",
          "meterAnnualCents": "0"
        },
        "stmk": {
          "defaultGridUsageCct": "829",
          "gridLossNetMct": "346",
          "gridBaseAnnualCents": "8280",
          "meterAnnualCents": "0"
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
      "AT-SNAP-16-ALL-ZERO-STATUTORY-FLOOR",
      "AT-SNAP-17-HIST-2026-WIEN-FAMILY-3500",
      "AT-SNAP-18-HIST-2026-OOE-CAP-3500"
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
