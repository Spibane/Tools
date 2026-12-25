// Run with: node --test teams/
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), vm = require("node:vm");

// deal.js is a plain browser script, so it runs in a context of its own and its functions are read back out
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(__dirname + "/deal.js", "utf8"), ctx);
const { teamCount, splitTeams, rolePool, dealRoles } = vm.runInContext("({teamCount, splitTeams, rolePool, dealRoles})", ctx);
// Values from the other context have their own Array and Object, so they are compared as plain copies
const same = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b);

test("every split uses everyone once, on teams at most one player apart", () => {
  for (let players = 1; players <= 40; players++) for (let n = 1; n <= 12; n++) for (const by of ["teams", "size"]) {
    const names = Array.from({ length: players }, (_, i) => "p" + i), teams = splitTeams(names, teamCount(players, n, by));
    const sizes = teams.map(t => t.length);
    same([...teams.flat()].sort(), [...names].sort());
    assert.ok(Math.min(...sizes) >= 1 && Math.max(...sizes) - Math.min(...sizes) <= 1, `${players} by ${n} ${by}: ${sizes}`);
    if (by === "size") assert.ok(Math.max(...sizes) <= n);
    else assert.equal(teams.length, Math.min(n, players));
  }
});

const ROLES = [
  { id: "wolf", name: "Werewolf", count: 2, note: "", knows: ["wolf"] },
  { id: "seer", name: "Seer", count: 1, note: "Look each night", knows: [] },
  { id: "merlin", name: "Merlin", count: 1, note: "", knows: ["wolf", "seer"] },
];
test("the pool has every role, then leftovers, and nothing when roles outnumber players", () => {
  same(rolePool(ROLES, 6), ["wolf", "wolf", "seer", "merlin", null, null]);
  same(rolePool(ROLES, 4), ["wolf", "wolf", "seer", "merlin"]);
  assert.equal(rolePool(ROLES, 3), undefined);
});
test("players learn who their role knows about, but never themselves", () => {
  same(dealRoles(["Al", "Bo", "Cy", "Di", "Ed"], ["wolf", null, "merlin", "wolf", "seer"], ROLES, "Villager"), [
    { name: "Al", role: "Werewolf", note: "", knows: ["Di"] },
    { name: "Bo", role: "Villager", note: "", knows: null },
    { name: "Cy", role: "Merlin", note: "", knows: ["Al", "Di", "Ed"] },
    { name: "Di", role: "Werewolf", note: "", knows: ["Al"] },
    { name: "Ed", role: "Seer", note: "Look each night", knows: null },
  ]);
});
test("a role that knows about others says so even when there are none, and a shared name isn't mistaken for yourself", () => {
  same(dealRoles(["Al", "Al"], ["wolf", null], ROLES, "Villager")[0].knows, []);
  same(dealRoles(["Al", "Al"], ["wolf", "wolf"], ROLES, "Villager")[0].knows, ["Al"]);
});
