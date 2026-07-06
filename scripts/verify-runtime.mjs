#!/usr/bin/env node
/**
 * 运行时冒烟：Chrome headless 加载 preview，确认无白屏且核心 DOM 已渲染。
 * 需先 npm run build && npm run preview
 */
import { execSync, spawnSync } from 'node:child_process';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const PORT = process.env.PREVIEW_PORT || '4174';
const URL = `http://localhost:${PORT}/`;

const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  'google-chrome',
  'chromium',
];

function findChrome() {
  for (const bin of CHROME_CANDIDATES) {
    try {
      execSync(`command -v "${bin}"`, { stdio: 'ignore' });
      return bin;
    } catch {
      if (bin.startsWith('/')) {
        try {
          execSync(`test -x "${bin}"`, { stdio: 'ignore' });
          return bin;
        } catch { /* continue */ }
      }
    }
  }
  return null;
}

const chrome = findChrome();
if (!chrome) {
  console.error('SKIP: 未找到 Chrome/Chromium，无法做 headless 冒烟');
  process.exit(0);
}

const args = [
  '--headless=new',
  '--disable-gpu',
  '--virtual-time-budget=12000',
  '--run-all-compositor-stages-before-draw',
  '--dump-dom',
  URL,
];

const result = spawnSync(chrome, args, { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
const dom = `${result.stdout || ''}${result.stderr || ''}`;

const markers = ['phone-frame', 'app-bottom-nav'];
const missing = markers.filter((m) => !dom.includes(m));

if (result.status !== 0 && !dom.includes('phone-frame')) {
  console.error('FAIL: Chrome headless 退出异常', result.status);
  console.error(dom.slice(0, 500));
  process.exit(1);
}

if (missing.length) {
  console.error(`FAIL: 页面未渲染核心节点: ${missing.join(', ')}`);
  process.exit(1);
}

if (/ReferenceError:|is not defined/.test(dom)) {
  console.error('FAIL: DOM 中包含 ReferenceError 文本');
  process.exit(1);
}

console.log(`OK: ${URL} 已渲染 (${markers.join(', ')})`);
