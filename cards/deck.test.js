// Run with: node --test cards/
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), vm = require("node:vm");

// The scripts are plain browser scripts, so they run in a context of their own with the one site.js helper they use
const ctx = vm.createContext({ splitLines: t => t.split("\n").map(s => s.trim()).filter(Boolean) });
for (const f of ["../shared/cards.js", "deck.js"]) vm.runInContext(fs.readFileSync(__dirname + "/" + f, "utf8"), ctx);
const { customCards, buildDeck } = vm.runInContext("({customCards, buildDeck})", ctx);
const plain = a => JSON.parse(JSON.stringify(a));

test("custom cards: one a line, with x3 or ×3 for copies", () => {
  assert.deepStrictEqual(plain(customCards("Fireball x3\n\n  Shield  \nMix3\nx2\nBolt ×2\nNone x0")),
    ["Fireball", "Fireball", "Fireball", "Shield", "Mix3", "x2", "Bolt", "Bolt", "None"]);
});

test("a deck is the standard 52, jokers and custom cards, once for each copy", () => {
  const d = buildDeck({ std: true, jokers: 2, copies: 2, custom: "Wild x2" });
  assert.strictEqual(d.length, 2 * (52 + 2 + 2));
  assert.strictEqual(new Set(d).size, 52 + 2);
  assert.strictEqual(buildDeck({ std: false, jokers: 0, copies: 3, custom: "" }).length, 0);
});
