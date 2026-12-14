// Builds build/chrome (also the Edge package) and build/firefox, plus a zip of each in build/.
// Bundles a fresh copy of the site's search index so the extension works on first use and offline.
// Usage: node build.mjs [--index path/to/search-index.json]
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const base = JSON.parse(readFileSync('manifest.base.json', 'utf8'));
const flag = process.argv.indexOf('--index');
const index =
  flag > 0
    ? readFileSync(process.argv[flag + 1], 'utf8')
    : await fetch('https://hycitadel.com/search-index.json').then((r) => {
        if (!r.ok) throw new Error(`search index: HTTP ${r.status}`);
        return r.text();
      });
const rows = JSON.parse(index);
if (!Array.isArray(rows) || rows.length < 1000) throw new Error(`search index looks wrong: ${rows.length} rows`);

const targets = {
  chrome: { ...base, background: { service_worker: 'background.js', type: 'module' }, minimum_chrome_version: '121' },
  firefox: {
    ...base,
    background: { scripts: ['background.js'], type: 'module' },
    browser_specific_settings: {
      gecko: { id: 'extension@hycitadel.com', strict_min_version: '140.0', data_collection_permissions: { required: ['none'] } },
      gecko_android: { strict_min_version: '142.0' },
    },
  },
};

rmSync('build', { recursive: true, force: true });
for (const [name, manifest] of Object.entries(targets)) {
  const dir = `build/${name}`;
  mkdirSync(dir, { recursive: true });
  cpSync('src', dir, { recursive: true });
  cpSync('icons', `${dir}/icons`, { recursive: true });
  writeFileSync(`${dir}/search-index.json`, index);
  writeFileSync(`${dir}/manifest.json`, JSON.stringify(manifest, null, 2) + '\n');
  execFileSync('zip', ['-qrX', `../hycitadel-${name}-${base.version}.zip`, '.'], { cwd: dir });
  console.log(`${dir}: ${rows.length} rows, build/hycitadel-${name}-${base.version}.zip`);
}
