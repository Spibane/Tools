// Run with: node --test play/
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), vm = require("node:vm");

// The scripts are plain browser scripts, so they run in a context of their own with the site.js helpers they use
const ctx = vm.createContext({
  esc: s => s,
  shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
});
for (const f of ["../../shared/cards.js", "game.js"]) vm.runInContext(fs.readFileSync(__dirname + "/" + f, "utf8"), ctx);
const { newGame, face, avoid, canAvoid, canUseWeapon, value, kind } = vm.runInContext("({newGame, face, avoid, canAvoid, canUseWeapon, value, kind})", ctx);

// A game with a dungeon of our choosing, top first
const rig = deck => { const g = newGame(); g.deck = deck; g.room = [null, null, null, null]; return vm.runInContext("fill", ctx)(g); };

test("the dungeon is 44 cards: 26 monsters, 9 weapons and 9 potions", () => {
  const g = newGame(), all = [...g.deck, ...g.room];
  assert.strictEqual(all.length, 44);
  assert.strictEqual(new Set(all).size, 44);
  const n = k => all.filter(c => kind(c) === k).length;
  assert.deepStrictEqual([n("monster"), n("weapon"), n("potion")], [26, 9, 9]);
  assert.deepStrictEqual([value("A♠"), value("K♣"), value("10♦")], [14, 13, 10]);
});

test("a weapon takes off its value, then only fights monsters up to the last it slew", () => {
  const g = rig(["5♦", "Q♠", "6♣", "6♠", "7♣", "2♥", "3♥", "4♥"]);
  face(g, 0, true);
  assert.strictEqual(g.weapon, "5♦");
  face(g, 1, true);                       // Q: 12 - 5
  assert.strictEqual(g.hp, 13);
  face(g, 2, true);                       // 6 after a Q: fine, 6 - 5
  assert.strictEqual(g.hp, 12);
  // Three faced, so the next room is the 6♠ left over and three more
  assert.deepStrictEqual([...g.room], ["7♣", "2♥", "3♥", "6♠"]);
  assert.ok(canUseWeapon(g, "6♠"));       // equal to the last slain is allowed
  assert.ok(!canUseWeapon(g, "7♣"));
  face(g, 0, true);                       // 7 can't take the weapon, so it's barehanded
  assert.strictEqual(g.hp, 5);
  assert.deepStrictEqual([...g.slain], ["Q♠", "6♣"]);
});

test("one potion a room, never above 20", () => {
  const g = rig(["9♠", "4♥", "5♥", "2♣", "8♥", "3♣", "4♣", "5♣"]);
  face(g, 0, false);                      // 20 - 9 = 11
  face(g, 1, false);                      // +4 = 15
  face(g, 2, false);                      // a second potion this room does nothing
  assert.strictEqual(g.hp, 15);
  face(g, 0, false);                      // new room, the 8♥ in the first slot: +8, capped at 20
  assert.strictEqual(g.hp, 20);
});

test("avoiding sends the room to the bottom, and never twice in a row", () => {
  const g = rig(["2♠", "3♠", "4♠", "5♠", "6♠", "7♠", "8♠", "9♠", "10♠"]);
  assert.ok(canAvoid(g));
  avoid(g);
  assert.deepStrictEqual([...g.room], ["6♠", "7♠", "8♠", "9♠"]);
  assert.deepStrictEqual([...g.deck], ["10♠", "2♠", "3♠", "4♠", "5♠"]);
  assert.ok(!canAvoid(g));
  face(g, 0, false);
  assert.ok(!canAvoid(g));                // not once a card in the room is faced
});

test("scores: health left on a win, plus a last potion at full health; less the monsters left on a death", () => {
  const won = rig(["2♦", "3♥"]);
  face(won, 0, false); face(won, 1, false);
  assert.deepStrictEqual({ ...won.over }, { won: true, score: 23 });
  const dead = rig(["A♠", "K♠", "2♣", "3♣", "4♣"]);
  face(dead, 0, false);                   // 20 - 14 = 6
  face(dead, 1, false);                   // 6 - 13 = -7, with 2, 3 and 4 still in the dungeon
  assert.deepStrictEqual({ ...dead.over }, { won: false, score: -16 });
});

test("random games always end, keeping health between 1 and 20 until then", () => {
  for (let run = 0; run < 500; run++) {
    const g = newGame();
    for (let turn = 0; !g.over; turn++) {
      assert.ok(turn < 200, "game never ended");
      if (canAvoid(g) && Math.random() < 0.2) { avoid(g); continue; }
      const slots = g.room.map((c, i) => c && i).filter(i => i !== null && i !== false);
      face(g, slots[Math.floor(Math.random() * slots.length)], Math.random() < 0.7);
      if (!g.over) assert.ok(g.hp > 0 && g.hp <= 20);
    }
  }
});
