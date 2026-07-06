#!/usr/bin/env node
/**
 * Split runtime.jsx into ordered line-range chunks.
 * Each chunk exports `register(APP)` that runs verbatim legacy code in function scope.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const RUNTIME = path.join(ROOT, 'src/legacy/runtime.jsx');
const OUT = path.join(ROOT, 'src/modules/chunks');

const CHUNKS = [
  { id: '01-data-emotions', start: 18009, end: 19293, label: '情绪与场景数据' },
  { id: '02-layout-nav', start: 19294, end: 19652, label: '底部导航与发布器' },
  { id: '03-page-home', start: 19653, end: 21821, label: '首页与信息流', stub: '../../pages/HomePage' },
  { id: '04-page-poi', start: 21822, end: 22482, label: '商户详情', stub: '../../pages/PoiDetailPage' },
  { id: '05-page-checkin', start: 22483, end: 27795, label: '打卡与动效库', stub: '../../pages/CheckinFlowPage' },
  { id: '06-page-lbs', start: 27796, end: 33753, label: 'LBS 打卡与成功页', stub: '../../pages/LbsCheckinFlowPage' },
  { id: '07-page-mine', start: 33754, end: 36654, label: '我的页', stub: '../../pages/MinePage' },
  { id: '08-page-my-checkins', start: 35339, end: 37326, label: '我的打卡与关联组件', stub: '../../pages/MyCheckinsPage' },
  { id: '09-vendor-echarts', start: 37327, end: 62509, label: 'ECharts 运行时' },
  { id: '10-charts-config', start: 62510, end: 74265, label: '图表配置与地图组件' },
  { id: '11-page-map-heatmap', start: 74266, end: 77747, label: '地图与情绪热力图', stub: '../../pages/MapHeatmapPage' },
  { id: '12-pages-misc', start: 77748, end: 81202, label: '地点库/路线/足迹等页面', stub: '../../pages/MiscPages' },
  { id: '13-page-init', start: 81203, end: 82299, label: '初始化与演示引导', stub: '../../pages/InitPage' },
  { id: '14-app-shell', start: 82300, end: 82453, label: 'App 壳层与路由', stub: '../../pages/AppShell' },
];

const RESERVED = new Set([
  'if', 'else', 'return', 'const', 'let', 'var', 'function', 'new', 'true', 'false', 'null',
  'undefined', 'this', 'typeof', 'instanceof', 'case', 'switch', 'break', 'continue', 'for',
  'while', 'do', 'try', 'catch', 'finally', 'throw', 'async', 'await', 'default', 'delete',
  'export', 'import', 'from', 'class', 'extends', 'super', 'void', 'in', 'of', 'static',
  'public', 'private', 'protected', 'implements', 'interface', 'package', 'arguments', 'eval',
]);

/** bundle 顶层 helper / 运行时符号（含全部单字母，minify 跨 chunk 共享） */
const BUNDLE_SINGLE = new Set([
  ...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
  '_', '$',
]);

/** 匹配含 $ 前缀的 minify 符号（\b 对 $ 无效） */
const IDENT_RE = /[$A-Za-z_][$A-Za-z0-9_$]*/g;

