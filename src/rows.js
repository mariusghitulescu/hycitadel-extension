// The search rows: from storage when we have them, else the copy bundled at build time. Never waits on the network:
// a stale or missing copy is refreshed in the background, at most once a day.
import { SITE } from './links.js';

const api = globalThis.browser ?? globalThis.chrome;
const DAY = 24 * 60 * 60 * 1000;
let memo = null;
let refreshing = null;

function valid(rows) {
  return Array.isArray(rows) && rows.length > 0 && rows.every((r) => Array.isArray(r) && typeof r[0] === 'string' && typeof r[3] === 'string');
}

export function refresh() {
  refreshing ??= fetch(`${SITE}/search-index.json`, { cache: 'no-cache' })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
    .then(async (rows) => {
      if (!valid(rows)) throw new Error('bad index');
      memo = rows;
      await api.storage.local.set({ index: { at: Date.now(), rows } });
    })
    .catch(() => undefined) // offline or the site is down: keep what we have, try again next time
    .finally(() => (refreshing = null));
  return refreshing;
}

export async function loadRows() {
  if (memo) return memo;
  const { index } = await api.storage.local.get('index');
  if (index && valid(index.rows)) {
    memo = index.rows;
    if (Date.now() - index.at > DAY) refresh();
    return memo;
  }
  refresh();
  const res = await fetch(api.runtime.getURL('search-index.json'));
  memo = await res.json();
  return memo;
}
