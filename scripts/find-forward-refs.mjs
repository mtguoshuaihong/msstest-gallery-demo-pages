#!/usr/bin/env node
/** 找出 chunk 引用了但定义在 chunk 结束行之后的符号（原 bundle 靠函数提升） */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const RUNTIME = path.join(ROOT, 'src/legacy/runtime.jsx');
const IDENT_RE = /[$A-Za-z_][$A-Za-z0-9_$]*/g;
const RESERVED = new Set(['if', 'else', 'return', 'const', 'let', 'var', 'function', 'new', 'true', 'false', 'null', 'undefined', 'this', 'typeof', 'export', 'import', 'from', 'class', 'default']);

const chunkStart = 62510;
const chunkEnd = 74265;

const lines = fs.readFileSync(RUNTIME, 'utf8').split('\n');
const body = lines.slice(chunkStart - 1, chunkEnd).join('\n');

const defined = new Set();
for (const line of body.split('\n')) {
  for (const m of line.matchAll(/^(?:async\s+)?function\s+([$A-Za-z_][\w$]*)\s*\(/gm)) defined.add(m[1]);
  for (const m of line.matchAll(/^(?:var|let|const)\s+([$A-Za-z_][\w$]*)\s*=/gm)) defined.add(m[1]);
}

const used = new Set();
let m;
while ((m = IDENT_RE.exec(body))) {
  const id = m[0];
  if (!RESERVED.has(id) && /^[A-Z$]/.test(id)) used.add(id);
}

const forward = [];
for (let i = chunkEnd; i < lines.length; i++) {
  const line = lines[i];
  const fn = line.match(/^(?:async\s+)?function\s+([$A-Za-z_][\w$]*)\s*\(/);
  const vr = line.match(/^(?:var|let|const)\s+([$A-Za-z_][\w$]*)\s*=/);
  const name = fn?.[1] || vr?.[1];
  if (!name) continue;
  if (used.has(name) && !defined.has(name)) {
    forward.push({ name, line: i + 1 });
  }
}

console.log('Forward refs from chunk10:', forward.map((x) => `${x.name}@L${x.line}`).join(', '));
