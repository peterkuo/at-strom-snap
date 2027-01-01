# LAW-SPEC — `at-strom-snap` (`Austria` `2027` + Historical `2026`)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。產品研發及法規驗收前須從共用庫以 `check-law-spec.mjs` 的 `--require-r0-verified` 模式檢查本案。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `at-strom-snap`
- **Primary Model / Region**: `M02` · `AT` (`timeZone`: `Europe/Vienna`)
- **Active Law Window**: `2027-01-01` to `2027-12-31` (`reviewDue`: `2028-01-01`) · Historical Window Preserved: `2026-01-01` to `2026-12-31`
- **R0 Status**: `R0-VERIFIED` (Checked At: `2027-01-01`; independent dual-check completed against authentic RIS BGBl texts; awaiting Codex independent acceptance)
- **Rule pin**: `AT.NE7_SNAP.2027.v1` (active `2027-01-01`–`2027-12-31`, `at-strom-snap-2027`) + `AT.NE7_SNAP.2026.v2` (historical `2026-01-01`–`2026-12-31`, `at-strom-snap-2026`).
- **Review**: Calendar-year Austrian retail import on network level 7 (`bb) nicht gemessene Leist.`), single standard tariff with Smart Meter 15-minute opt-in for SNAP. Recheck annual SNE-T-V, capacity-based LP rollout (`2028-01-01` for Wien/NÖ/OÖ/Stmk), EAG orders, and ElAbgG before `2028-01-01`.

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | E-Control Systemnutzungsentgelte-Tarife-Verordnung 2027 (SNE-T-V 2027), BGBl. II Nr. 381/2026 (promulgated `2026-12-22`), §§ 1–2, 5(1), 11, 17(1)–(2) | `2027-01-01` – `2027-12-31` | `in-force` | `https://ogd.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2026_II_381/BGBLA_2026_II_381.html` |
| S2 | E-Control Systemnutzungsentgelte-Grundsatzverordnung (SNE-G-V), BGBl. II Nr. 299/2026 (promulgated `2026-10-12`), §§ 6(3a)–(3b), 7(3)–(5) | `2027-01-01` – `2027-12-31` | `in-force` | `https://ogd.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2026_II_299/BGBLA_2026_II_299.html` |
| S3 | EAG-Novelle Dec 2026, BGBl. I Nr. 112/2026, amending § 73 Abs. 1 EAG („Für das Kalenderjahr 2027 ist keine Erneuerbaren-Förderpauschale zu entrichten.“) | `2027-01-01` – `2027-12-31` | `in-force` | `https://ogd.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2026_I_112/BGBLA_2026_I_112.html` |
| S4 | BMWET 2027 EAG Erneuerbaren-Förderbeitrag assessment (no shortfall projected for 2027; Förderbeitrag = 0) | `2027-01-01` – `2027-12-31` | `in-force` | `https://www.bmwet.gv.at` |
| S5 | Elektrizitätsabgabegesetz (ElAbgG) § 4 Abs. 2 (standard `0.015 EUR/kWh` = `1.500 ct/kWh` resumed `2027-01-01`) & § 7 Abs. 16, BGBl. I Nr. 95/2025 (2026 household `0.001 EUR/kWh` = `0.100 ct/kWh` expired `2026-12-31`) | `2026-01-01` – `2027-12-31` | `in-force` | `https://ogd.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2025_I_95/BGBLA_2025_I_95.html` |
| S6 | E-Control SNE-V 2018-Novelle 2026, BGBl. II Nr. 305/2025 (repealed `2027-01-01` by S1 § 17(1); governs historical `2026` ruleSet) | `2026-01-01` – `2026-12-31` | `historical` | `https://ogd.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2025_II_305/BGBLA_2025_II_305.html` |
| S7 | Erneuerbaren-Förderbeitragsverordnung 2026, BGBl. II Nr. 301/2025 §§ 1–2 (governs historical `2026` ruleSet) | `2026-01-01` – `2026-12-31` | `historical` | `https://ogd.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2025_II_301/BGBLA_2025_II_301.pdf` |
| S8 | Erneuerbaren-Förderpauschale-Verordnung 2025, BGBl. II Nr. 416/2024 §§ 1–2 (`€19.02/yr` NE7 for 2026; superseded for 2027 by S3) | `2025-01-01` – `2026-12-31` | `historical` | `https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2024_II_416/BGBLA_2024_II_416.pdfsig` |
| S9 | SNE-V 2018 § 10(1), low-voltage metering ceiling (`€2.40/mo` = `€28.80/yr` three-phase, `€1.00/mo` = `€12.00/yr` single-phase; repealed `2027-01-01` by S1) | `2026-01-01` – `2026-12-31` | `historical` | `https://ris.bka.gv.at/Dokumente/Bundesnormen/NOR40240087/NOR40240087.pdf` |
| S10 | E-Control SNAP operating conditions & household electricity price components (incl. 20% USt per UStG 1994 § 10 Abs. 1) | `2026-04-01` – `2027-12-31` | `in-force` | `https://www.e-control.at/de/sommer-nieder-arbeitspreis` |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds

