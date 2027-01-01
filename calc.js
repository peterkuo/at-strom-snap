'use strict';

// Single-source-of-truth adapter delegating all Austria 2027 (plus historical 2026) Electricity Bill + E-Control SNAP 20%
// Summer Midday Grid Usage Fee Discount (Apr 1 – Sep 30, [10:00, 16:00)) calculations to calculator-kit + descriptor.
const AtStromSnapCalc = (() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const CK = isNodeCjs
  ? require('./calc-kit.js')
  : (typeof CalculatorKit !== 'undefined' ? CalculatorKit : null);
const DESCRIPTOR = isNodeCjs
  ? require('./calc-descriptor.js')
  : (typeof CalculatorDescriptor !== 'undefined' ? CalculatorDescriptor : null);

if (!CK || !DESCRIPTOR) {
  throw new Error('CalculatorKit runtime and CalculatorDescriptor must be loaded before calc.js');
}

const kitEngine = CK.createCalculatorEngine(DESCRIPTOR);
const AT_PARAMS = DESCRIPTOR.params.at2027;
const ACTIVE_RULESET = DESCRIPTOR.ruleSets.find(r => r.id === 'at-strom-snap-2027')
  || DESCRIPTOR.ruleSets[DESCRIPTOR.ruleSets.length - 1];

const LAW_META = Object.freeze({
  region: 'AT',
  taxYear: Number(DESCRIPTOR.LAW_META.taxYear),
  effectiveFrom: DESCRIPTOR.LAW_META.effectiveFrom,
  reviewDue: DESCRIPTOR.LAW_META.reviewDue,
  authority: DESCRIPTOR.LAW_META.authority,
  officialUrl: DESCRIPTOR.LAW_META.officialUrl
});

function isLawReviewDue(now = new Date()) {
  const day = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  return day >= Number(LAW_META.reviewDue.replaceAll('-', ''));
}

const GRID_AREAS = Object.freeze(['wien', 'noe', 'ooe', 'stmk']);
const GRID_AREA_DEFAULTS = Object.freeze({
  wien: Number(AT_PARAMS.gridAreaTable.wien.defaultGridUsageCct),
  noe: Number(AT_PARAMS.gridAreaTable.noe.defaultGridUsageCct),
  ooe: Number(AT_PARAMS.gridAreaTable.ooe.defaultGridUsageCct),
  stmk: Number(AT_PARAMS.gridAreaTable.stmk.defaultGridUsageCct)
});

const MAX_ANNUAL_KWH = Number(AT_PARAMS.maxAnnualKwh);
const MAX_ENERGY_UNIT_CCT = Number(AT_PARAMS.maxEnergyUnitCct);
const MAX_BASE_MONTHLY_CENTS = Number(AT_PARAMS.maxBaseMonthlyCents);
const MAX_GRID_USAGE_CCT = Number(AT_PARAMS.maxGridUsageCct);
const MAX_SNAP_SHARE_PCT = Number(AT_PARAMS.maxSnapSharePct);

const DEFAULT_STATE = Object.freeze({
  annualKwh: 3500,
  gridArea: 'wien',
  energyUnitNetCct: 1450,
  energyBaseMonthlyCents: 400,
  gridUsageNetCct: 658,
  snapSharePct: 15
});

const PRESET_SCENARIOS = Object.freeze({
  wienApt2000: Object.freeze({
    annualKwh: 2000,
    gridArea: 'wien',
    energyUnitNetCct: 1450,
    energyBaseMonthlyCents: 400,
    gridUsageNetCct: 658,
    snapSharePct: 15
  }),
  wienFamily3500: Object.freeze({
    annualKwh: 3500,
    gridArea: 'wien',
    energyUnitNetCct: 1450,
    energyBaseMonthlyCents: 400,
    gridUsageNetCct: 658,
    snapSharePct: 15
  }),
  noeSmart5000: Object.freeze({
    annualKwh: 5000,
    gridArea: 'noe',
    energyUnitNetCct: 1450,
    energyBaseMonthlyCents: 400,
    gridUsageNetCct: 752,
    snapSharePct: 25
  }),
  stmkEvHp8500: Object.freeze({
    annualKwh: 8500,
    gridArea: 'stmk',
    energyUnitNetCct: 1390,
    energyBaseMonthlyCents: 400,
    gridUsageNetCct: 829,
    snapSharePct: 40
  })
});

// Statutory E-Control SNAP window (SNE-T-V 2027 § 2(1) Z 5 / SNE-G-V § 7(3) / SNE-V 2018-Novelle 2026 § 2(1) Z 9):
// 1 April through 30 September (months 4..9), daily [10:00, 16:00) local Europe/Vienna time
// (10:00 inclusive, 16:00 exclusive — 24 quarter-hours 10:00–10:15 through 15:45–16:00).
function isInSnapWindow(month, hour, minute = 0) {
  if (!Number.isInteger(month) || month < 1 || month > 12) return false;
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) return false;
  if (!Number.isInteger(minute) || minute < 0 || minute > 59) return false;
  if (month < 4 || month > 9) return false;
  const totalMinutes = hour * 60 + minute;
  return totalMinutes >= 10 * 60 && totalMinutes < 16 * 60;
}

