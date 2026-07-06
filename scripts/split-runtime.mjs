#!/usr/bin/env node
/**
 * Split src/legacy/runtime.jsx into ordered modules using globalThis.__APP__ namespace.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const RUNTIME = path.join(ROOT, 'src/legacy/runtime.jsx');
const OUT = path.join(ROOT, 'src/modules');

const SKIP_VAR = new Set(['V', 'or']);

function classify(name, kind) {
  const pages = new Set([
    'Er', '$f', 'Ui', 'Yi', 'PK', 'JK', 'Iq', 'EJ', 'DJ', 'OJ', 'AJ', 'NJ', 'FJ', 'KJ', 'TY', 'EY', 'JY', 'TX',
    '_Component135', '_Component136', '_Component137', '_Component138', '_Component139', '_Component140',
    '_Component141', '_Component142', '_Component143', '_Component144',
  ]);
  const layout = new Set(['BX', 'MX', 'JX', 'YX', 'Sn', 'Cn', '_Component9', '_Component1', '_Component0', '_Component8']);
  const charts = new Set(['qW', 'cK', 'AR', 'jR']);

  if (pages.has(name)) return 'pages';
  if (layout.has(name)) return 'layout';
  if (charts.has(name)) return 'charts';
  if (kind === 'var' && /^[A-Z][a-zA-Z0-9_]*$/.test(name) && name.length <= 4) return 'data';
  if (name.startsWith('_Component')) return 'components';
  if (kind === 'var') return 'data';
  if (/^[A-Z][a-z]+$/.test(name) && name.length <= 3) return 'vendor-misc';
  return 'utils';
}

function parseName(firstLine) {
  const fn = firstLine.match(/^function\s+([A-Za-z_$][\w$]*)\s*\(/);
  if (fn) return { name: fn[1], kind: 'function' };
  const vr = firstLine.match(/^var\s+([A-Za-z_$][\w$]*)\s*=/);
  if (vr) return { name: vr[1], kind: 'var' };
  return null;
}

function transformDecl(text, meta) {
  const { name, kind } = meta;
  if (kind === 'function') return `APP.${name} = ${text}`;
  if (kind === 'var') return text.replace(/^var\s+([A-Za-z_$][\w$]*)\s*=/, `APP.$1 =`);
  return text;
}

function scanDepth(line, depth) {
  let inStr = null;
  let inTpl = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const prev = line[i - 1];
    if (inStr) {
      if (ch === inStr && prev !== '\\') inStr = null;
      continue;
    }
    if (inTpl) {
      if (ch === '`' && prev !== '\\') inTpl = false;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = ch;
      continue;
    }
    if (ch === '`') {
      inTpl = true;
      continue;
    }
    if (ch === '{') depth.brace++;
    if (ch === '}') depth.brace--;
    if (ch === '(') depth.paren++;
    if (ch === ')') depth.paren--;
    if (ch === '[') depth.bracket++;
    if (ch === ']') depth.bracket--;
  }
  return depth;
}

function isTopLevelDone(depth, kind, line) {
  if (depth.brace !== 0 || depth.paren !== 0 || depth.bracket !== 0) return false;
  if (kind === 'function') return true;
  return /;\s*$/.test(line.trim());
}

function findDeclEnd(lines, start, kind) {
  const depth = { brace: 0, paren: 0, bracket: 0 };
  for (let i = start; i < lines.length; i++) {
    scanDepth(lines[i], depth);
    if (i > start && isTopLevelDone(depth, kind, lines[i])) return i;
  }
  return lines.length - 1;
}

function extractRegion(lines, startLine, endLine) {
  const decls = [];
  let i = startLine - 1;
  const end = endLine - 1;

  while (i <= end) {
    const line = lines[i];
    if (!/^(function\s|var\s)/.test(line)) {
      i++;
      continue;
    }
    const meta = parseName(line);
    if (!meta) {
      i++;
      continue;
    }
    if (meta.kind === 'var' && SKIP_VAR.has(meta.name)) {
      i = findDeclEnd(lines, i, meta.kind) + 1;
      continue;
    }
    const endIdx = findDeclEnd(lines, i, meta.kind);
    const text = lines.slice(i, endIdx + 1).join('\n');
    decls.push({ ...meta, line: i + 1, text });
    i = endIdx + 1;
  }
  return decls;
}

function pad(n, width = 5) {
  return String(n).padStart(width, '0');
}

function main() {
  const lines = fs.readFileSync(RUNTIME, 'utf8').split('\n');

  while (lines.length && (
    lines[lines.length - 1].includes('mountLegacyApp') ||
    lines[lines.length - 1].includes('createRoot') ||
    lines[lines.length - 1].includes('is-mobile-ua') ||
    lines[lines.length - 1].trim().startsWith('export ') ||
    lines[lines.length - 1].trim() === '}' ||
    lines[lines.length - 1].trim() === ''
  )) {
    lines.pop();
  }

  const regions = [
    { start: 18009, end: 53647, label: 'app-a' },
    { start: 53648, end: 62509, label: 'echarts-vendor' },
    { start: 62510, end: lines.length, label: 'app-b' },
  ];

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  const allDecls = [];
  for (const region of regions) {
    for (const d of extractRegion(lines, region.start, region.end)) {
      allDecls.push({ ...d, region: region.label });
    }
  }
  allDecls.sort((a, b) => a.line - b.line);

  const importLines = [];
  let index = 0;

  for (const decl of allDecls) {
    index++;
    const category = decl.region === 'echarts-vendor' ? 'vendor' : classify(decl.name, decl.kind);
    const dir = path.join(OUT, category);
    fs.mkdirSync(dir, { recursive: true });

    const hasJsx = /return\s*</.test(decl.text) || /<\w/.test(decl.text);
    const ext = decl.region === 'echarts-vendor' && !hasJsx ? 'js' : 'jsx';
    const fileName = `${pad(index)}-${decl.name}.${ext}`;

    fs.writeFileSync(
      path.join(dir, fileName),
      `// source line ${decl.line} (${decl.region})\nconst APP = globalThis.__APP__;\n${transformDecl(decl.text, decl)}\n`,
    );
    importLines.push(`import './${category}/${fileName}';`);
  }

  fs.writeFileSync(
    path.join(OUT, 'index.js'),
    `// Auto-generated — preserves original declaration order\nimport '../runtime/vendor-shim.js';\n${importLines.join('\n')}\n`,
  );

  fs.writeFileSync(
    path.join(OUT, 'manifest.json'),
    JSON.stringify(
      allDecls.map((d, i) => ({
        index: i + 1,
        name: d.name,
        kind: d.kind,
        line: d.line,
        region: d.region,
        category: d.region === 'echarts-vendor' ? 'vendor' : classify(d.name, d.kind),
      })),
      null,
      2,
    ),
  );

  console.log(`Split ${allDecls.length} declarations into ${OUT}`);
}

main();
