// Run with: node --test picker/
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), vm = require("node:vm");

// games.js is a plain browser script, so it runs in a context of its own and its functions are read back out
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(__dirname + "/games.js", "utf8"), ctx);
const { parseLine, parseCSV, fromBGG, fits, choose, DAY } = vm.runInContext("({parseLine, parseCSV, fromBGG, fits, choose, DAY})", ctx);
// Values from the other context have their own Array and Object, so they are compared as plain copies
const same = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b);

test("lines are read up to however much they say", () => {
  const read = line => { const g = parseLine(line); return [g.name, g.min, g.max, g.time, g.tags.join("+")]; };
  same(read("Catan, 3-4, 90, trading, classic"), ["Catan", 3, 4, 90, "trading+classic"]);
  same(read("Hey, That's My Fish!, 2–4, 20 min"), ["Hey, That's My Fish!", 2, 4, 20, ""]);
  same(read("Ticket to Ride, 1910, 2-5"), ["Ticket to Ride, 1910", 2, 5, null, ""]);
  same(read("7 Wonders"), ["7 Wonders", null, null, null, ""]);
  same(read("Codenames, 4+, party"), ["Codenames", 4, null, null, "party"]);
  same(read("Patchwork, 2, 30,"), ["Patchwork", 2, 2, 30, ""]);
  same(read("Tash-Kalar, Arena"), ["Tash-Kalar, Arena", null, null, null, ""]);
});
test("CSV fields can hold commas, quotes and line breaks", () => {
  same(parseCSV('\uFEFFa,b\r\n"x, ""y""","1\n2"\r\n\r\n,z'), [["a", "b"], ['x, "y"', "1\n2"], ["", "z"]]);
});
test("a BoardGameGeek export gives the games owned, without expansions", () => {
  const csv = "objectname,objectid,numplays,own,minplayers,maxplayers,playingtime,maxplaytime,minplaytime,itemtype\n" +
    '"Hey, That\'s My Fish!",1,3,1,2,4,20,20,20,standalone\nCatan: Seafarers,2,0,1,3,4,60,60,60,expansion\n' +
    "Wished For,3,0,0,1,4,60,60,60,standalone\nNo Times,4,0,1,2,0,0,0,0,standalone\nLong,5,0,1,1,5,60,120,60,standalone\n";
  same(fromBGG(csv).map(g => [g.name, g.min, g.max, g.time, g.played]),
    [["Hey, That's My Fish!", 2, 4, 20, 3], ["No Times", 2, null, null, 0], ["Long", 1, 5, 120, 0]]);
  assert.equal(fromBGG("name,score\nSam,4"), null);
  assert.equal(fromBGG(""), null);
});
test("games fit by players, time, tags and when they were last played", () => {
  const now = 100 * DAY, any = { players: null, time: null, tags: [], recent: "any" };
  const g = { min: 2, max: 4, time: 60, tags: ["co-op", "light"], played: 1, last: now - 10 * DAY }, blank = { min: null, max: null, time: null, tags: [], played: 0, last: null };
  const ok = (game, want) => fits(game, { ...any, ...want }, now);
  same([1, 2, 4, 5].map(players => ok(g, { players })), [false, true, true, false]);
  same([45, 60, 90].map(time => ok(g, { time })), [false, true, true]);
  same([["light"], ["light", "co-op"], ["light", "party"]].map(tags => ok(g, { tags })), [true, true, false]);
  same([7, 10, 30, "never"].map(recent => ok(g, { recent })), [true, true, false, false]);
  assert.ok(ok(blank, { players: 9, time: 5, recent: "never" }) && ok(blank, { recent: 90 }) && ok(g, {}));
});
test("picking again leaves the games on show until there is nothing else", () => {
  same(choose(["a", "b", "c", "d"], ["a", "b"], 2), ["c", "d"]);
  same(choose(["a", "b", "c"], ["a", "b"], 2), ["c", "a"]);
  same(choose(["a"], ["a"], 3), ["a"]);
});