#### A. Active `2027` Rule Set (`at-strom-snap-2027`, `2027-01-01` – `2027-12-31`)

Under S1 (SNE-T-V 2027 § 5(1) & § 11) and S2 (SNE-G-V §§ 6(3a), 7(4a)), Wien, Niederösterreich, Oberösterreich, and Steiermark remain on NE7 `bb) nicht gemessene Leist.` throughout calendar year 2027 (capacity-based LP rollout is `2028-01-01`). Separate `Messentgelt` is abolished in 2027 and integrated into the uniform statutory monthly **Pauschalpreis of `690 Cent/Monat` (`€82.80/year` net)** across all four regions.

| Network Area (NE7 `bb) nicht gemessene Leist.`) | 2027 Standard AP (ct/kWh) | 2027 SNAP (ct/kWh) | 2027 AP − SNAP | 2027 Netzverlust (ct/kWh) | 2027 Pauschalpreis (€/yr net) |
|---|---:|---:|---:|---:|---:|
| Wien (`wien`) | 6.58 | 5.26 | 1.32 | 0.588 | 82.80 |
| Niederösterreich (`noe`) | 7.52 | 6.02 | 1.50 | 0.269 | 82.80 |
| Oberösterreich (`ooe`) | 6.42 | 5.14 | 1.28 | 0.559 | 82.80 |
| Steiermark (`stmk`) | 8.29 | 6.63 | 1.66 | 0.346 | 82.80 |

- **2027 Statutory Levies (net)**:
  - `Elektrizitätsabgabe` (S5, ElAbgG § 4 Abs. 2): **`1.500 ct/kWh`** (`0.015 EUR/kWh`) — temporary 2026 household cut (`0.100 ct/kWh`) expired `2026-12-31`.
  - `Erneuerbaren-Förderpauschale` (S3, BGBl. I Nr. 112/2026 § 73 Abs. 1 EAG): **`€0.00/year`** (suspended for 2027).
  - `Erneuerbaren-Förderbeitrag` (S4, BMWET 2027): **`0.000 ct/kWh` + `€0.00/year`** (suspended / not levied for 2027).
  - **Total 2027 statutory levies net**: `1.500 ct/kWh` variable + `€0.00/year` fixed.
- **VAT (`USt`)**: **20%** on total net bill (energy + grid + levies).

#### B. Historical `2026` Rule Set (`at-strom-snap-2026`, `2026-01-01` – `2026-12-31`)

Under S6 (BGBl. II Nr. 305/2025 § 5(1) Z 6 bb) & § 6) and S9 (SNE-V § 10(1)), NE7 fixed grid standing charge is `€54.00/year` net plus regional metering fee (`Messentgelt`): Wien & NÖ operator rate `€26.16/yr` (`€2.18/mo`); Steiermark `€28.80/yr` (`€2.40/mo`); **Oberösterreich uses the statutory SNE-V § 10(1) three-phase ceiling `€28.80/yr` (`€2.40/mo`)** (correcting the prior v001/v002 bug that misattributed `€26.16/yr` as the § 10 ceiling; actual operator rate may be lower).

| Network Area (NE7 2026) | 2026 Standard AP (ct/kWh) | 2026 SNAP (ct/kWh) | 2026 AP − SNAP | 2026 Netzverlust (ct/kWh) | 2026 Grid Base + Meter (€/yr net) |
|---|---:|---:|---:|---:|---:|
| Wien (`wien`) | 6.98 | 5.58 | 1.40 | 0.700 | 54.00 + 26.16 = 80.16 |
| Niederösterreich (`noe`) | 8.79 | 7.03 | 1.76 | 0.384 | 54.00 + 26.16 = 80.16 |
| Oberösterreich (`ooe`) | 6.29 | 5.03 | 1.26 | 0.528 | 54.00 + 28.80 (§ 10 cap) = 82.80 |
| Steiermark (`stmk`) | 8.82 | 7.06 | 1.76 | 0.336 | 54.00 + 28.80 = 82.80 |

- **2026 Statutory Levies (net)**: `Elektrizitätsabgabe` `0.100 ct/kWh` (S5 § 7 Abs. 16) + `EAG-Förderbeitrag` `0.583 + 0.037 = 0.620 ct/kWh` and `€3.796/yr` (S7) + `EAG-Förderpauschale` `€19.02/yr` (S8) = `0.720 ct/kWh` + `€22.816/yr`. VAT = **20%**.

