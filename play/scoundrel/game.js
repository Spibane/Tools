// Scoundrel, by Zach Gage and Kurt Bieg: the rules, kept apart from the page so the tests can play them.
// A game is plain data, saved as it is: deck (the dungeon, top first), room (4 slots, null once faced), weapon and the
// monsters it has slain, hp, faced and potion (cards faced and whether a potion has worked, this room), avoided (whether
// the last room was avoided), last (the last card faced) and over ({won, score} once it ends).
const MAX_HP = 20;
const value = c => ({ A: 14, J: 11, Q: 12, K: 13 })[rankSuit(c)[0]] || +rankSuit(c)[0];
const kind = c => ({ "♠": "monster", "♣": "monster", "♦": "weapon", "♥": "potion" })[rankSuit(c)[1]];

// The dungeon is a standard deck without its red faces and red aces: 26 monsters, 9 weapons and 9 potions
function newGame() {
  const deck = shuffle(standardDeck().filter(c => !/^[AJQK][♥♦]$/.test(c)));
  return fill({ deck, room: [null, null, null, null], weapon: null, slain: [], hp: MAX_HP, avoided: false, last: null, over: null });
}
// The next room: a card left over stays in its slot, and the rest come off the top of the dungeon
function fill(g) { g.room = g.room.map(c => c || g.deck.shift() || null); g.faced = 0; g.potion = false; return g; }

// Only a full room you haven't touched, and never two rooms in a row
const canAvoid = g => !g.over && !g.avoided && !g.faced && g.room.every(Boolean);
// A weapon that has slain can only fight monsters up to the value of the last one it slew
const canUseWeapon = (g, c) => !!g.weapon && (!g.slain.length || value(c) <= value(g.slain[g.slain.length - 1]));
// What facing a card would do to your health: what it costs for a monster, what it heals for a potion
const damage = (g, c, withWeapon) => withWeapon && canUseWeapon(g, c) ? Math.max(0, value(c) - value(g.weapon)) : value(c);
const healing = (g, c) => g.potion ? 0 : Math.min(MAX_HP - g.hp, value(c));

function avoid(g) {
  if (!canAvoid(g)) return g;
  g.deck.push(...g.room);
  g.room = [null, null, null, null];
  g.avoided = true;
  return fill(g);
}

// Faces the card in room slot i; a monster is fought with the weapon when withWeapon is set and the weapon can take it.
// Returns what happened, in a few words.
function face(g, i, withWeapon) {
  const c = g.room[i];
  if (!c || g.over) return "";
  const k = kind(c), v = value(c);
  let said;
  g.room[i] = null; g.faced++; g.avoided = false; g.last = c;
  if (k === "weapon") { g.weapon = c; g.slain = []; said = "Equipped the " + cardName(c); }
  else if (k === "potion") {
    const heal = healing(g, c);
    said = g.potion ? "No effect: one potion a room" : "Healed " + heal;
    g.hp += heal; g.potion = true;
  } else {
    const dmg = damage(g, c, withWeapon);
    if (withWeapon && canUseWeapon(g, c)) g.slain.push(c);
    g.hp -= dmg;
    said = "Took " + dmg;
  }
  const left = g.room.filter(Boolean).length;
  if (g.hp <= 0) {
    // Dead: your health less every monster still in the dungeon
    g.over = { won: false, score: g.hp - [...g.deck, ...g.room.filter(Boolean)].filter(x => kind(x) === "monster").reduce((s, x) => s + value(x), 0) };
  } else if (!left && !g.deck.length) {
    // Out: your health, plus the potion if it was the last card and you were at full health
    g.over = { won: true, score: g.hp + (g.hp === MAX_HP && k === "potion" ? v : 0) };
  } else if (left === 1 && g.deck.length) fill(g);
  return said;
}
