#!/usr/bin/env node
/**
 * 1. 裁剪 MyCheckinsPage 中误混入的 ECharts 代码
 * 2. 拆分子组件到 src/components/my-checkins/
 * 3. 全库应用 rename-map 语义化
 * 4. 移除 @ts-nocheck
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const RENAME_MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/rename-map.json'), 'utf8'));

// 额外语义化映射（my-checkins 专用）
const EXTRA_RENAMES = {
  Bm: 'MoodFilterBar',
  Sh: 'PrivacySettingsIcon',
  Ch: 'PlaceManageIcon',
  dh: 'buildCalendarDays',
  gh: 'resolveTimelineYear',
  _h: 'resolveRecordCover',
  vh: 'resolveReviewBackground',
};

const MY_CHECKINS_COMPONENTS = [
  { file: 'helpers.ts', start: /^  function dh\(/, end: /^  function _Component76\(/, export: 'buildCalendarDays' },
  { file: 'LifeInsightSheet.tsx', start: /^  function _Component76\(/, end: /^  function _Component75\(/, export: 'LifeInsightSheet' },
  { file: 'MonthReplayPanel.tsx', start: /^  function _Component75\(/, end: /^  function _Component74\(/, export: 'MonthReplayPanel' },
  { file: 'CheckinRewardOverlay.tsx', start: /^  function _Component74\(/, end: /^  function _Component73\(/, export: 'CheckinRewardOverlay' },
  { file: 'CheckinFilterSheet.tsx', start: /^  function _Component73\(/, end: /^  function gh\(/, export: 'CheckinFilterSheet' },
  { file: 'helpers.ts', append: true, start: /^  function gh\(/, end: /^  function _Component77\(/, exports: ['resolveTimelineYear', 'resolveRecordCover', 'resolveReviewBackground'] },
  { file: 'LifeInsightIcon.tsx', start: /^  function _Component77\(/, end: /^  function _Component72\(/, export: 'LifeInsightIcon' },
  { file: 'FeatureTypeIcon.tsx', start: /^  function _Component72\(/, end: /^  function _Component70\(/, export: 'FeatureTypeIcon' },
  { file: 'ChevronBackIcon.tsx', start: /^  function _Component70\(/, end: /^  function Sh\(/, export: 'ChevronBackIcon' },
  { file: 'NavMenuIcons.tsx', start: /^  function Sh\(/, end: /^  function Th\(/, exports: ['PrivacySettingsIcon', 'PlaceManageIcon', 'FilterLinesIcon'] },
];

function applyRenames(source, extra = {}) {
  const map = { ...RENAME_MAP, ...extra };
  let out = source;
  const keys = Object.keys(map).sort((a, b) => b.length - a.length);
  for (const from of keys) {
    const to = map[from];
    const re = new RegExp(`\\b${from.replace(/\$/g, '\\$')}\\b`, 'g');
    out = out.replace(re, to);
  }
  return out;
}

function walk(dir, fn) {
  if (!fs.existsSync(dir)) return;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, fn);
    else fn(p);
  }
}

function extractBetween(lines, startRe, endRe) {
  let start = -1;
  let end = lines.length;
  for (let i = 0; i < lines.length; i++) {
    if (start < 0 && startRe.test(lines[i])) start = i;
    else if (start >= 0 && endRe.test(lines[i])) {
      end = i;
      break;
    }
  }
  if (start < 0) throw new Error(`Start not found: ${startRe}`);
  return { start, end, body: lines.slice(start, end) };
}

function renameComponent71(body) {
  return body.map((line) => line.replace(/^  function _Component71\(/, '  function FilterLinesIcon('));
}

function splitMyCheckins() {
  const pagePath = path.join(ROOT, 'src/pages/MyCheckinsPage.tsx');
  const raw = fs.readFileSync(pagePath, 'utf8');
  const lines = raw.split('\n');

  const pageEnd = lines.findIndex((l) => /^  function Th\(/.test(l));
  if (pageEnd < 0) throw new Error('ECharts boundary (function Th) not found');

  const depsEnd = lines.findIndex((l) => /^  function MyCheckinsPage\(/.test(l));
  const depsLines = lines.slice(4, depsEnd); // inside register, before MyCheckinsPage

  const pageStart = depsEnd;
  const pageOnlyEnd = lines.findIndex((l) => /^  function dh\(/.test(l));

  const outDir = path.join(ROOT, 'src/components/my-checkins');
  fs.mkdirSync(outDir, { recursive: true });

  const extracted = new Map();

  for (const spec of MY_CHECKINS_COMPONENTS) {
    const { start, end, body } = extractBetween(lines, spec.start, spec.end);
    let chunk = spec.file === 'NavMenuIcons.tsx' ? renameComponent71(body) : body;
    if (extracted.has(spec.file) && spec.append) {
      extracted.set(spec.file, [...extracted.get(spec.file), '', ...chunk]);
    } else {
      extracted.set(spec.file, chunk);
    }
  }

  const componentImports = [];
  const componentNames = [];

  for (const [file, bodyLines] of extracted) {
    const body = applyRenames(bodyLines.join('\n'), EXTRA_RENAMES);
    const isTsx = file.endsWith('.tsx');
    const relTypes = `import type { LegacyAppNamespace } from '../../types/legacy-app';\n`;
    const header = isTsx
      ? `${relTypes}import type { ReactNode } from 'react';\n\nexport function register${path.basename(file, path.extname(file)).replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase())}(APP: LegacyAppNamespace) {\n  const v = APP.v;\n`
      : `${relTypes}\nexport function registerMyCheckinsHelpers(APP: LegacyAppNamespace) {\n`;

  let footer = '}\n';
    const exports = [];
    if (file === 'helpers.ts') {
      footer = `  return { buildCalendarDays, resolveTimelineYear, resolveRecordCover, resolveReviewBackground };\n}\n`;
    } else if (file === 'NavMenuIcons.tsx') {
      footer = `  return { PrivacySettingsIcon, PlaceManageIcon, FilterLinesIcon };\n}\n`;
      exports.push('PrivacySettingsIcon', 'PlaceManageIcon', 'FilterLinesIcon');
    } else {
      const name = MY_CHECKINS_COMPONENTS.find((c) => c.file === file)?.export
        || MY_CHECKINS_COMPONENTS.find((c) => c.file === file)?.exports?.[0];
      if (name) {
        footer = `  return { ${name} };\n}\n`;
        componentNames.push(name);
      }
    }

    // inject cross-component refs for LifeInsightSheet
    let extraDeps = '';
    if (file === 'LifeInsightSheet.tsx') {
      extraDeps = '  const LifeInsightIcon = APP.LifeInsightIcon;\n';
    }
    if (file === 'MonthReplayPanel.tsx') {
      extraDeps = '  const resolveReviewBackground = APP.resolveReviewBackground;\n  const resolveRecordCover = APP.resolveRecordCover;\n';
    }
    if (file === 'CheckinFilterSheet.tsx') {
      extraDeps = '  const CitySearchIcon = APP.CitySearchIcon;\n  const ah = APP.ah;\n  const oh = APP.oh;\n  const rh = APP.rh;\n';
    }

    const full = applyRenames(
      `${header}${extraDeps}${body}\n${footer}`,
      EXTRA_RENAMES,
    ).replace(/\b_Component77\b/g, 'LifeInsightIcon')
      .replace(/\b_Component78\b/g, 'CitySearchIcon');

    fs.writeFileSync(path.join(outDir, file), full);

    const registerName = file.replace(/\.\w+$/, '').replace(/-(\w)/g, (_, c) => c.toUpperCase());
    componentImports.push(`import { register${registerName.charAt(0).toUpperCase() + registerName.slice(1)} } from '../components/my-checkins/${file.replace('.ts', '').replace('.tsx', '')}';`);
  }

  // Build slim page
  const pageBody = lines.slice(pageStart, pageOnlyEnd).join('\n');
  const renamedPage = applyRenames(pageBody, EXTRA_RENAMES)
    .replace(/\b_Component69\b/g, 'CheckinTimelineList')
    .replace(/\b_Component70\b/g, 'ChevronBackIcon')
    .replace(/\b_Component71\b/g, 'FilterLinesIcon')
    .replace(/\b_Component72\b/g, 'FeatureTypeIcon')
    .replace(/\b_Component73\b/g, 'CheckinFilterSheet')
    .replace(/\b_Component74\b/g, 'CheckinRewardOverlay')
    .replace(/\b_Component75\b/g, 'MonthReplayPanel')
    .replace(/\b_Component76\b/g, 'LifeInsightSheet')
    .replace(/\b_Component77\b/g, 'LifeInsightIcon')
    .replace(/\bBm\b/g, 'MoodFilterBar')
    .replace(/\bSh\b/g, 'PrivacySettingsIcon')
    .replace(/\bCh\b/g, 'PlaceManageIcon')
    .replace(/\bdh\(/g, 'buildCalendarDays(')
    .replace(/\bvh\(/g, 'resolveReviewBackground(');

  const depsRenamed = applyRenames(depsLines.join('\n'), EXTRA_RENAMES)
    .replace(/const _Component69 = APP\._Component69;/, 'const CheckinTimelineList = APP.CheckinTimelineList;')
    .replace(/const _Component78 = APP\._Component78;/, 'const CitySearchIcon = APP.CitySearchIcon;')
    .replace(/const Bm = APP\.Bm;/, 'const MoodFilterBar = APP.MoodFilterBar;');

  const indexContent = `import type { LegacyAppNamespace } from '../../types/legacy-app';
import { registerMyCheckinsHelpers } from './helpers';
import { registerLifeInsightIcon } from './LifeInsightIcon';
import { registerFeatureTypeIcon } from './FeatureTypeIcon';
import { registerChevronBackIcon } from './ChevronBackIcon';
import { registerNavMenuIcons } from './NavMenuIcons';
import { registerLifeInsightSheet } from './LifeInsightSheet';
import { registerMonthReplayPanel } from './MonthReplayPanel';
import { registerCheckinRewardOverlay } from './CheckinRewardOverlay';
import { registerCheckinFilterSheet } from './CheckinFilterSheet';

export function registerMyCheckinsComponents(APP: LegacyAppNamespace) {
  const helpers = registerMyCheckinsHelpers(APP);
  const { LifeInsightIcon } = registerLifeInsightIcon(APP);
  const { FeatureTypeIcon } = registerFeatureTypeIcon(APP);
  const { ChevronBackIcon, PrivacySettingsIcon, PlaceManageIcon, FilterLinesIcon } = {
    ...registerChevronBackIcon(APP),
    ...registerNavMenuIcons(APP),
  };
  const { LifeInsightSheet } = registerLifeInsightSheet({ ...APP, LifeInsightIcon });
  const { MonthReplayPanel } = registerMonthReplayPanel({ ...APP, ...helpers });
  const { CheckinRewardOverlay } = registerCheckinRewardOverlay(APP);
  const { CheckinFilterSheet } = registerCheckinFilterSheet({ ...APP, CitySearchIcon: APP.CitySearchIcon });

  APP.LifeInsightIcon = LifeInsightIcon;
  APP.FeatureTypeIcon = FeatureTypeIcon;
  APP.ChevronBackIcon = ChevronBackIcon;
  APP.FilterLinesIcon = FilterLinesIcon;
  APP.PrivacySettingsIcon = PrivacySettingsIcon;
  APP.PlaceManageIcon = PlaceManageIcon;
  APP.LifeInsightSheet = LifeInsightSheet;
  APP.MonthReplayPanel = MonthReplayPanel;
  APP.CheckinRewardOverlay = CheckinRewardOverlay;
  APP.CheckinFilterSheet = CheckinFilterSheet;
  APP.buildCalendarDays = helpers.buildCalendarDays;
  APP.resolveTimelineYear = helpers.resolveTimelineYear;
  APP.resolveRecordCover = helpers.resolveRecordCover;
  APP.resolveReviewBackground = helpers.resolveReviewBackground;

  return {
    ...helpers,
    LifeInsightIcon,
    FeatureTypeIcon,
    ChevronBackIcon,
    FilterLinesIcon,
    PrivacySettingsIcon,
    PlaceManageIcon,
    LifeInsightSheet,
    MonthReplayPanel,
    CheckinRewardOverlay,
    CheckinFilterSheet,
  };
}
`;
  fs.writeFileSync(path.join(outDir, 'index.ts'), indexContent);

  const newPage = `// MyCheckinsPage
import type { LegacyAppNamespace } from '../types/legacy-app';
import { registerMyCheckinsComponents } from '../components/my-checkins';

export default function registerMyCheckinsPage(APP: LegacyAppNamespace) {
${depsRenamed}
  const {
    buildCalendarDays,
    resolveReviewBackground,
    LifeInsightSheet,
    MonthReplayPanel,
    CheckinRewardOverlay,
    CheckinFilterSheet,
    ChevronBackIcon,
    FilterLinesIcon,
    FeatureTypeIcon,
    PrivacySettingsIcon,
    PlaceManageIcon,
  } = registerMyCheckinsComponents(APP);

${renamedPage}

  APP.MyCheckinsPage = MyCheckinsPage;
}
`;

  fs.writeFileSync(pagePath, newPage);
  console.log(`Trimmed MyCheckinsPage: removed ${lines.length - pageEnd} lines of ECharts`);
}

function applyRenamesGlobally() {
  const dirs = ['src/pages', 'src/components'];
  for (const sub of dirs) {
    walk(path.join(ROOT, sub), (file) => {
      if (!/\.(tsx?|jsx?)$/.test(file)) return;
      let content = fs.readFileSync(file, 'utf8');
      const next = applyRenames(content, EXTRA_RENAMES);
      if (next !== content) fs.writeFileSync(file, next);
    });
  }
}

function removeTsNoCheck() {
  walk(path.join(ROOT, 'src'), (file) => {
    if (!/\.(tsx?)$/.test(file)) return;
    if (file.includes('/modules/chunks/')) return;
    let content = fs.readFileSync(file, 'utf8');
    const next = content.replace(/^\/\/ @ts-nocheck\n/, '');
    if (next !== content) fs.writeFileSync(file, next);
  });
}

function updateRenameMap() {
  const map = { ...RENAME_MAP, ...EXTRA_RENAMES };
  map._Component73 = 'CheckinFilterSheet';
  map._Component78 = 'CitySearchIcon';
  map._Component69 = 'CheckinTimelineList';
  map.Bm = 'MoodFilterBar';
  fs.writeFileSync(path.join(ROOT, 'scripts/rename-map.json'), JSON.stringify(map, null, 2) + '\n');
}

function updateTsConfig() {
  const cfgPath = path.join(ROOT, 'tsconfig.app.json');
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  delete cfg.exclude;
  cfg.compilerOptions.noUnusedLocals = false;
  cfg.compilerOptions.noUnusedParameters = false;
  fs.writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n');
}

function main() {
  splitMyCheckins();
  applyRenamesGlobally();
  updateRenameMap();
  removeTsNoCheck();
  updateTsConfig();
  console.log('refine-legacy done');
}

main();
