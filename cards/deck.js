// Builds the Cards tool's deck from its settings. A plain script, so the tests can load it too.
// Custom cards are one a line, and "Fireball x3" (or ×3) is three of them.
function customCards(text) {
  return splitLines(text).flatMap(line => {
    const m = /^(.+?)\s+[x×](\d+)$/i.exec(line);
    return m ? Array(Math.min(Math.max(+m[2], 1), 100)).fill(m[1]) : [line];
  });
}
// Every card the settings ask for: the standard 52, the jokers, then the custom cards, all of it once for each copy
function buildDeck({ std, jokers, copies, custom }) {
  const one = [...(std ? standardDeck() : []), ...Array(jokers).fill("Joker"), ...customCards(custom)];
  return Array.from({ length: copies }, () => one).flat();
}
