# Stromrechnung & SNAP (AT 2027)

Austria 2027 (with historical 2026 ruleSet preserved) Electricity Bill & E-Control **SNAP 20% Summer Midday Grid Usage Fee Discount** (April 1 – September 30, `[10:00, 16:00)`) simulator.

- Pure deterministic `BigInt` Euro-cent / millicent (`HALF_UP`) calculation via `calculator-kit`
- Active **2027** ruleSet (`at-strom-snap-2027`, effective `2027-01-01`–`2027-12-31`): E-Control **SNE-T-V 2027** (`BGBl. II Nr. 381/2026`) & **SNE-G-V** (`BGBl. II Nr. 299/2026`) NE7 regional tariffs (Wien `6.58`, NÖ `7.52`, OÖ `6.42`, Steiermark `8.29 ct/kWh`, uniform Pauschalpreis `€82.80/yr` replacing separate Messentgelt), **ElAbgG § 4(2)** `1.500 ct/kWh`, **EAG 2027** (`BGBl. I Nr. 112/2026` & BMWET: `€0` Förderpauschale & `0 ct` Förderbeitrag), and **20% USt**
- Historical **2026** ruleSet (`at-strom-snap-2026`, `2026-01-01`–`2026-12-31`) preserved via `evaluationDate`, including corrected OÖ SNE-V § 10(1) statutory three-phase metering ceiling (`€2.40/mo = €28.80/yr`)
- 100% offline-capable PWA + standalone `offline.html`, bilingual `[de, en]` UI, default-deny privacy sharing, UTF-8 CSV export, and 1-page A4 print layout
