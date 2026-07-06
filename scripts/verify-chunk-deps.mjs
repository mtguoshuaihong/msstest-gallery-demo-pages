#!/usr/bin/env node
/** 扫描 chunk 中未定义且未从 APP 注入的标识符 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CHUNKS_DIR = path.join(ROOT, 'src/modules/chunks');

const RESERVED = new Set([
  'if', 'else', 'return', 'const', 'let', 'var', 'function', 'new', 'true', 'false', 'null',
  'undefined', 'this', 'typeof', 'instanceof', 'case', 'switch', 'break', 'continue', 'for',
  'while', 'do', 'try', 'catch', 'finally', 'throw', 'async', 'await', 'default', 'delete',
  'export', 'import', 'from', 'class', 'extends', 'super', 'void', 'in', 'of', 'static',
]);

const IDENT_RE = /[$A-Za-z_][$A-Za-z0-9_$]*/g;

function analyze(file) {
  const content = fs.readFileSync(file, 'utf8');
  const defined = new Set();
  const injected = new Set();
  const used = new Set();

  for (const line of content.split('\n')) {
    const fn = line.match(/^(?:async\s+)?function\s+([$A-Za-z_][\w$]*)\s*\(/);
    const vr = line.match(/^\s*(?:var|let|const)\s+([$A-Za-z_][\w$]*)\s*=/);
    const cl = line.match(/^\s*class\s+([$A-Za-z_][\w$]*)/);
    const inj = line.match(/^\s*const\s+([$A-Za-z_][\w$]*)\s*=\s*APP\./);
    if (fn) defined.add(fn[1]);
    if (vr) defined.add(vr[1]);
    if (cl) defined.add(cl[1]);
    if (inj) injected.add(inj[1]);
  }

  let m;
  while ((m = IDENT_RE.exec(content))) {
    const id = m[0];
    if (RESERVED.has(id)) continue;
    if (/^Component\d+$/.test(id)) continue;
    used.add(id);
  }

  const missing = [...used].filter((id) => !defined.has(id) && !injected.has(id)).sort();
  return missing;
}

for (const file of fs.readdirSync(CHUNKS_DIR).sort()) {
  if (!/\.(jsx|js)$/.test(file)) continue;
  if (file.startsWith('0') && file.includes('page')) continue;
  const missing = analyze(path.join(CHUNKS_DIR, file));
  if (missing.length) {
    console.log(`\n${file} missing (${missing.length}):`, missing.slice(0, 40).join(', '), missing.length > 40 ? '...' : '');
  }
}
