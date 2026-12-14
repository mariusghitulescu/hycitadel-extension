// Ranking for the rows of https://hycitadel.com/search-index.json: [name, id, kind, url, icon?].
// Same order as the site's own search (hycitadel-site src/lib/search.ts, rankRows); keep the two in step.

/** Exact id first, then exact name, then names that start with the query, then rows containing every word. */
export function rankRows(rows, q) {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  const words = s.split(/\s+/);
  const scored = [];
  for (const r of rows) {
    const name = r[0].toLowerCase();
    const id = r[1].toLowerCase();
    let score = -1;
    if (id === s) score = 0;
    else if (name === s) score = 1;
    else if (name.startsWith(s)) score = 2;
    else if (words.every((w) => name.includes(w) || id.includes(w) || r[2].toLowerCase().includes(w))) score = 3;
    if (score >= 0) scored.push([score, r]);
  }
  return scored.sort((a, b) => a[0] - b[0] || a[1][0].localeCompare(b[1][0])).map((x) => x[1]);
}

/** True when the top row is the thing the user typed (its exact name or game id). */
export const isExact = (row, q) => {
  const s = q.trim().toLowerCase();
  return !!row && (row[0].toLowerCase() === s || row[1].toLowerCase() === s);
};
