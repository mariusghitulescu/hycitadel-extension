# HyCitadel Search for Hytale

A browser extension that looks up Hytale items, blocks, mobs and commands on [hycitadel.com](https://hycitadel.com/).

**Install:** [Chrome Web Store](https://chromewebstore.google.com/detail/hycitadel-search-for-hyta/ejbchhgnndnmgaijliogblcnlfgogbjb)
(also works in Edge). Firefox Add-ons: in review.

- **Address bar:** type `hy`, a space, then a name or a game ID (`hy iron sword`, `hy Ore_Iron`). Pick a suggestion to
  open its page, or press Enter to open the exact match or the search results.
- **Toolbar button:** the same search in a popup. Arrow keys move, Enter opens.

It searches a copy of `https://hycitadel.com/search-index.json`. A copy is bundled at build time, so it works on first
use, and it refreshes from the site at most once a day. The only permission is `storage`. It reads no pages and collects
nothing. The site sends `Access-Control-Allow-Origin: *` on the index, so no host permission is needed.

Links carry `utm_source=hycitadel-extension&utm_medium=omnibox|popup`. HyCitadel is a fan site and is not affiliated
with Hypixel Studios. It shows no game art.

## Build

    npm test
    node build.mjs            # fetches the live index; or: node build.mjs --index path/to/search-index.json

This writes `build/chrome/` (also the Edge package), `build/firefox/` and a zip of each. Bump `version` in
`manifest.base.json` before every store upload. `src/search.js` copies the site's ranking (`hycitadel-site`
`src/lib/search.ts`), so keep the two in step.

Try it unpacked: in Chrome, open `chrome://extensions`, turn on Developer mode, choose "Load unpacked" and pick
`build/chrome`. In Firefox, open `about:debugging`, then This Firefox, then "Load Temporary Add-on", and pick
`build/firefox/manifest.json`.

Store listing copy and images: `store/`.

## Licence

MIT, see `LICENSE`. The HyCitadel name and icon are not covered by the licence.
