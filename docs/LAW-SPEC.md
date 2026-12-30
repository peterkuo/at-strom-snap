# LAW-SPEC — `at-strom-snap` (`Austria` `2026`)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。產品研發及法規驗收前須從共用庫以 `check-law-spec.mjs` 的 `--require-r0-verified` 模式檢查本案。舊案補證的一般格式檢查只供唯讀對帳。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `at-strom-snap`
- **Primary Model / Region**: `M02` · `AT` (`timeZone`: `Europe/Vienna`)
- **Active Law Window**: `2026-01-01` to `2026-12-31` (`reviewDue`: `2027-01-01`)
- **R0 Status**: `DRAFT`（獨立雙核通過後改為 `R0-VERIFIED` · Checked At: `2026-12-31`）
- **Rule pin**: AT.NE7_SNAP.2026.v1 / entitlement (§3.1), payment (§3.2), exclusions (§3.3). Require matching LAW_META, service, dates and primary evidence before use. Offline parameter snapshot SHA-256 (UTF-8, no newline) `77142dad42fe0c40b0095f7d2aff8cb45ac488c81c83de59c7fd2c2317e65917` over `AT.NE7_SNAP.2026.v1|20260101|ct/kWh:AP,SNAP,loss|W:6.98,5.58,0.700|NOE:8.79,7.03,0.384|OOE:6.29,5.03,0.528|ST:8.82,7.06,0.336|fixedEUR=54,3.796,19.02|EAG=0.583+0.037|tax=0.100|VAT=20%|0401..0930@10..16`.
- **Review**: Calendar-year Austrian retail import, one ordinary network level 7 connection without measured demand, standard single tariff. Recheck the annual SNE-V and EAG orders, household tax and network territory before any rollover.

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | E-Control SNE-V 2018 Novelle 2026, BGBl II 305/2025 §§2, 5(1) Z6 and (1b), 6, effective-date clause, pp. 1, 3–6, 8 | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2025_II_305/BGBLA_2025_II_305.pdf` |
| S2 | E-Control SNAP operating conditions | `2026-04-01` – `2026-09-30` | `in-force` | `https://www.e-control.at/de/sommer-nieder-arbeitspreis` |
| S3 | BGBl II 301/2025, Erneuerbaren-Förderbeitragsverordnung 2026 §§1–2 | `2026-01-01` – `2026-12-31` | `in-force` | `https://ogd.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2025_II_301/BGBLA_2025_II_301.pdf` |
| S4 | BGBl II 416/2024, Erneuerbaren-Förderpauschale-Verordnung §§1–2 | `2025-01-01` – `2026-12-31` | `in-force` | `https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2024_II_416/BGBLA_2024_II_416.pdfsig` |
| S5 | Elektrizitätsabgabegesetz §7(16), BGBl I 95/2025 | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2025_I_95/BGBLA_2025_I_95.pdf` |
| S6 | E-Control household electricity price components and VAT | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.e-control.at/konsumenten/strom-gas-preise` |
| S7 | SNE-V §10(1), low-voltage metering ceiling applicable from 1 January 2022 | `2026-01-01` – `2026-12-31` | `in-force` | `https://ris.bka.gv.at/Dokumente/Bundesnormen/NOR40240087/NOR40240087.pdf` |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds

S1, level 7 sub-item bb (non-demand metered). Rates in euro cents per imported kWh net of VAT. Annual grid fixed charge 5,400 cents per point. The published summer rate has two decimals even though the headline reduction is 20%.

| Network (not necessarily entire province) | Standard AP | SNAP | Loss | AP − SNAP |
|---|---:|---:|---:|---:|
| Wien | 6.98 | 5.58 | 0.700 | 1.40 |
| Niederösterreich | 8.79 | 7.03 | 0.384 | 1.76 |
| Oberösterreich | 6.29 | 5.03 | 0.528 | 1.26 |
| Steiermark | 8.82 | 7.06 | 0.336 | 1.76 |

S3–S6, non-exempt NE7, annual fixed amount plus variable rates. EAG contribution for this category = €3.796 per point + (0.583 + 0.037) ct/kWh, including the separate contribution on losses. Other NE7 classes outside these examples are measured demand (€5.619/kW + 0.364 ct/kWh) and interruptible (€0/kW + 0.347 ct/kWh), each plus 0.037 ct/kWh. EAG flat levy = €19.02 per NE7 user. Electricity duty = 0.100 ct/kWh for qualifying natural persons per SKZG §4(1) as referenced by S5, otherwise 0.820 ct/kWh for other taxable supplies and covered own use. VAT = 20% including grid fees and levies.

S7. Per calendar month per direction for ordinary low voltage: €2.40 ceiling for three-phase and other covered low-voltage metering (€28.80 for twelve months), €1.00 for single-phase (€12/year). Separate rules for transformers and load-profile meters. The actual operator rate may be lower.

