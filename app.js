'use strict';

(() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const snapCalcMod = isNodeCjs
  ? require('./calc.js')
  : (typeof AtStromSnapCalc !== 'undefined' ? AtStromSnapCalc : null);

if (!snapCalcMod) {
  throw new Error('AtStromSnapCalc (calc.js) must be loaded before app.js');
}

const {
  LAW_META,
  isLawReviewDue,
  GRID_AREAS,
  GRID_AREA_DEFAULTS,
  MAX_ANNUAL_KWH,
  MAX_ENERGY_UNIT_CCT,
  MAX_BASE_MONTHLY_CENTS,
  MAX_GRID_USAGE_CCT,
  MAX_SNAP_SHARE_PCT,
  DEFAULT_STATE,
  PRESET_SCENARIOS,
  fmtEuroCents,
  fmtSignedEuroCents,
  fmtCtFromCct,
  fmtInt,
  formatCentsForInput,
  parseStrictInt,
  parseStrictDecimal2,
  normalizeStateRuntime,
  detectMatchingPreset,
  encodeScenarioHash,
  parseScenarioHash,
  evaluateRuntimeWithDrafts
} = snapCalcMod;

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);

  // R266: Atomically retract every derived output, sub-metric, and rule trace code on invalid draft
  const DERIVED_OUTPUT_IDS = [
    'traceRuleVal',
    'annualTotalOut',
    'monthlyTotalOut',
    'barEnergyVal',
    'barGridVal',
    'barLeviesVal',
    'barVatVal',
    'snapSavingsOut',
    'snapSavingsSub',
    'snapRateOut',
    'snapRateSub',
    'effUnitOut',
    'effUnitSub',
    'noSnapTotalOut',
    'noSnapSub'
  ];

  const stateSchema = CalculatorKit.createStrictStateSchema({
    annualKwh: {
      type: 'int',
      min: 0,
      max: MAX_ANNUAL_KWH,
      default: DEFAULT_STATE.annualKwh,
      v2String: true
    },
    gridArea: {
      type: 'enum',
      options: [...GRID_AREAS],
      default: DEFAULT_STATE.gridArea
    },
    energyUnitNetCct: {
      type: 'int',
      min: 0,
      max: MAX_ENERGY_UNIT_CCT,
      default: DEFAULT_STATE.energyUnitNetCct,
      v2String: true
    },
    energyBaseMonthlyCents: {
      type: 'int',
      min: 0,
      max: MAX_BASE_MONTHLY_CENTS,
      default: DEFAULT_STATE.energyBaseMonthlyCents,
      v2String: true
    },
    gridUsageNetCct: {
      type: 'int',
      min: 0,
      max: MAX_GRID_USAGE_CCT,
      default: DEFAULT_STATE.gridUsageNetCct,
      v2String: true
    },
    snapSharePct: {
      type: 'int',
      min: 0,
      max: MAX_SNAP_SHARE_PCT,
      default: DEFAULT_STATE.snapSharePct,
      v2String: true
    }
  }, {
    normalizeState: normalizeStateRuntime
  });

  const PRESET_BTN_MAP = [
    ['wienApt2000', 'presetWienAptBtn'],
    ['wienFamily3500', 'presetWienFamBtn'],
    ['noeSmart5000', 'presetNoeSmartBtn'],
    ['stmkEvHp8500', 'presetStmkEvBtn']
  ];

  const SNAP_OPT_MAP = [
    [0, 'snapOpt0Btn'],
    [15, 'snapOpt15Btn'],
    [25, 'snapOpt25Btn'],
    [40, 'snapOpt40Btn']
  ];

  function areaLabel(code, t) {
    if (code === 'noe') return t.areaNameNoe;
    if (code === 'ooe') return t.areaNameOoe;
    if (code === 'stmk') return t.areaNameStmk;
    return t.areaNameWien;
  }

  const workbench = CalculatorKit.mountCalculatorWorkbench({
    appId: 'at-strom-snap',
    release: typeof RELEASE === 'string' ? RELEASE : '',
    messages,
    matchLanguage,
    detectLanguage,
    stateSchema,
    normalizeState: normalizeStateRuntime,
    parseHashState: () => parseScenarioHash(location.hash),
    isLawReviewDue,
    inputs: [
      {
        id: 'annualKwhInput',
        field: 'annualKwh',
        parse: raw => parseStrictInt(raw, { min: 0, max: MAX_ANNUAL_KWH }),
        formatDisplay: val => String(val),
        formatFocus: val => String(val),
        stepDownId: 'kwhDown',
        stepUpId: 'kwhUp',
        stepDelta: 500,
        stepMin: 0,
        stepMax: MAX_ANNUAL_KWH
      },
      {
        id: 'snapShareInput',
        field: 'snapSharePct',
        parse: raw => parseStrictInt(raw, { min: 0, max: MAX_SNAP_SHARE_PCT }),
        formatDisplay: val => String(val),
        formatFocus: val => String(val),
        stepDownId: 'snapDown',
        stepUpId: 'snapUp',
        stepDelta: 5,
        stepMin: 0,
        stepMax: MAX_SNAP_SHARE_PCT
      },
      {
        id: 'energyUnitInput',
        field: 'energyUnitNetCct',
        parse: raw => parseStrictDecimal2(raw, { min: 0, max: MAX_ENERGY_UNIT_CCT }),
        formatDisplay: (val, { lang }) => formatCentsForInput(val, lang),
        formatFocus: (val, { lang }) => formatCentsForInput(val, lang),
        stepDownId: 'energyUnitDown',
        stepUpId: 'energyUnitUp',
        stepDelta: 50,
        stepMin: 0,
        stepMax: MAX_ENERGY_UNIT_CCT
      },
      {
        id: 'energyBaseInput',
        field: 'energyBaseMonthlyCents',
        parse: raw => parseStrictDecimal2(raw, { min: 0, max: MAX_BASE_MONTHLY_CENTS }),
        formatDisplay: (val, { lang }) => formatCentsForInput(val, lang),
        formatFocus: (val, { lang }) => formatCentsForInput(val, lang),
        stepDownId: 'energyBaseDown',
        stepUpId: 'energyBaseUp',
        stepDelta: 100,
        stepMin: 0,
        stepMax: MAX_BASE_MONTHLY_CENTS
      },
      {
        id: 'gridUsageInput',
        field: 'gridUsageNetCct',
        parse: raw => parseStrictDecimal2(raw, { min: 0, max: MAX_GRID_USAGE_CCT }),
        formatDisplay: (val, { lang }) => formatCentsForInput(val, lang),
        formatFocus: (val, { lang }) => formatCentsForInput(val, lang),
        stepDownId: 'gridUsageDown',
        stepUpId: 'gridUsageUp',
        stepDelta: 50,
        stepMin: 0,
        stepMax: MAX_GRID_USAGE_CCT
      }
    ],
    segmented: [],
    renderView({ state, drafts, hasDraftError, lang, t }) {
      const activeDraftKeys = Object.keys(drafts);
      const matchedPreset = activeDraftKeys.length > 0 ? null : detectMatchingPreset(state);
      for (const [key, btnId] of PRESET_BTN_MAP) {
        const btn = el(btnId);
        if (btn) btn.setAttribute('aria-pressed', String(matchedPreset === key));
      }

      for (const btn of document.querySelectorAll('[data-grid-area]')) {
        btn.setAttribute('aria-pressed', String(btn.dataset.gridArea === state.gridArea));
      }

      const snapClean = !Object.hasOwn(drafts, 'snapSharePct');
      for (const [pct, btnId] of SNAP_OPT_MAP) {
        const btn = el(btnId);
        if (btn) btn.setAttribute('aria-pressed', String(snapClean && state.snapSharePct === pct));
      }

      const previousInvalid = document.querySelector('input[aria-invalid]');
      if (previousInvalid) {
        previousInvalid.removeAttribute('aria-invalid');
        previousInvalid.removeAttribute('aria-describedby');
      }
      const existingErr = el('fieldError');

      const res = evaluateRuntimeWithDrafts(state, drafts);
      const lawBannerEl = el('lawReview');
      if (lawBannerEl) {
        lawBannerEl.hidden = !(
          isLawReviewDue() ||
          Boolean(res?.dateCtx?.staleRuleFallback) ||
          Boolean(res?.dateCtx?.reviewDue)
        );
      }

      const pill = el('statusPill');
      const banner = el('insightBanner');

      if (!res.ok || (hasDraftError && activeDraftKeys.length > 0)) {
        const badInput = res.errorDomId ? el(res.errorDomId) : null;
        const minAttr = badInput?.dataset.min || '0';
        const maxAttr = badInput?.dataset.max || '';
        const errMsg = res.status === 'notApplicable'
          ? t.dateNotApplicableHint
          : (res.errorKind === 'int'
              ? t.invalidIntFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr)
              : (res.errorKind === 'pct'
                  ? t.invalidPctFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr)
                  : (res.errorKind === 'ct2'
                      ? t.invalidCtFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr)
                      : t.invalidEurFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr))));

        if (badInput) {
          const errorNode = existingErr || document.createElement('small');
          errorNode.id = 'fieldError';
          errorNode.className = 'field-error';
          errorNode.setAttribute('role', 'alert');
          errorNode.textContent = errMsg;
          badInput.closest('.field').append(errorNode);
          badInput.setAttribute('aria-invalid', 'true');
          badInput.setAttribute('aria-describedby', errorNode.id);
        } else if (existingErr) {
          existingErr.remove();
        }

        for (const id of DERIVED_OUTPUT_IDS) {
          const node = el(id);
          if (node) node.textContent = '—';
        }
        el('barEnergyFill').style.width = '0%';
        el('barGridFill').style.width = '0%';
        el('barLeviesFill').style.width = '0%';
        el('barVatFill').style.width = '0%';
        pill.dataset.status = 'warn';
        pill.textContent = t.statusPaused;
        banner.dataset.tone = 'warn';
        banner.textContent = errMsg;
        return { actionsAllowed: false, snapshot: null };
      }

      if (existingErr) existingErr.remove();

      const traceNode = el('traceRuleVal');
      if (traceNode && res.snapshot) {
        traceNode.textContent = `${res.snapshot.ruleSetId} · ${res.snapshot.evaluationDate}`;
      }

      const perMo = t.perMonthSuffix;
      const perYr = t.perYearSuffix;

      el('annualTotalOut').textContent = `${fmtEuroCents(res.totalGrossAfterSnapCents, lang)}${perYr}`;
      el('monthlyTotalOut').textContent = `${fmtEuroCents(res.monthlyGrossAfterSnapCents, lang)}${perMo}`;

      if (!res.hasConsumption) {
        pill.dataset.status = 'warn';
        pill.textContent = t.statusZeroKwh;
      } else if (res.snapSavingsGrossCents > 0) {
        pill.dataset.status = 'ok';
        pill.textContent = t.statusSnapActiveFmt.replaceAll('{savings}', fmtSignedEuroCents(res.snapSavingsGrossCents, lang));
      } else if (state.snapSharePct === 0) {
        pill.dataset.status = 'warn';
        pill.textContent = t.statusNoSnap;
      } else {
        pill.dataset.status = 'warn';
        pill.textContent = t.statusSnapZeroRate;
      }

      // 4-part bill breakdown bars (proportion of totalGrossAfterSnapCents)
      const totalBar = Math.max(res.totalGrossAfterSnapCents, 100);
      const barPct = v => (v > 0 ? Math.min(100, Math.max(3, (v / totalBar) * 100)) : 0);

      el('barEnergyFill').style.width = `${barPct(res.energyTotalNetCents).toFixed(1)}%`;
      el('barGridFill').style.width = `${barPct(res.gridTotalAfterSnapNetCents).toFixed(1)}%`;
      el('barLeviesFill').style.width = `${barPct(res.leviesTotalNetCents).toFixed(1)}%`;
      el('barVatFill').style.width = `${barPct(res.vatAfterSnapCents).toFixed(1)}%`;

      el('barEnergyVal').textContent = fmtEuroCents(res.energyTotalNetCents, lang);
      el('barGridVal').textContent = fmtEuroCents(res.gridTotalAfterSnapNetCents, lang);
      el('barLeviesVal').textContent = fmtEuroCents(res.leviesTotalNetCents, lang);
      el('barVatVal').textContent = fmtEuroCents(res.vatAfterSnapCents, lang);

      // 4 KPI cells
      el('snapSavingsOut').textContent = `${fmtEuroCents(res.snapSavingsGrossCents, lang)}${perYr}`;
      el('snapSavingsSub').textContent = res.snapKwh > 0
        ? t.kpiSnapSavingsSubFmt.replaceAll('{snapKwh}', fmtInt(res.snapKwh, lang))
        : t.kpiSnapZeroSub;

      el('snapRateOut').textContent = fmtCtFromCct(res.snapUnitNetCct, lang);
      el('snapRateSub').textContent = t.kpiSnapRateSubFmt.replaceAll('{reg}', fmtCtFromCct(state.gridUsageNetCct, lang));

      if (!res.hasConsumption) {
        el('effUnitOut').textContent = t.kpiEffUnitZeroKwh;
      } else {
        el('effUnitOut').textContent = fmtCtFromCct(res.effectiveGrossUnitCct, lang);
      }
      el('effUnitSub').textContent = t.kpiEffUnitSubFmt.replaceAll('{noSnap}', fmtEuroCents(res.totalGrossNoSnapCents, lang));

      el('noSnapTotalOut').textContent = fmtEuroCents(res.totalGrossNoSnapCents, lang);
      el('noSnapSub').textContent = t.kpiNoSnapSubFmt.replaceAll('{mo}', fmtEuroCents(res.monthlyGrossNoSnapCents, lang));

      if (!res.hasConsumption) {
        banner.dataset.tone = 'warn';
        banner.textContent = t.insightZeroKwhFmt;
      } else if (res.snapSavingsGrossCents > 0) {
        banner.dataset.tone = 'ok';
        banner.textContent = t.insightSnapActiveFmt
          .replaceAll('{pct}', String(state.snapSharePct))
          .replaceAll('{snapKwh}', fmtInt(res.snapKwh, lang))
          .replaceAll('{area}', areaLabel(state.gridArea, t))
          .replaceAll('{snapRate}', fmtCtFromCct(res.snapUnitNetCct, lang))
          .replaceAll('{savings}', fmtEuroCents(res.snapSavingsGrossCents, lang))
          .replaceAll('{netSavings}', fmtEuroCents(res.snapSavingsNetCents, lang));
      } else if (state.snapSharePct === 0) {
        banner.dataset.tone = 'warn';
        banner.textContent = t.insightNoSnapFmt
          .replaceAll('{noSnap}', fmtEuroCents(res.totalGrossNoSnapCents, lang));
      } else {
        banner.dataset.tone = 'warn';
        banner.textContent = t.insightSnapZeroRateFmt
          .replaceAll('{pct}', String(state.snapSharePct))
          .replaceAll('{snapKwh}', fmtInt(res.snapKwh, lang))
          .replaceAll('{noSnap}', fmtEuroCents(res.totalGrossNoSnapCents, lang));
      }

      return res;
    },
    buildSharePayload({ evalResult: res, state, lang, t, includePrivateScenario, isShareAction }) {
      const isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol);
      const baseUrl = isHttp ? location.origin + location.pathname : '';

      // Default-deny Share privacy: omit personal usage & tariff rates unless explicitly opted in
      if (isShareAction && !includePrivateScenario) {
        const pubText = t.sharePublicText;
        const copyText = baseUrl ? `${pubText}\n${baseUrl}` : pubText;
        return {
          title: document.title,
          text: pubText,
          url: baseUrl,
          copyText,
          copiedMessage: t.shareCopied
        };
      }

      const effDisplay = res.hasConsumption ? fmtCtFromCct(res.effectiveGrossUnitCct, lang) : t.kpiEffUnitZeroKwh;
      const summary = t.summaryTemplate
        .replaceAll('{kwh}', fmtInt(state.annualKwh, lang))
        .replaceAll('{area}', areaLabel(state.gridArea, t))
        .replaceAll('{snapPct}', String(state.snapSharePct))
        .replaceAll('{total}', fmtEuroCents(res.totalGrossAfterSnapCents, lang))
        .replaceAll('{monthly}', fmtEuroCents(res.monthlyGrossAfterSnapCents, lang))
        .replaceAll('{effUnit}', effDisplay)
        .replaceAll('{energy}', fmtEuroCents(res.energyTotalNetCents, lang))
        .replaceAll('{grid}', fmtEuroCents(res.gridTotalAfterSnapNetCents, lang))
        .replaceAll('{levies}', fmtEuroCents(res.leviesTotalNetCents, lang))
        .replaceAll('{vat}', fmtEuroCents(res.vatAfterSnapCents, lang))
        .replaceAll('{savings}', fmtEuroCents(res.snapSavingsGrossCents, lang))
        .replaceAll('{noSnap}', fmtEuroCents(res.totalGrossNoSnapCents, lang));

      const shareUrl = isHttp && includePrivateScenario ? baseUrl + encodeScenarioHash(state) : '';
      const bodyWithDisclaimer = `${summary}\n${t.disclaimerShort}`;
      const copyText = shareUrl ? `${bodyWithDisclaimer}\n${shareUrl}` : bodyWithDisclaimer;

      return {
        title: document.title,
        text: bodyWithDisclaimer,
        url: shareUrl,
        copyText,
        copiedMessage: shareUrl ? t.copiedSuccess : t.copied
      };
    },
    buildCsvRows({ evalResult: res, state, t }) {
      const rows = [
        [{ kind: 'text', value: t.csvColItem }, { kind: 'text', value: t.csvColValue }, { kind: 'text', value: t.csvColUnit }],
        [{ kind: 'text', value: t.csvRowKwh }, { kind: 'validated-number', minor: BigInt(state.annualKwh), digits: 0 }, { kind: 'text', value: t.csvUnitKwhYr }],
        [{ kind: 'text', value: t.csvRowArea }, { kind: 'text', value: areaLabel(state.gridArea, t) }, { kind: 'text', value: t.csvUnitArea }],
        [{ kind: 'text', value: t.csvRowEnergyUnit }, { kind: 'validated-number', minor: BigInt(state.energyUnitNetCct), digits: 2 }, { kind: 'text', value: t.csvUnitCtNet }],
        [{ kind: 'text', value: t.csvRowEnergyBase }, { kind: 'validated-number', minor: BigInt(res.energyBaseAnnualNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowGridUsage }, { kind: 'validated-number', minor: BigInt(state.gridUsageNetCct), digits: 2 }, { kind: 'text', value: t.csvUnitCtNet }],
        [{ kind: 'text', value: t.csvRowSnapRate }, { kind: 'validated-number', minor: BigInt(res.snapUnitNetCct), digits: 2 }, { kind: 'text', value: t.csvUnitCtNet }],
        [{ kind: 'text', value: t.csvRowSnapShare }, { kind: 'validated-number', minor: BigInt(state.snapSharePct), digits: 0 }, { kind: 'text', value: t.csvUnitPct }],
        [{ kind: 'text', value: t.csvRowSnapKwh }, { kind: 'validated-number', minor: BigInt(res.snapKwh), digits: 0 }, { kind: 'text', value: t.csvUnitKwhYr }],
        [{ kind: 'text', value: t.csvRowEnergyTotal }, { kind: 'validated-number', minor: BigInt(res.energyTotalNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowGridUsageAfter }, { kind: 'validated-number', minor: BigInt(res.gridUsageAfterSnapNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowGridLoss }, { kind: 'validated-number', minor: BigInt(res.gridLossNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowGridFixed }, { kind: 'validated-number', minor: BigInt(res.gridFixedNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowGridTotal }, { kind: 'validated-number', minor: BigInt(res.gridTotalAfterSnapNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowLeviesTotal }, { kind: 'validated-number', minor: BigInt(res.leviesTotalNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowNetTotal }, { kind: 'validated-number', minor: BigInt(res.totalNetAfterSnapCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowVat }, { kind: 'validated-number', minor: BigInt(res.vatAfterSnapCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowGrossTotal }, { kind: 'validated-number', minor: BigInt(res.totalGrossAfterSnapCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowMonthlyGross }, { kind: 'validated-number', minor: BigInt(res.monthlyGrossAfterSnapCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowGrossNoSnap }, { kind: 'validated-number', minor: BigInt(res.totalGrossNoSnapCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowSnapSavingsNet }, { kind: 'validated-number', minor: BigInt(res.snapSavingsNetCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowSnapSavingsGross }, { kind: 'validated-number', minor: BigInt(res.snapSavingsGrossCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }]
      ];
      if (res.hasConsumption) {
        rows.push([
          { kind: 'text', value: t.csvRowEffUnit },
          { kind: 'validated-number', minor: BigInt(res.effectiveGrossUnitCct), digits: 2 },
          { kind: 'text', value: t.csvUnitCtGross }
        ]);
      } else {
        rows.push([
          { kind: 'text', value: t.csvRowEffUnit },
          { kind: 'text', value: t.kpiEffUnitZeroKwh },
          { kind: 'text', value: t.csvUnitCtGross }
        ]);
      }
      return rows;
    }
  });

  // Wire household presets
  for (const [key, btnId] of PRESET_BTN_MAP) {
    const btn = el(btnId);
    if (!btn) continue;
    btn.onclick = () => {
      const preset = PRESET_SCENARIOS[key];
      if (!preset) return;
      workbench.applyExternalState(
        { ...preset },
        { persist: true, pushToHistory: true, historyLabel: `preset-${key}` }
      );
    };
  }

  // Wire regional grid area buttons: switches gridArea AND auto-fills official 2026 SNE-V gridUsageNetCct
  for (const btn of document.querySelectorAll('[data-grid-area]')) {
    btn.onclick = () => {
      const area = btn.dataset.gridArea;
      if (!GRID_AREAS.includes(area)) return;
      const cur = workbench.getState();
      workbench.applyExternalState(
        { ...cur, gridArea: area, gridUsageNetCct: GRID_AREA_DEFAULTS[area] },
        { persist: true, pushToHistory: true, historyLabel: `grid-area-${area}` }
      );
    };
  }

  // Wire SNAP midday share quick-select buttons
  for (const [pct, btnId] of SNAP_OPT_MAP) {
    const btn = el(btnId);
    if (!btn) continue;
    btn.onclick = () => {
      const cur = workbench.getState();
      workbench.applyExternalState(
        { ...cur, snapSharePct: pct },
        { persist: true, pushToHistory: true, historyLabel: `snap-share-${pct}` }
      );
    };
  }

  globalThis.webAppCanReload = () => Object.keys(workbench.getDrafts()).length === 0;
}

if (typeof module !== 'undefined') {
  module.exports = snapCalcMod;
}
})();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  function getFields() {
    var form = document.querySelector('main form') || document.querySelector('form') || document.querySelector('main') || document.body;
    if (!form) return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = v.closest('.kpi, .kpi-card, .metric, div');
      var lblEl = card ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1) {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = /^https?:$/.test(location.protocol);
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = document.documentElement.lang || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn) return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      btn.disabled = !!copyBtn.disabled;
      new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
        .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (navigator.share) {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      area.focus();
      area.select();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initShareResult, 0); });
  else setTimeout(initShareResult, 0);
})();
