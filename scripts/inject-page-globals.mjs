#!/usr/bin/env node
/**
 * 为 src/pages 与 layout 自动注入 APP 全局依赖（o, y, H, $f 等）。
 * 跳过 register 函数顶层已 var/const/function 定义的同名符号。
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

const ALWAYS_INJECT = ['o', 'y', 'B', 'v', 'b', 'it', 'tt'];

const SKIP_U = new Set(['src/pages/HomePage.tsx']);

const PAGE_FILES = [
  'src/pages/HomePage.tsx',
  'src/pages/PoiDetailPage.tsx',
  'src/pages/CheckinFlowPage.tsx',
  'src/pages/LbsCheckinFlowPage.tsx',
  'src/pages/MinePage.tsx',
  'src/pages/MyCheckinsPage.tsx',
  'src/pages/MapHeatmapPage.tsx',
  'src/pages/MiscPages.tsx',
  'src/pages/InitPage.tsx',
  'src/pages/AppShell.tsx',
  'src/components/layout/LayoutNav.tsx',
];

function escapeRe(name) {
  return name.replace(/\$/g, '\\$');
}

function alreadyInjected(content, name) {
  return new RegExp(`const\\s+${escapeRe(name)}\\s*=\\s*APP\\.${escapeRe(name)}`).test(content);
}

function locallyDefined(content, name) {
  return new RegExp(`^  (?:var|let|const|function)\\s+${escapeRe(name)}\\b`, 'm').test(content);
}

function usesSymbol(content, name) {
  if (name.startsWith('$')) return content.includes(name);
  return new RegExp(`\\b${escapeRe(name)}\\b`).test(content);
}

function collectSingleLetterRefs(content) {
  const refs = new Set();
  for (const m of content.matchAll(/\b([a-zA-Z])\./g)) refs.add(m[1]);
  return refs;
}

function collectDollarRefs(content) {
  const refs = new Set();
  for (const m of content.matchAll(/(\$[$A-Za-z_][\w$]*)/g)) refs.add(m[1]);
  return refs;
}

function injectIntoRegister(rel, content) {
  const match = content.match(/export default function register\w+\(APP: LegacyAppNamespace\) \{\n/);
  if (!match) return content;

  const toInject = new Set([
    ...ALWAYS_INJECT.filter((name) => usesSymbol(content, name) && !alreadyInjected(content, name) && !locallyDefined(content, name)),
    ...(SKIP_U.has(rel) ? [] : usesSymbol(content, 'U') && !alreadyInjected(content, 'U') && !locallyDefined(content, 'U') ? ['U'] : []),
  ]);

  for (const name of [...collectSingleLetterRefs(content), ...collectDollarRefs(content)]) {
    if (ALWAYS_INJECT.includes(name)) continue;
    if (locallyDefined(content, name)) continue;
    if (!alreadyInjected(content, name) && usesSymbol(content, name)) {
      toInject.add(name);
    }
  }

  if (toInject.size === 0) return content;

  const lines = [...toInject].sort().map((name) => {
    if (name === 'U') return `  const U = APP.U as typeof import('../data/shared-images').DEMO_IMAGE_URLS;`;
    return `  const ${name} = APP.${name};`;
  }).join('\n');

  const insertAt = match.index + match[0].length;
  return content.slice(0, insertAt) + lines + '\n' + content.slice(insertAt);
}

function removeBadInjections(content) {
  return content.replace(
    /^  const (\$?[$A-Za-z_][\w$]*) = APP\.\1;\n/gm,
    (line, name) => (locallyDefined(content.replace(line, ''), name) ? '' : line),
  );
}

for (const rel of PAGE_FILES) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');
  content = removeBadInjections(content);
  const next = injectIntoRegister(rel, content);
  if (next !== content) {
    fs.writeFileSync(file, next);
    console.log('updated globals:', rel);
  }
}

console.log('inject-page-globals done');