### 3.2 Formula, Calculation Order & Statutory Rounding

- **SNAP Window & Boundary Semantics (S1 § 2(1) Z 5, S2 § 7(3) & (5), S6 § 2(1) Z 9 & § 5(1b), S10)**:
  - **Dates**: `1 April` through `30 September` inclusive (`month ∈ {4, 5, 6, 7, 8, 9}`, local `Europe/Vienna` time). `31 March` and `1 October` are excluded.
  - **Time-of-day**: Daily `10:00` to `16:00` (`10 Uhr bis 16 Uhr`), evaluated on 15-minute Smart Meter consumption intervals as the half-open window **`[10:00, 16:00)`** — **`10:00` is inclusive** (first qualifying quarter-hour is `10:00–10:15`; `09:45–10:00` / `09:59` is excluded) and **`16:00` is exclusive** (last qualifying quarter-hour is `15:45–16:00`; `16:00–16:15` / `16:00` is excluded), covering exactly 24 quarter-hours per day.
  - **Technical eligibility**: Requires electronically metered 15-minute values read by the grid operator (Smart Meter IME opt-in); excludes Renewable Energy Community (EEG) allocations.
- **Deterministic BigInt `HALF_UP` Calculation Order**:
  1. `snapKwh = round_HALF_UP(annualKwh × snapSharePct / 100)`, `regularKwh = annualKwh − snapKwh`.
  2. `snapUnitNetCct = round_HALF_UP(gridUsageNetCct × 80 / 100)` (matches all 8 published 2-decimal SNAP rates across 2026 & 2027).
  3. `energyTotalNetCents = round_HALF_UP(annualKwh × energyUnitNetCct / 100) + energyBaseMonthlyCents × 12`.
  4. `gridUsageNoSnapNetCents = round_HALF_UP(annualKwh × gridUsageNetCct / 100)`; `snapSavingsNetCents = round_HALF_UP(snapKwh × (gridUsageNetCct − snapUnitNetCct) / 100)`; `gridUsageAfterSnapNetCents = gridUsageNoSnapNetCents − snapSavingsNetCents`.
  5. `gridLossNetCents = round_HALF_UP(annualKwh × gridLossNetMct / 1000)` (never discounted by SNAP).
  6. `gridFixedNetCents = gridBaseAnnualCents + meterAnnualCents` (`8280 + 0 = 8280` in 2027).
  7. `leviesTotalNetCents = round_HALF_UP((annualKwh × statutoryWorkNetMct + statutoryFixedAnnualMct) / 1000)`.
  8. `totalNet = energyTotal + gridTotal + leviesTotal`; `vat = round_HALF_UP(totalNet × 20 / 100)`; `totalGross = totalNet + vat`; `monthlyGross = round_HALF_UP(totalGross / 12)`; `snapSavingsGross = totalGrossNoSnap − totalGrossAfterSnap`.

### 3.3 Eligibility, Exceptions & Exclusions

- Scope: Ordinary residential NE7 non-demand-metered single-tariff import (`bb) nicht gemessene Leist.`).
- Excluded: Business/commercial `0.82 ct/kWh` (2026) ElAbg rate, measured-demand (`aa) gemessene Leistung`) and interruptible (`cc) unterbrechbar`) tariffs, separate city grids (Linz, Graz, Innsbruck, Klagenfurt), EEG energy-community allocations, municipal surcharges (e.g. Wiener Gebrauchsabgabe), § 72a EAG cost caps, low-income exemptions, **WiNAP** (Winter-Nieder-Arbeitspreis, 1 Oct–30/31 Mar 23:00–05:00, effective `2027-10-01` per S1 § 17(2)), and the `2028-01-01` capacity-based LP rollout in Wien/NÖ/OÖ/Stmk.

---

## 4. Independent Ground-Truth Spot Checks（3–5 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text (S1–S10) BEFORE coding:

