#!/usr/bin/env node
/** 从 runtime.jsx 提取我的打卡页 mock 数据，注入 MyCheckinsPage */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const RUNTIME = path.join(ROOT, 'src/legacy/runtime.jsx');
const PAGE = path.join(ROOT, 'src/pages/MyCheckinsPage.tsx');
const DATA_OUT = path.join(ROOT, 'src/data/my-checkins-mock.ts');

const lines = fs.readFileSync(RUNTIME, 'utf8').split('\n');
// Km 记录列表 + 月份/筛选等配置数据
const dataBody = lines.slice(35338, 36654).join('\n');

const dataFile = `// 我的打卡页 mock 数据（自 legacy runtime 提取）
import type { LegacyAppNamespace } from '../types/legacy-app';

export function registerMyCheckinsMockData(APP: LegacyAppNamespace) {
  const B = APP.B;
  const H = APP.H as typeof APP.B;
  const U = APP.U as Record<string, string>;
  const Wm = APP.Wm as (url: string, size?: string) => string;
  const Gm = APP.Gm as Record<string, string>;

${dataBody}

  APP.Km = Km;
  APP.qm = qm;
  APP.Jm = Jm;
  APP.Ym = Ym;
  APP.Xm = Xm;
  APP.Zm = Zm;
  APP.Qm = Qm;
  APP.$m = $m;
  APP.eh = eh;
  APP.th = th;
  APP.nh = nh;
  APP.rh = rh;
  APP.ih = ih;
  APP.ah = ah;
  APP.oh = oh;
  APP.sh = sh;
  APP.ch = ch;
  APP.lh = lh;
}
`;

fs.mkdirSync(path.dirname(DATA_OUT), { recursive: true });
fs.writeFileSync(DATA_OUT, dataFile);

let page = fs.readFileSync(PAGE, 'utf8');
if (!page.includes('registerMyCheckinsMockData')) {
  page = page.replace(
    `import { registerMyCheckinsComponents } from '../components/my-checkins';`,
    `import { registerMyCheckinsComponents } from '../components/my-checkins';\nimport { registerMyCheckinsMockData } from '../data/my-checkins-mock';`,
  );
  page = page.replace(
    `export default function registerMyCheckinsPage(APP: LegacyAppNamespace) {`,
    `export default function registerMyCheckinsPage(APP: LegacyAppNamespace) {\n  registerMyCheckinsMockData(APP);`,
  );
}

// 确保解构 resolveTimelineYear
if (!page.includes('resolveTimelineYear,')) {
  page = page.replace(
    `buildCalendarDays,\n    resolveReviewBackground,`,
    `buildCalendarDays,\n    resolveTimelineYear,\n    resolveReviewBackground,`,
  );
}

// 从 APP 读取 mock 数据
const mockVars = ['Km', 'qm', 'Jm', 'Ym', 'Xm', 'Zm', 'Qm', '$m', 'eh', 'th', 'nh', 'rh', 'ih', 'ah', 'oh', 'sh', 'ch', 'lh'];
const insertAfter = `registerMyCheckinsMockData(APP);`;
const mockConstLines = mockVars.map((v) => `  const ${v} = APP.${v};`).join('\n');
if (!page.includes('const $m = APP.$m')) {
  page = page.replace(insertAfter, `${insertAfter}\n${mockConstLines}`);
}

// 移除重复的 APP 解构（mock 数据改由本地 const）
for (const v of ['Km', 'Jm', 'Ym', 'Xm', 'Zm', 'Qm', 'Ur', 'eh', 'nh', 'rh', 'ih', 'ah', 'oh', 'sh', 'ch', 'lh', 'qm']) {
  page = page.replace(new RegExp(`  const ${v.replace('$', '\\$')} = APP\\.${v.replace('$', '\\$')};\\n`), '');
}

fs.writeFileSync(PAGE, page);
console.log('Injected my-checkins mock data');
