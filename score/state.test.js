// Run with: node --test score/
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), vm = require("node:vm");

// These are plain browser scripts, so they run in a context of their own. site.js needs a page from its first
// document line on, so only the helpers above that are run.
const read = f => fs.readFileSync(__dirname + "/" + f, "utf8"), ctx = vm.createContext({});
for (const code of [read("../shared/site.js").split("\ndocument.")[0], read("icons.js"), read("state.js")]) vm.runInContext(code, ctx);
const clean = saved => JSON.parse(JSON.stringify(vm.runInContext("cleanState", ctx)(saved)));

test("a tampered backup's markup never survives in what the page draws unescaped", () => {
  const bad = '"><img src=x onerror=alert(1)>';
  const s = clean({ start: bad, step: bad,
    players: [{ id: bad, name: "Sam", score: bad, color: bad, counts: { g: bad } }],
    counters: [{ id: "g", name: "Gold", start: bad, step: bad, icon: bad, color: bad }, { id: bad, name: "Wood", start: 1 }],
    history: [{ id: "a", delta: bad, to: bad }, { id: "a", c: "g", delta: bad, to: bad }, { id: "a", c: bad, delta: 1, to: 1 }] });
  assert.ok(!JSON.stringify(s).includes("<"), JSON.stringify(s));
  assert.equal(s.history.length, 2);
});

test("good data is kept as it was", () => {
  const saved = { start: 2, step: 5, players: [{ id: "a", name: "Sam", score: -1.5, time: 9, color: "#123456", counts: { g: 4 } }],
    counters: [{ id: "g", name: "Gold", start: 3, step: 0.5, icon: "", color: "#ffffff" }],
    history: [{ id: "a", c: "g", delta: 1, to: 4, at: 1, set: false }],
    timer: { mode: "turn", minutes: 5, running: true, since: 1, used: 0, turn: "a", done: [] } };
  assert.deepEqual(clean(saved), saved);
});

test("older saves and empty ones get what they lack", () => {
  const s = clean({ players: [{ id: "a", name: "Sam", score: 1, color: 1 }], counters: [{ id: "g", name: "Gold", start: 3 }] });
  assert.deepEqual([s.players[0].color, s.players[0].counts, s.counters[0].icon, s.counters[0].step], ["#74c0fc", {}, "coin", 1]);
  assert.equal(clean(undefined).players.length, 2);
});
