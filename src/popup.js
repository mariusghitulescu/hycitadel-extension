import { loadRows } from './rows.js';
import { rankRows } from './search.js';
import { pageUrl, searchUrl, SITE } from './links.js';

const api = globalThis.browser ?? globalThis.chrome;
const SHOW = 30;
const q = document.getElementById('q');
const list = document.getElementById('hits');
const status = document.getElementById('status');
const all = document.getElementById('all');
let rows = [];
let active = -1;

function open(url, background = false) {
  api.tabs.create({ url, active: !background });
  if (!background) window.close();
}

function setActive(i) {
  const links = list.querySelectorAll('a');
  if (!links.length) return;
  active = (i + links.length) % links.length;
  links.forEach((a, n) => a.classList.toggle('active', n === active));
  links[active].scrollIntoView({ block: 'nearest' });
}

function render() {
  const text = q.value;
  const hits = rankRows(rows, text);
  active = -1;
  list.replaceChildren(
    ...hits.slice(0, SHOW).map((r) => {
      const a = document.createElement('a');
      a.href = pageUrl(r, 'popup');
      const name = document.createElement('span');
      name.textContent = r[0];
      const kind = document.createElement('span');
      kind.className = 'kind';
      kind.textContent = r[2];
      a.append(name, kind);
      a.addEventListener('click', (e) => {
        e.preventDefault();
        open(a.href, e.ctrlKey || e.metaKey || e.button === 1);
      });
      const li = document.createElement('li');
      li.append(a);
      return li;
    }),
  );
  if (hits.length) setActive(0);
  all.href = text.trim() ? searchUrl(text, 'popup') : `${SITE}/search/?utm_source=hycitadel-extension&utm_medium=popup`;
  if (!text.trim()) status.textContent = 'Type a name or an ID.';
  else if (!hits.length) status.textContent = 'Nothing matches. Try part of the name, or an ID.';
  else status.textContent = hits.length > SHOW ? `${hits.length} matches; showing the first ${SHOW}.` : '';
}

q.addEventListener('input', render);
q.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
});
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const link = list.querySelectorAll('a')[active];
  if (link) open(link.href);
  else if (q.value.trim()) open(searchUrl(q.value, 'popup'));
});
all.addEventListener('click', (e) => { e.preventDefault(); open(all.href); });

loadRows()
  .then((r) => { rows = r; render(); })
  .catch(() => (status.textContent = "Search couldn't load. Try again later."));
