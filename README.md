# Stromrechnung & SNAP (AT 2026)

Austria 2026 Electricity Bill & E-Control **SNAP 20% Summer Midday Grid Usage Fee Discount** (April 1 – September 30, 10:00–16:00) simulator.

- Pure deterministic `BigInt` Euro-cent / millicent (`HALF_UP`) calculation via `calculator-kit`
- Covers Energy, Regional NE7 Grid Fees (Wien, NÖ, OÖ, Steiermark + custom editable rate) with 20% SNAP discount strictly on `Netznutzungsentgelt Arbeitspreis`, 2026 statutory levies (`0.100 ct/kWh` household Elektrizitätsabgabe, `0.620 ct/kWh + €3.796/yr` EAG-Förderbeitrag, `€19.02/yr` EAG-Förderpauschale), and `20% USt`
- 100% offline-capable PWA + standalone `offline.html`, bilingual `[de, en]` UI, default-deny privacy sharing, UTF-8 CSV export, and 1-page A4 print layout
