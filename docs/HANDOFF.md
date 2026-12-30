# 交接（`at-strom-snap`）

- **版本**：`v001 · Beta`（`(A)` 類奧地利 `AT` 地區限定，雙語 `[de, en]` UI ＋ 18 語 `tools/directory-names.json`）
- **定位**：奧地利 E-Control 2026 電費帳單與 **SNAP 20 % 夏季正午電網費折扣（4 月 1 日至 9 月 30 日，每日 10:00–16:00）** 試算器（M02 Energy Bill）
- **測試矩陣**：[tools/test-profile.json](../tools/test-profile.json)（`confirmed`，`v001`）
- **法規與官方費率依據（2026，查核日 `2026-12-30`）**：
  - **SNAP（Sommer-Nieder-Arbeitspreis）**：E-Control `SNE-V 2018-Novelle 2026`（BGBl. II Nr. 305/2025，§ 2 Abs. 1 Z 9 & § 5），2026/04/01–2026/09/30 每日 10:00–16:00，NE7 住戶啟用 Smart Meter 15 分鐘讀數（IME Opt-in）享官方公告 2 位小數 SNAP 電網費率（Wien `5,58`、NÖ `7,03`、OÖ `5,03`、Stmk `7,06 ct/kWh`）；依 § 5 Abs. 1b，再生能源社群（EEG / Erneuerbare Energiegemeinschaft）配電量排除適用 SNAP。
  - **四大代表網區 NE7 2026 淨額**：Wien (Wiener Netze) `6,98 ct/kWh` + `0,700 ct` 損耗 + `26,16 €/年` 電錶費；NÖ (Netz NÖ) `8,79 ct/kWh` + `0,384 ct` 損耗 + `26,16 €/年` 電錶費；OÖ (Netz OÖ) `6,29 ct/kWh` + `0,528 ct` 損耗 + `26,16 €/年`（SNE-V § 10 上限參考）；Steiermark (Energienetze Steiermark `EN_03-2026`) `8,82 ct/kWh` + `0,336 ct` 損耗 + **`28,80 €/年`**（`2,40 €/月`）電錶費；電網基本費皆為 `54,00 €/年`。
  - **2026 法定稅費淨額**：`Elektrizitätsabgabe` 住戶臨時降稅 **`0,100 ct/kWh`**（BMF / E-Control / USP）；`Erneuerbaren-Förderbeitrag` `0,583 + 0,037 = 0,620 ct/kWh` ＋ 固定 `3,796 €/年`（BGBl. II Nr. 301/2025）；`Erneuerbaren-Förderpauschale` `19,02 €/年`；合計變動 `0,720 ct/kWh` ＋ 固定 `22,816 €/年` 淨額，總淨額再加 **20 % USt**。
- **目前狀態**：待主控對話獨立評審團 2.1 覆核與本機 commit（鎖仍開啟，未提交、未推送）。

- **Codex R2 Audit**: PASS (94/100, 0 P0 / 0 P1) — BGBl. II Nr. 305/2025 2-decimal SNAP rates, Steiermark €28.80/yr meter fee, BGBl. II Nr. 301/2025 EAG, ElAbgG 0.100 ct & 16/16 Oracles verified. Ready for GH 發布員 single-line repo creation & GitHub Pages publish.