function fmtEuro(n, lang = 'de') {
  const num = Number(n) || 0;
  const roundedMag = Math.round(Math.abs(num) * 100);
  const neg = num < 0 && roundedMag > 0 ? '−' : '';
  const absEur = roundedMag / 100;
  const formatted = new Intl.NumberFormat(lang === 'de' ? 'de-AT' : 'en-IE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(absEur);
  return lang === 'de' ? `${neg}${formatted}\u00A0€` : `${neg}€${formatted}`;
}

function fmtSignedEuro(n, lang = 'de') {
  const num = Number(n) || 0;
  const roundedMag = Math.round(Math.abs(num) * 100);
  const sign = roundedMag === 0 ? '' : (num > 0 ? '+' : '−');
  const absEur = roundedMag / 100;
  const formatted = new Intl.NumberFormat(lang === 'de' ? 'de-AT' : 'en-IE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(absEur);
  return lang === 'de' ? `${sign}${formatted}\u00A0€` : `${sign}€${formatted}`;
}

function fmtEuroCents(cents, lang = 'de') {
  return fmtEuro(Number(cents) / 100, lang);
}

function fmtSignedEuroCents(cents, lang = 'de') {
  return fmtSignedEuro(Number(cents) / 100, lang);
}

function fmtCtFromCct(cct, lang = 'de') {
  const n = Math.round(Number(cct) || 0);
  const neg = n < 0 ? '−' : '';
  const abs = Math.abs(n);
  const sep = lang === 'de' ? ',' : '.';
  const whole = Math.floor(abs / 100);
  const frac = String(abs % 100).padStart(2, '0');
  return `${neg}${whole}${sep}${frac}\u00A0ct/kWh`;
}

function fmtInt(n, lang = 'de') {
  return new Intl.NumberFormat(lang === 'de' ? 'de-AT' : 'en-IE', {
    maximumFractionDigits: 0
  }).format(Math.round(Number(n) || 0));
}

function formatCentsForInput(cents, lang = 'de') {
  const sep = lang === 'de' ? ',' : '.';
  return CK.formatMinorToDecimalString(BigInt(Math.round(Number(cents) || 0)), 2, sep);
}

function parseStrictInt(raw, { min = 0, max = MAX_ANNUAL_KWH } = {}) {
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits: 0,
    decimal: ',',
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(min),
    max: BigInt(max)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function parseStrictDecimal2(raw, { min = 0, max = MAX_ENERGY_UNIT_CCT } = {}) {
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  if (trimmed.includes(',') && trimmed.includes('.')) {
    return { ok: false, status: 'invalid', reason: 'mixed-separators', value: null };
  }
  const decimal = trimmed.includes('.') ? '.' : ',';
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits: 2,
    decimal,
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(min),
    max: BigInt(max)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function clampInt(val, min, max, fallback) {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, Math.round(val)));
}

function normalizeStateRuntime(raw) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  const area = GRID_AREAS.includes(obj.gridArea) ? obj.gridArea : DEFAULT_STATE.gridArea;
  return {
    annualKwh: clampInt(obj.annualKwh, 0, MAX_ANNUAL_KWH, DEFAULT_STATE.annualKwh),
    gridArea: area,
    energyUnitNetCct: clampInt(obj.energyUnitNetCct, 0, MAX_ENERGY_UNIT_CCT, DEFAULT_STATE.energyUnitNetCct),
    energyBaseMonthlyCents: clampInt(obj.energyBaseMonthlyCents, 0, MAX_BASE_MONTHLY_CENTS, DEFAULT_STATE.energyBaseMonthlyCents),
    gridUsageNetCct: clampInt(obj.gridUsageNetCct, 0, MAX_GRID_USAGE_CCT, GRID_AREA_DEFAULTS[area]),
    snapSharePct: clampInt(obj.snapSharePct, 0, MAX_SNAP_SHARE_PCT, DEFAULT_STATE.snapSharePct)
  };
}

function detectMatchingPreset(st) {
  if (!st || typeof st !== 'object') return null;
  for (const [key, p] of Object.entries(PRESET_SCENARIOS)) {
    if (
      st.annualKwh === p.annualKwh &&
      st.gridArea === p.gridArea &&
      st.energyUnitNetCct === p.energyUnitNetCct &&
      st.energyBaseMonthlyCents === p.energyBaseMonthlyCents &&
      st.gridUsageNetCct === p.gridUsageNetCct &&
      st.snapSharePct === p.snapSharePct
    ) {
      return key;
    }
  }
  return null;
}

function encodeScenarioHash(cleanState) {
  const s = normalizeStateRuntime(cleanState);
  const p = new URLSearchParams({
    kwh: String(s.annualKwh),
    ga: s.gridArea,
    en: String(s.energyUnitNetCct),
    eb: String(s.energyBaseMonthlyCents),
    gr: String(s.gridUsageNetCct),
    sn: String(s.snapSharePct)
  });
  return '#' + p.toString();
}

function parseScenarioHash(hashStr) {
  if (typeof hashStr !== 'string' || hashStr.length < 2) return null;
  try {
    const raw = hashStr.startsWith('#') ? hashStr.slice(1) : hashStr;
    const p = new URLSearchParams(raw);
    if (!p.has('kwh') && !p.has('ga') && !p.has('sn')) return null;

    const ga = p.get('ga') ?? DEFAULT_STATE.gridArea;
    if (!GRID_AREAS.includes(ga)) return null;

    const parseBoundedInt = (key, min, max, fallback) => {
      if (!p.has(key)) return fallback;
      const v = p.get(key);
      if (!/^\d+$/.test(v)) return null;
      const n = Number(v);
      if (!Number.isSafeInteger(n) || n < min || n > max) return null;
      return n;
    };

    const kwh = parseBoundedInt('kwh', 0, MAX_ANNUAL_KWH, DEFAULT_STATE.annualKwh);
    const en = parseBoundedInt('en', 0, MAX_ENERGY_UNIT_CCT, DEFAULT_STATE.energyUnitNetCct);
    const eb = parseBoundedInt('eb', 0, MAX_BASE_MONTHLY_CENTS, DEFAULT_STATE.energyBaseMonthlyCents);
    const gr = parseBoundedInt('gr', 0, MAX_GRID_USAGE_CCT, GRID_AREA_DEFAULTS[ga]);
    const sn = parseBoundedInt('sn', 0, MAX_SNAP_SHARE_PCT, DEFAULT_STATE.snapSharePct);

    if ([kwh, en, eb, gr, sn].some(x => x === null)) return null;

    return normalizeStateRuntime({
      annualKwh: kwh,
      gridArea: ga,
      energyUnitNetCct: en,
      energyBaseMonthlyCents: eb,
      gridUsageNetCct: gr,
      snapSharePct: sn
    });
  } catch {
    return null;
  }
}

const RUNTIME_FIELD_SPECS = Object.freeze([
  { stateKey: 'annualKwh', descKey: 'annualKwh', domId: 'annualKwhInput', kind: 'int', min: 0, max: MAX_ANNUAL_KWH },
  { stateKey: 'energyUnitNetCct', descKey: 'energyUnitNetCt', domId: 'energyUnitInput', kind: 'ct2', min: 0, max: MAX_ENERGY_UNIT_CCT },
  { stateKey: 'energyBaseMonthlyCents', descKey: 'energyBaseMonthlyEur', domId: 'energyBaseInput', kind: 'eur2', min: 0, max: MAX_BASE_MONTHLY_CENTS },
  { stateKey: 'gridUsageNetCct', descKey: 'gridUsageNetCt', domId: 'gridUsageInput', kind: 'ct2', min: 0, max: MAX_GRID_USAGE_CCT },
  { stateKey: 'snapSharePct', descKey: 'snapSharePct', domId: 'snapShareInput', kind: 'pct', min: 0, max: MAX_SNAP_SHARE_PCT }
]);

function projectSnapshotToResult(cleanState, snapshot, dateCtx) {
  const out = snapshot.outputs;
  const intOut = k => CK.toSafeIntegerOrThrow(out[k]);
  return {
    ok: true,
    status: 'ok',
    actionsAllowed: true,
    state: cleanState,
    snapshot,
    dateCtx,
    snapKwh: intOut('snapKwh'),
    regularKwh: intOut('regularKwh'),
    snapUnitNetCct: intOut('snapUnitNetCct'),
    gridLossNetMct: intOut('gridLossNetMct'),
    energyWorkNetCents: intOut('energyWorkNetCents'),
    energyBaseAnnualNetCents: intOut('energyBaseAnnualNetCents'),
    energyTotalNetCents: intOut('energyTotalNetCents'),
    gridUsageNoSnapNetCents: intOut('gridUsageNoSnapNetCents'),
    snapSavingsNetCents: intOut('snapSavingsNetCents'),
    gridUsageAfterSnapNetCents: intOut('gridUsageAfterSnapNetCents'),
    gridLossNetCents: intOut('gridLossNetCents'),
    gridFixedNetCents: intOut('gridFixedNetCents'),
    gridTotalNoSnapNetCents: intOut('gridTotalNoSnapNetCents'),
    gridTotalAfterSnapNetCents: intOut('gridTotalAfterSnapNetCents'),
    leviesTotalNetCents: intOut('leviesTotalNetCents'),
    totalNetNoSnapCents: intOut('totalNetNoSnapCents'),
    totalNetAfterSnapCents: intOut('totalNetAfterSnapCents'),
    vatNoSnapCents: intOut('vatNoSnapCents'),
    vatAfterSnapCents: intOut('vatAfterSnapCents'),
    totalGrossNoSnapCents: intOut('totalGrossNoSnapCents'),
    totalGrossAfterSnapCents: intOut('totalGrossAfterSnapCents'),
    monthlyGrossNoSnapCents: intOut('monthlyGrossNoSnapCents'),
    monthlyGrossAfterSnapCents: intOut('monthlyGrossAfterSnapCents'),
    snapSavingsGrossCents: intOut('snapSavingsGrossCents'),
    hasConsumption: Boolean(out.hasConsumption),
    effectiveGrossUnitCct: intOut('effectiveGrossUnitCct')
  };
}

function evaluateRuntimeWithDrafts(state = DEFAULT_STATE, drafts = {}, options = {}) {
  const now = options.now instanceof Date ? options.now : new Date();
  const dateCtx = CK.resolveUiEvaluationDate(DESCRIPTOR, options.evaluationDate, now);
  if (dateCtx.status === 'notApplicable') {
    return {
      ok: false,
      status: 'notApplicable',
      errorDomId: null,
      errorKind: 'date',
      reason: dateCtx.reason,
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }

  const gridArea = GRID_AREAS.includes(state.gridArea) ? state.gridArea : DEFAULT_STATE.gridArea;
  const cleanRuntime = { ...normalizeStateRuntime(state), gridArea };

  for (const fSpec of RUNTIME_FIELD_SPECS) {
    if (Object.hasOwn(drafts, fSpec.stateKey)) {
      const rawDraft = drafts[fSpec.stateKey] === '__BAD_INPUT__' ? '' : String(drafts[fSpec.stateKey]);
      const parsed = (fSpec.kind === 'int' || fSpec.kind === 'pct')
        ? parseStrictInt(rawDraft, { min: fSpec.min, max: fSpec.max })
        : parseStrictDecimal2(rawDraft, { min: fSpec.min, max: fSpec.max });
      if (!parsed.ok) {
        return {
          ok: false,
          status: parsed.status,
          errorDomId: fSpec.domId,
          errorKind: fSpec.kind,
          reason: parsed.reason,
          actionsAllowed: false,
          snapshot: null,
          dateCtx
        };
      }
      cleanRuntime[fSpec.stateKey] = parsed.value;
    }
  }

  const engineInputs = {
    annualKwh: String(cleanRuntime.annualKwh),
    gridArea: cleanRuntime.gridArea,
    energyUnitNetCt: CK.formatMinorToDecimalString(BigInt(cleanRuntime.energyUnitNetCct), 2, ','),
    energyBaseMonthlyEur: CK.formatMinorToDecimalString(BigInt(cleanRuntime.energyBaseMonthlyCents), 2, ','),
    gridUsageNetCt: CK.formatMinorToDecimalString(BigInt(cleanRuntime.gridUsageNetCct), 2, ','),
    snapSharePct: String(cleanRuntime.snapSharePct)
  };

  const evalRes = kitEngine.evaluate(engineInputs, {
    evaluationDate: dateCtx.evaluationDate,
    now
  });
  if (!evalRes.actionsAllowed || !evalRes.snapshot) {
    return {
      ok: false,
      status: evalRes.status,
      errorDomId: null,
      errorKind: 'engine',
      reason: evalRes.reason,
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }
  return projectSnapshotToResult(cleanRuntime, evalRes.snapshot, dateCtx);
}

function computeAustriaStromSnap(input = {}, options = {}) {
  const src = input && typeof input === 'object' ? input : {};
  const gridArea = src.gridArea !== undefined ? src.gridArea : DEFAULT_STATE.gridArea;
  if (!GRID_AREAS.includes(gridArea)) {
    return { ok: false, status: 'invalid', errorField: 'gridArea', actionsAllowed: false, snapshot: null };
  }

  const runtimePatch = {
    ...DEFAULT_STATE,
    gridArea,
    gridUsageNetCct: GRID_AREA_DEFAULTS[gridArea]
  };
  for (const fSpec of RUNTIME_FIELD_SPECS) {
    const hasDesc = Object.hasOwn(src, fSpec.descKey) && fSpec.descKey !== fSpec.stateKey;
    const rawVal = hasDesc ? src[fSpec.descKey] : src[fSpec.stateKey];
    if (rawVal === undefined) continue;

    if (typeof rawVal === 'string') {
      const parsed = (fSpec.kind === 'int' || fSpec.kind === 'pct')
        ? parseStrictInt(rawVal, { min: fSpec.min, max: fSpec.max })
        : parseStrictDecimal2(rawVal, { min: fSpec.min, max: fSpec.max });
      if (!parsed.ok) {
        return { ok: false, status: parsed.status, errorField: fSpec.descKey, reason: parsed.reason, actionsAllowed: false, snapshot: null };
      }
      runtimePatch[fSpec.stateKey] = parsed.value;
    } else if (typeof rawVal === 'number') {
      if (!Number.isSafeInteger(rawVal) || rawVal < fSpec.min || rawVal > fSpec.max) {
        return { ok: false, status: 'outOfRange', errorField: fSpec.stateKey, actionsAllowed: false, snapshot: null };
      }
      runtimePatch[fSpec.stateKey] = rawVal;
    } else {
      return { ok: false, status: 'invalid', errorField: fSpec.stateKey, actionsAllowed: false, snapshot: null };
    }
  }

  const hasExplicitDateOrClock = src.evaluationDate !== undefined || options.evaluationDate !== undefined || options.now !== undefined;
  return evaluateRuntimeWithDrafts(runtimePatch, {}, {
    evaluationDate: src.evaluationDate ?? options.evaluationDate ?? (hasExplicitDateOrClock ? undefined : ACTIVE_RULESET.from),
    now: options.now
  });
}

return Object.freeze({
  LAW_META,
  isLawReviewDue,
  isInSnapWindow,
  GRID_AREAS,
  GRID_AREA_DEFAULTS,
  MAX_ANNUAL_KWH,
  MAX_ENERGY_UNIT_CCT,
  MAX_BASE_MONTHLY_CENTS,
  MAX_GRID_USAGE_CCT,
  MAX_SNAP_SHARE_PCT,
  DEFAULT_STATE,
  PRESET_SCENARIOS,
  fmtEuro,
  fmtSignedEuro,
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
  evaluateRuntimeWithDrafts,
  computeAustriaStromSnap
});
})();

if (typeof module !== 'undefined') {
  module.exports = AtStromSnapCalc;
}