function collectDefined(source) {
  const names = new Set();
  for (const line of source.split('\n')) {
    const fn = line.match(/^(?:async\s+)?function\s+([$A-Za-z_][\w$]*)\s*\(/);
    const vr = line.match(/^(?:var|let|const)\s+([$A-Za-z_][\w$]*)\s*=/);
    const cl = line.match(/^class\s+([$A-Za-z_][\w$]*)/);
    if (fn) names.add(fn[1]);
    if (vr) names.add(vr[1]);
    if (cl) names.add(cl[1]);
  }
  return names;
}

function collectUsed(source) {
  const used = new Set();
  let m;
  while ((m = IDENT_RE.exec(source))) {
    const id = m[0];
    if (RESERVED.has(id)) continue;
    if (id.length === 1 && !BUNDLE_SINGLE.has(id)) continue;
    if (/^Component\d+$/.test(id)) continue;
    used.add(id);
  }
  return used;
}

/** 从 runtime 指定行起提取完整 function / var 语句块 */
function extractStatementBlock(runtimeLines, startIdx) {
  const first = runtimeLines[startIdx];
  if (!first) return null;

  const isFn = /^(?:async\s+)?function\s+/.test(first);
  const isVar = /^(?:var|let|const)\s+/.test(first);
  if (!isFn && !isVar) return null;

  if (isVar && !first.includes('{') && first.endsWith(';')) {
    return [first];
  }

  const block = [first];
  let depth = 0;
  const open = (first.match(/[{[(]/g) || []).length;
  const close = (first.match(/[}\])]/g) || []).length;
  depth = open - close;

  for (let i = startIdx + 1; i < runtimeLines.length && depth > 0; i++) {
    block.push(runtimeLines[i]);
    depth += (runtimeLines[i].match(/[{[(]/g) || []).length;
    depth -= (runtimeLines[i].match(/[}\])]/g) || []).length;
  }
  return block;
}

/** 仅收集「作为调用/表达式引用」的符号，避免 WH: 这类对象键误报 */
function collectForwardCandidates(body) {
  const used = new Set();
  for (const line of body.split('\n')) {
    let m;
    const callRe = /\b([$A-Za-z_][$A-Za-z0-9_$]*)\s*\(/g;
    while ((m = callRe.exec(line))) {
      const id = m[1];
      if (RESERVED.has(id)) continue;
      if (/^(if|for|while|switch|catch|function)$/.test(id)) continue;
      used.add(id);
    }
    const refRe = /(?:^|[=,(\s])([$A-Za-z_][$A-Za-z0-9_$]*)\b(?!\s*:)/g;
    while ((m = refRe.exec(line))) {
      const id = m[1];
      if (RESERVED.has(id)) continue;
      if (id.length === 1 && !BUNDLE_SINGLE.has(id)) continue;
      used.add(id);
    }
  }
  return used;
}

/**
 * 原 bundle 单文件作用域内 function 会提升；切 chunk 后「先用后定义」的符号需从后续行补回。
 */
function collectForwardHoists(body, chunkEnd, cumulative, runtimeLines, nextChunkEnd) {
  const defined = collectDefined(body);
  const used = collectForwardCandidates(body);
  const searchEnd = nextChunkEnd ?? runtimeLines.length;

  const pending = [...used].filter((id) => !defined.has(id) && !cumulative.has(id));
  const hoisted = [];
  const added = new Set();

  function pull(name) {
    if (added.has(name) || defined.has(name) || cumulative.has(name)) return;
    for (let i = chunkEnd; i < searchEnd; i++) {
      const line = runtimeLines[i];
      const fn = line.match(/^(?:async\s+)?function\s+([$A-Za-z_][\w$]*)\s*\(/);
      const vr = line.match(/^(?:var|let|const)\s+([$A-Za-z_][\w$]*)\s*=/);
      const decl = fn?.[1] || vr?.[1];
      if (decl !== name) continue;

      const block = extractStatementBlock(runtimeLines, i);
      if (!block) continue;

      const text = block.join('\n');
      hoisted.push(text);
      added.add(name);
      defined.add(name);

      for (const dep of collectUsed(text)) {
        if (!defined.has(dep) && !cumulative.has(dep)) pull(dep);
      }
      return;
    }
  }

  for (const id of pending) pull(id);
  return hoisted;
}

function main() {
  const lines = fs.readFileSync(RUNTIME, 'utf8').split('\n');
  const trimmed = lines.slice(0, 82453);

  fs.mkdirSync(OUT, { recursive: true });

  const manifest = [];
  const cumulative = new Set([
    'v', 'b', 'V', 'y', 'o', 'l', 's', 'c', 'e', 't', 'n', 'r', 'i', 'a', 'u', 'd', 'f', 'p', 'm', 'h', 'g', '_',
    'it', 'tt', 'ot', 'Mt', 'At', 'Sn', 'Cn', 'Fragment',
  ]);

  for (let ci = 0; ci < CHUNKS.length; ci++) {
    const chunk = CHUNKS[ci];
    if (chunk.stub) {
      const stubFile = `${chunk.id}.jsx`;
      fs.writeFileSync(path.join(OUT, stubFile), `export { default } from '${chunk.stub}';\n`);
      manifest.push({ ...chunk, file: stubFile, defined: [], deps: [], stub: true });
      continue;
    }

    const nextChunk = CHUNKS[ci + 1];
    let body = trimmed.slice(chunk.start - 1, chunk.end).join('\n');
    const forwardHoists = collectForwardHoists(
      body,
      chunk.end,
      cumulative,
      trimmed,
      nextChunk?.end,
    );
    if (forwardHoists.length) {
      body += `\n// forward hoists (原 bundle 函数提升)\n${forwardHoists.join('\n\n')}`;
    }
    const defined = collectDefined(body);
    const used = collectUsed(body);
    const deps = [...used].filter((n) => cumulative.has(n) && !defined.has(n)).sort();

    const depLines = deps.map((n) => `  const ${n} = APP.${n};`).join('\n');
    const exportLines = [...defined]
      .sort()
      .map((n) => `  APP.${n} = ${n};`)
      .join('\n');

    const hasJsx = /<\w/.test(body);
    const ext = chunk.id.includes('echarts') && !hasJsx ? 'js' : 'jsx';
    const file = `${chunk.id}.${ext}`;
    const fnName = `register_${chunk.id.replace(/-/g, '_')}`;

    const content = `// ${chunk.label} (L${chunk.start}-L${chunk.end})
export default function ${fnName}(APP) {
${depLines}
${body.split('\n').map((l) => `  ${l}`).join('\n')}

${exportLines}
}
`;

    fs.writeFileSync(path.join(OUT, file), content);
    manifest.push({ ...chunk, file, defined: [...defined].sort(), deps });

    for (const n of defined) cumulative.add(n);
  }

  fs.writeFileSync(path.join(ROOT, 'src/modules/manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(`Regenerated ${CHUNKS.length} chunks (page stubs preserved)`);
}

main();
