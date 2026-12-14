import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rankRows, isExact } from '../src/search.js';
import { pageUrl, searchUrl } from '../src/links.js';
import { describe, suggestions, target } from '../src/omnibox.js';

const rows = [
  ['Iron Sword', 'Weapon_Sword_Iron', 'weapon', '/items/weapon-sword-iron/', 1],
  ['Iron Ore', 'Ore_Iron', 'ore block', '/items/ore-iron/', 1],
  ['Cauldron', 'Alchemy_Cauldron', 'decoration block', '/items/alchemy-cauldron/', 1],
  ['Trork <Chief>', 'Trork_Chief', 'mob', '/mobs/trork-chief/'],
];

test('ranks exact id, exact name, prefix, then all-words matches', () => {
  assert.deepEqual(rankRows(rows, 'ore_iron').map((r) => r[1]), ['Ore_Iron']);
  assert.deepEqual(rankRows(rows, 'iron').map((r) => r[0]), ['Iron Ore', 'Iron Sword']);
  assert.deepEqual(rankRows(rows, 'sword iron').map((r) => r[0]), ['Iron Sword']);
  assert.deepEqual(rankRows(rows, 'decoration').map((r) => r[0]), ['Cauldron']);
  assert.deepEqual(rankRows(rows, '   '), []);
});

test('isExact matches the name or the id, case-insensitively', () => {
  assert.ok(isExact(rows[2], ' cauldron '));
  assert.ok(isExact(rows[0], 'WEAPON_SWORD_IRON'));
  assert.ok(!isExact(rows[0], 'iron'));
  assert.ok(!isExact(undefined, 'iron'));
});

test('links carry the UTM tags and encode the query', () => {
  assert.equal(pageUrl(rows[0], 'popup'), 'https://hycitadel.com/items/weapon-sword-iron/?utm_source=hycitadel-extension&utm_medium=popup');
  assert.equal(searchUrl(' iron & gold ', 'omnibox'), 'https://hycitadel.com/search/?q=iron%20%26%20gold&utm_source=hycitadel-extension&utm_medium=omnibox');
});

test('omnibox descriptions: escaped markup for Chrome, plain text for Firefox', () => {
  assert.equal(describe(rows[0], 'sword', true), 'Iron <match>Sword</match> <dim>weapon</dim>');
  assert.equal(describe(rows[3], 'trork', true), '<match>Trork</match> &lt;Chief&gt; <dim>mob</dim>');
  assert.equal(describe(rows[3], 'chief mob', true), 'Trork &lt;Chief&gt; <dim>mob</dim>');
  assert.equal(describe(rows[0], 'sword', false), 'Iron Sword (weapon)');
});

test('suggestions are capped and point at pages', () => {
  const many = Array.from({ length: 20 }, (_, i) => [`Iron Thing ${i}`, `T${i}`, 'item', `/items/t${i}/`]);
  const s = suggestions(many, 'iron', true);
  assert.equal(s.length, 8);
  assert.equal(s[0].content, pageUrl(many[0], 'omnibox'));
});

test('Enter opens a picked URL, the exact match, or the search page', () => {
  const picked = pageUrl(rows[1], 'omnibox');
  assert.equal(target(rows, picked), picked);
  assert.equal(target(rows, 'Cauldron'), pageUrl(rows[2], 'omnibox'));
  assert.equal(target(rows, 'iron'), searchUrl('iron', 'omnibox'));
  assert.equal(target(rows, 'https://evil.example/'), searchUrl('https://evil.example/', 'omnibox'));
});