1. **Case 1 (2027 Wien Default Family)**: `evalDate = 2027-01-01`, `3,500 kWh`, `14.50 ct` energy, `€4.00/mo` base, `6.58 ct` AP (`5.26 ct` SNAP, `−1.32 ct`), `15%` SNAP (`525 kWh`). Energy = `€507.50 + €48.00 = €555.50`; Grid no-SNAP = `€230.30 + €20.58 + €82.80 = €333.68`; SNAP net = `525 × 1.32 ct = €6.93` → Grid after SNAP = `€326.75`; Levies = `3,500 × 1.50 ct = €52.50`; Net = `€934.75`; VAT 20% = `€186.95` → **Gross = `€1,121.70/yr` (`€93.48/mo`), SNAP savings = `€8.32/yr` gross**.
2. **Case 2 (2027 Niederösterreich Smart)**: `evalDate = 2027-01-01`, `5,000 kWh`, `14.50 ct` energy, `€4.00/mo` base, `7.52 ct` AP (`6.02 ct` SNAP, `−1.50 ct`), `25%` SNAP (`1,250 kWh`). Energy = `€773.00`; Grid no-SNAP = `€376.00 + €13.45 + €82.80 = €472.25`; SNAP net = `€18.75` → Grid after SNAP = `€453.50`; Levies = `€75.00`; Net = `€1,301.50`; VAT 20% = `€260.30` → **Gross = `€1,561.80/yr` (`€130.15/mo`), SNAP savings = `€22.50/yr` gross**.
3. **Case 3 (2027 Oberösterreich Family)**: `evalDate = 2027-01-01`, `3,500 kWh`, `14.50 ct` energy, `€4.00/mo` base, `6.42 ct` AP (`5.14 ct` SNAP, `−1.28 ct`), `20%` SNAP (`700 kWh`). Energy = `€555.50`; Grid no-SNAP = `€224.70 + €19.57 + €82.80 = €327.07`; SNAP net = `€8.96` → Grid after SNAP = `€318.11`; Levies = `€52.50`; Net = `€926.11`; VAT 20% = `€185.22` → **Gross = `€1,111.33/yr`, SNAP savings = `€10.75/yr` gross**.
4. **Case 4 (2027 Steiermark EV/HP)**: `evalDate = 2027-01-01`, `8,500 kWh`, `13.90 ct` energy, `€4.00/mo` base, `8.29 ct` AP (`6.63 ct` SNAP, `−1.66 ct`), `40%` SNAP (`3,400 kWh`). Energy = `€1,229.50`; Grid no-SNAP = `€704.65 + €29.41 + €82.80 = €816.86`; SNAP net = `€56.44` → Grid after SNAP = `€760.42`; Levies = `€127.50`; Net = `€2,117.42`; VAT 20% = `€423.48` → **Gross = `€2,540.90/yr` (`€211.74/mo`), SNAP savings = `€67.73/yr` gross**.
5. **Case 5 (2026 Historical Oberösterreich with SNE-V § 10(1) Ceiling)**: `evalDate = 2026-06-15`, `3,500 kWh`, `14.50 ct` energy, `€4.00/mo` base, `6.29 ct` AP (`5.03 ct` SNAP, `−1.26 ct`), `20%` SNAP (`700 kWh`). Energy = `€555.50`; Grid no-SNAP = `€220.15 + €18.48 + €54.00 + €28.80 = €321.43`; SNAP net = `€8.82` → Grid after SNAP = `€312.61`; Levies 2026 = `round((3500×720 + 2281600)/1000) = €48.02`; Net = `€916.13`; VAT 20% = `€183.23` → **Gross = `€1,099.36/yr`, SNAP savings = `€10.58/yr` gross**.

---

## 5. Uncertainties & Open Questions

- None.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-31` | 2026 residential tariffs (BGBl. II 305/2025, 301/2025, BGBl. I 95/2025) | `verified-enacted-in-force` | S5–S8 | Preserved as historical `at-strom-snap-2026` ruleSet (`2026-01-01`–`2026-12-31`). |
| `2026-12-31` | 2026 OÖ meter amount (`€26.16/yr`) mislabeled as SNE-V § 10 cap | `implementation-bug` | S9 (§ 10(1) `€2.40/mo` = `€28.80/yr`) | Corrected 2026 historical OÖ `meterAnnualCents` to `2880` (`€28.80/yr`) matching SNE-V § 10(1) statutory three-phase ceiling and updated copy/oracles. |
| `2027-01-01` | 2027-01-01 SNE-T-V 2027 NE7 tariffs, Pauschalpreis `690 ct/mo` (`€82.80/yr`, abolishing separate Messentgelt), ElAbgG return to `1.500 ct/kWh`, EAG Förderpauschale & Förderbeitrag suspended to `0` | `verified-enacted-in-force` | S1 (BGBl. II 381/2026), S2 (BGBl. II 299/2026), S3 (BGBl. I 112/2026), S4, S5 | Added active `at-strom-snap-2027` ruleSet (`2027-01-01`–`2027-12-31`), updated defaults/presets/UI/oracles/copy, and kept `at-strom-snap-2026` historical. |
| `2027-01-01` | Apr–Sep `10:00` and `16:00` SNAP window boundary verification | `verified-enacted-in-force` | S1 § 2(1) Z 5, S2 § 7(3), S6 § 2(1) Z 9, S10 | Documented `[10:00, 16:00)` half-open quarter-hour semantics and added exported `isInSnapWindow()` + separate `10:00` / `16:00` unit tests in `tools/verify.mjs`. |
