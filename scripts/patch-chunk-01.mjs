#!/usr/bin/env node
/** chunk01 jsx stub 会覆盖 V，需回退为 React */
import fs from 'node:fs';
import path from 'node:path';

const file = path.join(import.meta.dirname, '..', 'src/modules/chunks/01-data-emotions.jsx');
let content = fs.readFileSync(file, 'utf8');
if (!content.includes('const v = APP.v')) {
  content = content.replace(
    'export default function register_01_data_emotions(APP) {\n  const Fragment = APP.Fragment;',
    'export default function register_01_data_emotions(APP) {\n  const Fragment = APP.Fragment;\n  const v = APP.v;',
  );
}
if (!content.includes('V = v;')) {
  content = content.replace(
    /var V = o\(\(e, t\) => \{\n    t\.exports = or\(\);\n  \}\)\(\);/,
    'var V = o((e, t) => {\n    t.exports = or();\n  })();\n  V = v;',
  );
}
fs.writeFileSync(file, content);
