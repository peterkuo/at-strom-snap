# 交接（`at-strom-snap`）

- **版本**：`v003 · Beta`（`(A)` 類奧地利 `AT` 地區限定，雙語 `[de, en]` UI ＋ 18 語 `tools/directory-names.json`）
- **定位**：奧地利 E-Control **2027**（並保留 **2026** 歷史規則集）電費帳單與 **SNAP 20 % 夏季正午電網費折扣（4 月 1 日至 9 月 30 日，每日 `[10:00, 16:00)`）** 試算器（M02 Energy Bill）
- **測試矩陣**：[tools/test-profile.json](../tools/test-profile.json)（`confirmed`）
- **法規與官方費率依據（2027 現行 ＋ 2026 歷史，查核日 `2027-01-01`，`docs/LAW-SPEC.md` 已升為 `R0-VERIFIED`）**：
  - **2027 現行（`at-strom-snap-2027`，`2027-01-01`–`2027-12-31`，`reviewDue: 2028-01-01`）**：
    - **SNE-T-V 2027**（BGBl. II Nr. 381/2026，2026-12-22 公告，2027-01-01 生效，同時廢止 SNE-V 2018）＆ **SNE-G-V**（BGBl. II Nr. 299/2026）：Wien、NÖ、OÖ、Steiermark 住戶 NE7 `bb) nicht gemessene Leist.` 2027 全年維持過渡制（容量型 LP 延至 `2028-01-01` 啟用），**獨立 `Messentgelt` 廢除**並整併為統一法定 **Pauschalpreis `690 Cent/Monat`（`82,80 €/年` 淨額）**。
    - **2027 四大網區 NE7 淨額（ct/kWh）**：Wien AP `6,58` / SNAP `5,26` / 損耗 `0,588`；NÖ AP `7,52` / SNAP `6,02` / 損耗 `0,269`；OÖ AP `6,42` / SNAP `5,14` / 損耗 `0,559`；Steiermark AP `8,29` / SNAP `6,63` / 損耗 `0,346`。
    - **2027 法定稅費淨額**：`Elektrizitätsabgabe` 恢復 ElAbgG § 4 Abs. 2 常態稅率 **`1,500 ct/kWh`**（2026 臨時住戶降稅 `0,100 ct` 已於 `2026-12-31` 屆滿）；`Erneuerbaren-Förderpauschale` 依 **BGBl. I Nr. 112/2026**（§ 73 Abs. 1 EAG）2027 全年免徵（`0,00 €/年`）；`Erneuerbaren-Förderbeitrag` 依 BMWET 2027 評估亦暫停（`0,000 ct/kWh` + `0,00 €/年`）；總淨額再加 **20 % USt**。
    - **SNAP 時間窗邊界**：4 月 1 日至 9 月 30 日每日半開區間 **`[10:00, 16:00)`**（`10:00` 含、`16:00` 不含，24 個 15 分鐘區間 `10:00–10:15` 至 `15:45–16:00`），已於 `calc.js` 匯出 `isInSnapWindow()` 並於 `tools/verify.mjs` 獨立測試 `10:00` 與 `16:00` 邊界。
  - **2026 歷史規則集（`at-strom-snap-2026`，`2026-01-01`–`2026-12-31`）**：完整保留（透過 `evaluationDate` 存取），並修正舊版將 OÖ `26,16 €/年` 誤標為 SNE-V § 10 上限的錯誤，改為真實法定 SNE-V § 10(1) 三相電錶上限 **`28,80 €/年`（`2,40 €/月`）**。
- **目前狀態（MAINT-0101 本機修繕完成，未推送、未發布）**：
  - 本機全數自動化閘門全綠：`check-law-spec --require-r0-verified` PASS、`verify-calc-app` PASS（18/18 Oracles、8/8 R230、23/23 `tools/verify.mjs`）、`stability-lint --strict` 0 error / 0 warn、`stability-smoke` 8/8 PASS。
  - **未執行** `git push` / `gh` / `directory-queue` / GitHub Pages 發布；已就緒待 **Codex ThinkTank-2 / Maintenance Control / Independent Verification Center** 獨立複驗與簽收。
