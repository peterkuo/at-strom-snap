# 專案知識庫（`at-strom-snap`）

## 🎯 願景、憲法與真人原話
- 打造奧地利 2026 E-Control 電費與 SNAP 20 % 夏季正午電網折扣（4–9 月 10:00–16:00）零浮點確定性試算器，100 % 本機離線運算、預設不洩漏個資。

## 💡 給人看的技術真相與決策依據
- **2026 奧地利 Elektrizitätsabgabe 為 `0,100 ct/kWh`（非 1,5 ct）**：2026 年奧地利聯邦政府針對私人住戶再度臨時調降電力稅至歐盟下限 `0,1 ct/kWh`（企業 `0,82 ct/kWh`），已依 E-Control / BMF / USP 確認並鎖定於 `descriptor.json`。
- **SNAP 20 % 嚴格只扣 Netznutzungsentgelt Arbeitspreis**：不扣 Netzverlustentgelt、Grundpreis (`54,00 €`)、Messentgelt (`26,16 €`)、能源費、電力稅或 EAG 費用；切換網區按鈕時自動同步該區 2026 SNE-V 費率，亦保留自由編輯以覆蓋其他聯邦州。
- **純 BigInt 確定性計算**：所有金額與單價於 `tools/calculator-kit/descriptor.json` 以 Euro-cent / Millicent `HALF_UP` 精算，零浮點誤差。

## ⭐ 核心決策與踩坑解法
- `DERIVED_OUTPUT_IDS` 包含 `traceRuleVal` 與所有動態輸出／子指標，輸入無效草稿時原子撤回全數衍生讀數（R266）。
- 分享預設 `privacy.share: "none"`，僅在手動勾選 `#shareIncludeScenarioBtn` 時才包含個人用電量、費率與 `#` 連結。

## 📥 近期收件區
- `2026-12-30`：v001 Beta 初版完成建置、16 個獨立手算 Oracle 與 8 項 R230 探針。
