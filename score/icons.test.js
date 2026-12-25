// Run with: node --test score/
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), vm = require("node:vm");

// icons.js is a plain browser script, so it runs in a context of its own and its functions are read back out
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(__dirname + "/icons.js", "utf8"), ctx);
const { ICONS, okIcon, guessIcon } = vm.runInContext("({ICONS, okIcon, guessIcon})", ctx);

test("names suggest the icon they mean", () => {
  for (const [name, icon] of [["Gold", "coin"], ["gold coins", "coin"], ["Wood", "wood"], ["Victory points", "star"], ["Action Points", "energy"],
    ["Lives", "heart"], ["HP", "heart"], ["Sheep", "animal"], ["Workers", "person"], ["Influence", "crown"], ["Total damage", "sword"]])
    assert.equal(guessIcon(name), icon, name);
  for (const name of ["Zorp", "", "  ", "123", "constructor", "Golden"]) assert.equal(guessIcon(name), "cube", name);
});

test("every icon is complete, and no two share a word", () => {
  const seen = {};
  for (const [id, [label, color, words, outline, detail]] of Object.entries(ICONS)) {
    assert.match(id, /^[a-z]+$/);
    assert.ok(label);
    assert.match(color, /^#[0-9a-f]{6}$/, id);
    assert.match(outline, /^M[-\d.\sMLHVZmlhvz]+$/, id);
    assert.match(detail, /^(M[-\d.\sMLHVZmlhvz]+)?$/, id);
    for (const w of words.split(" ")) { assert.ok(!seen[w], `${w} is in ${seen[w]} and ${id}`); seen[w] = id; }
  }
});

test("only real icons pass", () => {
  assert.ok(okIcon("coin"));
  for (const bad of ["", "constructor", "__proto__", null, undefined, 1, ["coin"], "<img>"]) assert.ok(!okIcon(bad), String(bad));
});
