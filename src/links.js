// Every link carries UTM tags: extension visits arrive with no referrer, so GA4 would file them under Direct.
export const SITE = 'https://hycitadel.com';

const tag = (medium) => `utm_source=hycitadel-extension&utm_medium=${medium}`;

/** The HyCitadel page of a search row. `medium` is "omnibox" or "popup". */
export const pageUrl = (row, medium) => `${SITE}${row[3]}?${tag(medium)}`;

/** The site's search page for a query. */
export const searchUrl = (q, medium) => `${SITE}/search/?q=${encodeURIComponent(q.trim())}&${tag(medium)}`;
