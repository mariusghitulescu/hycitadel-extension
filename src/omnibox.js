// Address-bar suggestions: type "hy", a space, then a name or a game id.
import { rankRows, isExact } from './search.js';
import { pageUrl, searchUrl, SITE } from './links.js';

const MAX = 8;
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);

/** Chrome and Edge render <match>/<dim> markup in descriptions; Firefox shows descriptions as plain text. */
export function describe(row, q, markup) {
  if (!markup) return `${row[0]} (${row[2]})`;
  const name = row[0];
  const at = name.toLowerCase().indexOf(q.trim().toLowerCase());
  const shown =
    q.trim() && at >= 0
      ? `${esc(name.slice(0, at))}<match>${esc(name.slice(at, at + q.trim().length))}</match>${esc(name.slice(at + q.trim().length))}`
      : esc(name);
  return `${shown} <dim>${esc(row[2])}</dim>`;
}

export function suggestions(rows, q, markup) {
  return rankRows(rows, q)
    .slice(0, MAX)
    .map((r) => ({ content: pageUrl(r, 'omnibox'), description: describe(r, q, markup) }));
}

/** Where Enter goes: a picked suggestion's URL, the exact match, or the site's search page. */
export function target(rows, text) {
  if (text.startsWith(`${SITE}/`)) return text;
  const top = rankRows(rows, text)[0];
  return isExact(top, text) ? pageUrl(top, 'omnibox') : searchUrl(text, 'omnibox');
}
