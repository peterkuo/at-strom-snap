# 專案知識庫（`at-strom-snap`）

## 🎯 願景、憲法與真人原話
- 打造奧地利 2026/2027 E-Control 電費與 SNAP 20 % 夏季正午電網折扣（4–9 月 10:00–16:00）零浮點確定性試算器，100 % 本機離線運算、預設不洩漏個資。

## 💡 給人看的技術真相與決策依據
- **2027-01-01 奧地利電費結構大改版（SNE-T-V 2027 BGBl. II 381/2026 ＋ EAG BGBl. I 112/2026 ＋ ElAbgG）**：
  - `SNE-T-V 2027` 廢止舊 SNE-V 2018 並取消獨立 `Messentgelt`，對 Wien / NÖ / OÖ / Steiermark 住戶 NE7 `bb) nicht gemessene Leist.` 改採統一法定 **Pauschalpreis `690 Cent/Monat`（`82,80 €/年` 淨額）**（容量型 Leistungspreis 延至 `2028-01-01` 上路）。
  - `Elektrizitätsabgabe` 2026 臨時降稅（`0,100 ct/kWh`，BGBl. I 95/2025 § 7 Abs. 16）於 `2026-12-31` 屆滿，2027-01-01 恢復常態 **`1,500 ct/kWh`**；但聯邦政府同步於 2027 全年暫停 `Erneuerbaren-Förderpauschale`（BGBl. I 112/2026 § 73 Abs. 1 EAG，`0 €`）與 `Erneuerbaren-Förderbeitrag`（BMWET，`0 ct`）。
- **歷史 2026 OÖ 電錶費上限勘誤**：SNE-V 2018 § 10(1)（`NOR40240087`）三相低壓電錶法定上限為 **`2,40 €/月 = 28,80 €/年`**（非 `26,16 €/年`）；歷史 `at-strom-snap-2026` 規則集已修正 OÖ `meterAnnualCents = 2880`。
- **SNAP 20 % 時間窗與折扣範圍**：4 月 1 日至 9 月 30 日每日半開區間 **`[10:00, 16:00)`**（`10:00` 含、`16:00` 不含，24 個 15 分鐘區間），嚴格只扣 `Netznutzungsentgelt Arbeitspreis`（不扣損耗費、Pauschalpreis、能源費或電力稅）；2027-10-01 起生效之冬季夜間折扣 `WiNAP`（23:00–05:00）列為明確排除項目。
- **純 BigInt 確定性計算**：所有金額與單價於 `tools/calculator-kit/descriptor.json` 以 Euro-cent / Millicent `HALF_UP` 精算，零浮點誤差。

## ⭐ 核心決策與踩坑解法
- `DERIVED_OUTPUT_IDS` 包含 `traceRuleVal` 與所有動態輸出／子指標，輸入無效草稿時原子撤回全數衍生讀數（R266）。
- 分享預設 `privacy.share: "none"`，僅在手動勾選 `#shareIncludeScenarioBtn` 時才包含個人用電量、費率與 `#` 連結。
- 多年度規則集（`at-strom-snap-2026` ＋ `at-strom-snap-2027`）由 `calculator-kit` 半開日期區間 `[from, toExclusive)` 驅動，確保歷史算例與現行法規各自精確隔離。

## 📥 近期收件區
- `2027-01-01`（MAINT-0101 / `v003`）：完成 RIS BGBl 一次法源查核、`docs/LAW-SPEC.md` 升為 `R0-VERIFIED`、新增 2027 現行規則集、修正 2026 歷史 OÖ § 10(1) 電錶上限、補齊 `isInSnapWindow()` `[10:00, 16:00)` 邊界獨立測試，本機全閘門通過待 Codex 獨立複驗。
- `2026-12-30`：`v001` Beta 初版完成建置、16 個獨立手算 Oracle 與 8 項 R230 探針。
