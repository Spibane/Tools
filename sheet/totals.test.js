// Run with: node --test sheet/
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), vm = require("node:vm");

// totals.js is a plain browser script, so it runs in a context of its own and its function is read back out
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(__dirname + "/totals.js", "utf8"), ctx);

const players = ["a", "b", "c"].map(id => ({ id }));
// Each player's result as "total/place"
const run = (rows, low) => ctx.standings(players, rows.map(scores => ({ scores })), low).map(s => s.total + "/" + s.place).join(" ");

test("adds up each column and ranks the highest first", () => {
  assert.equal(run([{ a: 10, b: 5, c: 1 }, { a: -4, b: 5, c: 0 }], false), "6/2 10/1 1/3");
});
test("lowest wins turns the places around", () => {
  assert.equal(run([{ a: 10, b: 5, c: 1 }], true), "10/3 5/2 1/1");
});
test("ties share a place and the next one is skipped", () => {
  assert.equal(run([{ a: 7, b: 7, c: 3 }], false), "7/1 7/1 3/3");
});
test("a blank column has no place, but a 0 does", () => {
  assert.equal(run([{ a: 5, b: 0 }], true), "5/2 0/1 0/null");
  assert.equal(run([], false), "0/null 0/null 0/null");
});
test("decimals add up cleanly, and values that aren't numbers are left out", () => {
  assert.equal(run([{ a: 0.1, b: "9" }, { a: 0.2, b: 2 }], false), "0.3/2 2/1 0/null");
});
