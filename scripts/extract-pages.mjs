#!/usr/bin/env node
/**
 * Rename legacy symbols, extract page chunks to src/pages/*.tsx, slim down chunk stubs.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const RENAME_MAP = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/rename-map.json'), 'utf8'));
const CHUNKS_DIR = path.join(ROOT, 'src/modules/chunks');
const PAGES_DIR = path.join(ROOT, 'src/pages');

const PAGE_EXTRACTS = [
  { chunk: '03-page-home.jsx', page: 'HomePage.tsx', register: 'registerHomePage' },
  { chunk: '04-page-poi.jsx', page: 'PoiDetailPage.tsx', register: 'registerPoiDetailPage' },
  { chunk: '05-page-checkin.jsx', page: 'CheckinFlowPage.tsx', register: 'registerCheckinFlowPage' },
  { chunk: '06-page-lbs.jsx', page: 'LbsCheckinFlowPage.tsx', register: 'registerLbsCheckinFlowPage' },
  { chunk: '07-page-mine.jsx', page: 'MinePage.tsx', register: 'registerMinePage' },
  { chunk: '08-page-my-checkins.jsx', page: 'MyCheckinsPage.tsx', register: 'registerMyCheckinsPage' },
  { chunk: '11-page-map-heatmap.jsx', page: 'MapHeatmapPage.tsx', register: 'registerMapHeatmapPage' },
  { chunk: '12-pages-misc.jsx', page: 'MiscPages.tsx', register: 'registerMiscPages' },
  { chunk: '13-page-init.jsx', page: 'InitPage.tsx', register: 'registerInitPage' },
  { chunk: '14-app-shell.jsx', page: 'AppShell.tsx', register: 'registerAppShell' },
];

const LAYOUT_EXTRACTS = [
  { chunk: '02-layout-nav.jsx', page: '../components/layout/LayoutNav.tsx', register: 'registerLayoutNav' },
];

function applyRenames(source) {
  let out = source;
  const keys = Object.keys(RENAME_MAP).sort((a, b) => b.length - a.length);
  for (const from of keys) {
    const to = RENAME_MAP[from];
    const re = new RegExp(`\\b${from.replace(/\$/g, '\\$')}\\b`, 'g');
    out = out.replace(re, to);
  }
  return out;
}

function walk(dir, fn) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, fn);
    else fn(p);
  }
}

function extractRegisterBody(chunkPath) {
  const raw = fs.readFileSync(chunkPath, 'utf8');
  const m = raw.match(/export default function register_[\w]+\(APP\) \{([\s\S]*)\n\}\s*$/);
  if (!m) throw new Error(`Cannot parse register body: ${chunkPath}`);
  return m[1];
}

function toTsxPage(registerName, body, label) {
  const renamed = applyRenames(body);
  const needsB = /\bB\./.test(renamed) ? '  const B = APP.B;\n' : '';
  return `// ${label}
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function ${registerName}(APP: LegacyAppNamespace) {
${needsB}${renamed}
}
`;
}

function main() {
  fs.mkdirSync(PAGES_DIR, { recursive: true });
  fs.mkdirSync(path.join(ROOT, 'src/components/layout'), { recursive: true });

  // Rename in remaining chunks (01, 02, 09, 10) and runtime
  for (const sub of ['src/modules/chunks', 'src/runtime', 'src/app']) {
    const dir = path.join(ROOT, sub);
    if (!fs.existsSync(dir)) continue;
    walk(dir, (file) => {
      if (!/\.(jsx?|tsx?)$/.test(file)) return;
      if (file.includes('/src/pages/')) return;
      const content = fs.readFileSync(file, 'utf8');
      const next = applyRenames(content);
      if (next !== content) fs.writeFileSync(file, next);
    });
  }

  const indexImports = [`import '../runtime/vendor-shim.js';`];
  const registerCalls = [];

  const orderedChunks = fs.readdirSync(CHUNKS_DIR).sort();

  for (const file of orderedChunks) {
    const chunkPath = path.join(CHUNKS_DIR, file);
    const pageExtract = PAGE_EXTRACTS.find((p) => p.chunk === file);
    const layoutExtract = LAYOUT_EXTRACTS.find((p) => p.chunk === file);

    if (pageExtract) {
      const body = extractRegisterBody(chunkPath);
      const pagePath = path.join(PAGES_DIR, pageExtract.page);
      fs.writeFileSync(
        pagePath,
        toTsxPage(pageExtract.register, body, pageExtract.page.replace('.tsx', '')),
      );
      const importPath = `../pages/${pageExtract.page.replace('.tsx', '')}`;
      indexImports.push(`import ${pageExtract.register} from '${importPath}';`);
      registerCalls.push(`  ${pageExtract.register}(APP);`);

      fs.writeFileSync(
        chunkPath,
        `export { default } from '../../pages/${pageExtract.page.replace('.tsx', '')}';\n`,
      );
      console.log('extracted page', pageExtract.page);
      continue;
    }

    if (layoutExtract) {
      const body = extractRegisterBody(chunkPath);
      const layoutPath = path.join(ROOT, 'src/components/layout/LayoutNav.tsx');
      fs.writeFileSync(
        layoutPath,
        toTsxPage(layoutExtract.register, body, 'LayoutNav'),
      );
      indexImports.push(`import ${layoutExtract.register} from '../components/layout/LayoutNav';`);
      registerCalls.push(`  ${layoutExtract.register}(APP);`);
      fs.writeFileSync(chunkPath, `export { default } from '../../components/layout/LayoutNav';\n`);
      console.log('extracted layout LayoutNav.tsx');
      continue;
    }

    const fnName = `register_${file.replace(/\.(jsx|js)$/, '').replace(/-/g, '_')}`;
    indexImports.push(`import ${fnName} from './chunks/${file}';`);
    registerCalls.push(`  ${fnName}(APP);`);

    // rename inside chunk
    let content = fs.readFileSync(chunkPath, 'utf8');
    content = applyRenames(content);
    fs.writeFileSync(chunkPath, content);
  }

  fs.writeFileSync(
    path.join(ROOT, 'src/modules/index.js'),
    `${indexImports.join('\n')}

const APP = globalThis.__APP__;
${registerCalls.join('\n')}
`,
  );

  // Update mount.jsx
  const mountPath = path.join(ROOT, 'src/app/mount.jsx');
  let mount = fs.readFileSync(mountPath, 'utf8');
  mount = applyRenames(mount);
  mount = mount.replace('_Component144', 'AppShell');
  fs.writeFileSync(mountPath, mount);

  console.log('Done. Renames applied, pages extracted.');
}

main();
