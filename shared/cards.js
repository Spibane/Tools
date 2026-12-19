// Playing cards, for the Cards tool and the card games. Pages load it after site.js, with shared/cards.css.
// A card is kept as its label: "A♠", "10♥", "Joker", or any text for a card of your own.
const SUITS = ["♠", "♥", "♦", "♣"];
const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const SUIT_NAMES = { "♠": "Spades", "♥": "Hearts", "♦": "Diamonds", "♣": "Clubs" };
const RANK_NAMES = { A: "Ace", J: "Jack", Q: "Queen", K: "King" };
const standardDeck = () => SUITS.flatMap(s => RANKS.map(r => r + s));
// [rank, suit] of a standard card, or null for a joker or a card of your own
const rankSuit = c => { const m = /^(A|[2-9]|10|J|Q|K)([♠♥♦♣])$/.exec(c); return m && [m[1], m[2]]; };
const cardName = c => { const rs = rankSuit(c); return rs ? (RANK_NAMES[rs[0]] || rs[0]) + " of " + SUIT_NAMES[rs[1]] : c; };

// A card as markup. tag is its element (a button to make it pressable), attrs go on it as they are, and down draws its back,
// in the color back if given. label replaces what a screen reader says for it.
function cardFace(c, { tag = "span", attrs = "", down = false, back = "", label = "" } = {}) {
  const rs = !down && rankSuit(c), red = rs && (rs[1] === "♥" || rs[1] === "♦");
  const corner = b => `<span class="pc-corner${b}" aria-hidden="true">${rs[0]}<br>${rs[1]}</span>`;
  const body = down ? "" : rs ? corner("") + `<span class="pc-mid" aria-hidden="true">${rs[1]}</span>` + corner(" b")
    : `<span class="pc-text" aria-hidden="true">${esc(c)}</span>`;
  const cls = "pcard" + (down ? " down" : red ? " red" : "");
  return `<${tag} class="${cls}"${tag === "span" ? ' role="img"' : ""}${back ? ` style="--back:${back}"` : ""} ${attrs} aria-label="${esc(label || (down ? "Face-down card" : cardName(c)))}">${body}</${tag}>`;
}
