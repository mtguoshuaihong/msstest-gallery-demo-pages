#!/usr/bin/env node
/** 为 legacy 页面注入 APP 顶层类型引用（移除 @ts-nocheck 后的辅助） */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const dirs = ['src/pages', 'src/components/layout'];

for (const sub of dirs) {
  const dir = path.join(ROOT, sub);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.tsx')) continue;
    const p = path.join(dir, file);
    let content = fs.readFileSync(p, 'utf8');
    if (content.includes('@ts-nocheck')) {
      content = content.replace(/^\/\/ @ts-nocheck\n/, '');
    }
    if (!content.includes('legacy-runtime')) {
      const depth = sub === 'src/pages' ? '../' : '../../';
      const importLine = `import type { LegacyAny } from '${depth}types/legacy-runtime';\n`;
      if (!content.includes(importLine.trim())) {
        content = content.replace(
          /import type \{ LegacyAppNamespace \}[^\n]+\n/,
          (m) => `${m}${importLine}`,
        );
      }
    }
    // 为 register 函数体注入 B 快捷引用（若使用 B. 且未声明）
    if (/\bB\.\w+/.test(content) && !content.includes('const B = APP.B')) {
      content = content.replace(
        /(export default function register\w+\(APP: LegacyAppNamespace\) \{\n)/,
        `$1  const B = APP.B;\n`,
      );
    }
    // 注入 ESM 模块加载器 o（flubber / jsx runtime 等依赖）
    if (/= o\(\(/.test(content) && !content.includes('const o = APP.o')) {
      content = content.replace(
        /(export default function register\w+\(APP: LegacyAppNamespace\) \{\n(?:  const B = APP\.B;\n)?)/,
        `$1  const o = APP.o;\n`,
      );
    }
    fs.writeFileSync(p, content);
  }
}
console.log('legacy page preamble updated');