### 3.2 Formula, Calculation Order & Statutory Rounding

- **Statutory rules**. Let Q be annual imported kWh and S eligible kWh (0 ≤ S ≤ Q). Local time 1 April through 30 September every day, including 10:00, ending at 16:00. Under S1–S2 count only qualifying electronic quarter-hour quantities read by the grid operator and exclude renewable energy community allocations. Grid usage EUR = 54 + ((Q − S) × AP + S × SNAP) / 100. Add Q × loss / 100 at all times. Add supplier charges, EAG contribution, flat levy, applicable duty and any separate taxable costs before applying VAT. Savings before VAT = S × (AP − SNAP)/100. Do not reduce losses, energy costs or taxes by 20%.
- **Product assumptions**. User percentages can estimate S for a scenario only. A custom network needs its own official AP, SNAP and loss rates. Keep S1 tariff precision, including its published SNAP rate. Estimates below round monetary components half up to cents, including €3.796 → €3.80, then VAT on that subtotal. No statutory cent-rounding sequence inferred.

### 3.3 Eligibility, Exceptions & Exclusions

No business account, measured demand, interruptible service, separate city network such as Linz or Graz, dual-rate transition through 31 March, self-generation, exemptions, relief or community tariff in these examples. Meter fees, municipal charges and supplier fixed charges require separate inputs. Do not certify a complete local invoice from these items alone.

---

## 4. Independent Ground-Truth Spot Checks（3–5 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text BEFORE coding:

All cases assume Q = 1,000 kWh, supplier energy 10 ct/kWh, no other charges, full-year ordinary qualifying household. Common subtotal = 100 + 54 + 3.80 + 6.20 + 19.02 + 1 = €184.02. S = 200 kWh (20% of annual use) in cases 1–4.

1. **Case 1 (Wien)**. 8 × 6.98 + 2 × 5.58 = €67.00. Net 184.02 + 67 + 7 = €258.02. VAT €51.60 → **€309.62**.
2. **Case 2 (Niederösterreich)**. 8 × 8.79 + 2 × 7.03 = €84.38. Net 184.02 + 84.38 + 3.84 = €272.24. VAT €54.45 → **€326.69**.
3. **Case 3 (Oberösterreich)**. 8 × 6.29 + 2 × 5.03 = €60.38. Net 184.02 + 60.38 + 5.28 = €249.68. VAT €49.94 → **€299.62**.
4. **Case 4 (Steiermark)**. 8 × 8.82 + 2 × 7.06 = €84.68. Net 184.02 + 84.68 + 3.36 = €272.06. VAT €54.41 → **€326.47**.
5. **Case 5 (Wien, no eligible data)**. S = 0, all kWh at standard AP → 184.02 + 69.80 + 7 = €260.82. VAT €52.16 → **€312.98**. Difference from case 1 = €3.36 including VAT.

---

## 5. Uncertainties & Open Questions

- Local charges, eligibility verification and meter limits must be sourced separately. A percentage approximation cannot verify interval eligibility.

- **MISMATCH — metering ceiling attribution**. Following the first DRAFT pass, compared calc.js and tools/calculator-kit/descriptor.json. The OÖ preset adds €26.16 yearly and locales.js scopeBody identifies this as the §10 cap reference. That is €2.18/month, not S7's three-phase ceiling of €2.40/month. The gap is €2.64 net per year. This proves an incorrect legal label only. A negotiated or operator rate below the ceiling is possible. Exact 2026 local meter prices remain unverified and must not be inferred from the ceiling.
- Programmatic cases 1–5, explicit AP per network: grid usage after SNAP in cents 6700, 8438, 6038, 8468, 6980. Removing the built-in meter amounts (2616, 2616, 2616, 2880, 2616 cents) from net results gives 25802, 27224, 24968, 27206, 26082, all matching §4 before VAT. With meters included the actual gross cents are 34102, 35808, 33101, 36103, 34438. SNAP rounds the discounted rate to the published rate in all four presets. Grid losses, EAG, duty and VAT agree.
- Descriptor covers 2026 inclusive. Tested first and last day accepted, adjacent outside dates blocked. Household, EEG exclusion and qualifying quarter-hours are scenario conditions, not automatically verifiable from yearly volume. A custom AP does not establish a new territory's fixed or loss tariff.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-31` | 2026 residential tariffs | `verified-enacted-in-force` | S1–S6 | Recorded official rates for independent review. |
| `2026-12-31` | OÖ meter amount described as §10 cap | `implementation-bug` | S7 §10(1) | Distinguish operator assumption from maximum. Do not replace actual charges with legal ceilings. |
| `2026-12-31` | Exact operator meter charges for 2026 | `insufficient-evidence` | S7 | Verify operator and meter class before certifying totals. |
| `2026-12-31` | Published SNAP rounding | `misread-or-false-alarm` | S1–S2 | Four normal and four SNAP rates agree. |
