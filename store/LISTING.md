# Store listing copy

Paste-ready text for the Chrome Web Store (and later Edge and Firefox). Images in this folder:
`shot-1.png` and `shot-2.png` (1280x800 screenshots), `promo-440x280.png` (small promo tile). The upload
is `build/hycitadel-chrome-<version>.zip` (`npm run build`).

IP rule (hermes `projects/hytale/data-source-and-ip.md`): "Hytale" only descriptively, no game art, nothing
that suggests endorsement. Keep the not-affiliated line.

## Store listing tab

**Summary** comes from the manifest `description` (114 of 132 chars).

**Description:**

```
Look up anything in Hytale without leaving the tab you're on.

Type hy and a space in the address bar, then a name: iron sword, kweebec, copper ore. Suggestions appear as you type, and Enter takes you to that page on HyCitadel. The toolbar button opens the same search in a small popup.

What it covers
- Every item, block, plant, mob, zone and command HyCitadel lists: over 4,500 entries.
- Exact names come first, then names that start with what you typed, then everything else that matches.
- Press Enter on an exact name to open its page. Anything else opens the full search on hycitadel.com.

Fast and private
- The search index sits inside the extension and refreshes once a day, so results appear instantly, even offline.
- What you type stays on your device. The extension collects no data and has no analytics.
- Its only permission is storage. It cannot read the pages you visit.

HyCitadel (hycitadel.com) is a free Hytale database that updates itself when the game updates.

HyCitadel is a fan site, not affiliated with or endorsed by Hypixel Studios. Hytale is a trademark of Hypixel Studios.
```

**Category:** Lifestyle > Games. **Language:** English.
**Official URL:** hycitadel.com (verified in Search Console). **Homepage URL:** https://hycitadel.com/extension/ **Support URL:** https://hycitadel.com/extension/#support
**Privacy policy URL** (Privacy tab, not Store listing): https://hycitadel.com/privacy/

## Privacy tab

**Single purpose:**

```
Search the HyCitadel Hytale database from the address bar (keyword "hy") or the toolbar popup, and open the result on hycitadel.com.
```

**Permission justification, storage:**

```
Caches the public HyCitadel search index (item and block names and their page addresses) so searches run instantly on the device. Nothing the user types or visits is stored.
```

**Remote code:** No, I am not using remote code. (The extension downloads only a JSON data file, never code.)

**Data usage:** tick nothing in the list of collected data. Tick all three certifications.

**Privacy policy URL:** https://hycitadel.com/privacy/ (has a section on the extension).

## Distribution tab

Free, Public, all regions.

## Test instructions

None needed: no login, no account. Type `hy iron sword` in the address bar.
