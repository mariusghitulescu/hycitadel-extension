import { loadRows, refresh } from './rows.js';
import { suggestions, target } from './omnibox.js';

const api = globalThis.browser ?? globalThis.chrome;
const markup = !api.runtime.getURL('').startsWith('moz-extension:');

api.runtime.onInstalled.addListener(() => refresh());

api.omnibox.setDefaultSuggestion({ description: 'Search HyCitadel: Hytale items, blocks, mobs and commands' });

api.omnibox.onInputChanged.addListener(async (text, suggest) => {
  const rows = await loadRows();
  suggest(suggestions(rows, text, markup));
});

api.omnibox.onInputEntered.addListener(async (text, disposition) => {
  const url = target(await loadRows(), text);
  if (disposition === 'currentTab') api.tabs.update({ url });
  else api.tabs.create({ url, active: disposition === 'newForegroundTab' });
});
