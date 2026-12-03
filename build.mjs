// Zero-Dependency Modular Bundler: Compiles web_game/src/**/*.js -> web_game/bundle.js
// Enables BOTH direct double-click on index.html (file://) AND HTTP/WebSocket server mode!
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_DIR = path.join(__dirname, 'src');
const OUT_FILE = path.join(__dirname, 'bundle.js');

function collectJsFiles(dir) {
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(collectJsFiles(full));
    else if (entry.name.endsWith('.js')) results.push(full);
  }
  return results;
}

function toModId(absPath) {
  return './' + path.relative(SRC_DIR, absPath).replace(/\\/g, '/');
}

function transformEsmToCjs(code, fromFile) {
  let out = code;

  // Transform: import { a, b as c } from './foo.js';
  out = out.replace(/import\s*\{([\s\S]*?)\}\s*from\s*['"]([^'"]+)['"]\s*;?/g, (_, spec, rel) => {
    const resolved = toModId(path.resolve(path.dirname(fromFile), rel));
    const bindings = spec
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
      .map(s => {
        const parts = s.split(/\s+as\s+/);
        return parts.length === 2 ? `${parts[0].trim()}: ${parts[1].trim()}` : parts[0].trim();
      })
      .join(', ');
    return `const { ${bindings} } = __require(${JSON.stringify(resolved)});`;
  });

  // Transform: export const/let/var NAME = ...
  out = out.replace(/export\s+(const|let|var)\s+([A-Za-z0-9_$]+)/g, (_, kw, name) => {
    return `${kw} ${name}`;
  });
  const exportedVars = [...code.matchAll(/export\s+(?:const|let|var)\s+([A-Za-z0-9_$]+)/g)].map(m => m[1]);

  // Transform: export function NAME / export class NAME
  const exportedDecls = [...code.matchAll(/export\s+(?:function|class)\s+([A-Za-z0-9_$]+)/g)].map(m => m[1]);
  out = out.replace(/export\s+(function|class)\s+([A-Za-z0-9_$]+)/g, '$1 $2');

  // Transform: export { a, b as c };
  const namedExports = [];
  out = out.replace(/export\s*\{([\s\S]*?)\}\s*;?/g, (_, spec) => {
    spec.split(',').map(s => s.trim()).filter(Boolean).forEach(s => {
      const parts = s.split(/\s+as\s+/);
      if (parts.length === 2) namedExports.push([parts[1].trim(), parts[0].trim()]);
      else namedExports.push([parts[0].trim(), parts[0].trim()]);
    });
    return '';
  });

  const footerLines = [];
  for (const v of [...exportedVars, ...exportedDecls]) {
    footerLines.push(`__exports.${v} = ${v};`);
  }
  for (const [pub, loc] of namedExports) {
    footerLines.push(`__exports.${pub} = ${loc};`);
  }

  return `${out}\n${footerLines.join('\n')}`;
}

const files = collectJsFiles(SRC_DIR);
const chunks = [];

chunks.push(`/* Auto-generated bundle from web_game/src/ — Edit modular files in src/ and run: node build.mjs */`);
chunks.push(`(function() {`);
chunks.push(`  "use strict";`);
chunks.push(`  const __factories = Object.create(null);`);
chunks.push(`  const __cache = Object.create(null);`);
chunks.push(`  function __require(id) {`);
chunks.push(`    if (__cache[id]) return __cache[id].exports;`);
chunks.push(`    const mod = { exports: {} };`);
chunks.push(`    __cache[id] = mod;`);
chunks.push(`    if (!__factories[id]) throw new Error("Missing module: " + id);`);
chunks.push(`    __factories[id](mod.exports, __require);`);
chunks.push(`    return mod.exports;`);
chunks.push(`  }`);

for (const f of files) {
  const id = toModId(f);
  const src = fs.readFileSync(f, 'utf8');
  const body = transformEsmToCjs(src, f);
  chunks.push(`\n  // ==================== MODULE: ${id} ====================`);
  chunks.push(`  __factories[${JSON.stringify(id)}] = function(__exports, __require) {\n${body}\n  };`);
}

chunks.push(`\n  __require("./main.js");`);
chunks.push(`})();\n`);

fs.writeFileSync(OUT_FILE, chunks.join('\n'), 'utf8');
console.log(`Bundled ${files.length} modules -> ${OUT_FILE}`);
