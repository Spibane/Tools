// Your own groupings, kept by hand. Refreshing forms.js never changes this file.
//
// How to write an entry:
//   "Irisal"            - the base form
//   "Prismana Iris"     - the Prismana form
//   "Highland Iris"     - a regional form (form name, then species name)
//
// A form listed here shows only when that category's checkbox is ticked.
// Keepsakes get their own boxes; event specials stay in Aniilog order.
// Forms numbered #10001 and up that aren't listed here count as event specials.
//
// Spelling must match forms.js. The page warns you about any entry it can't find.

const CATEGORIES = {
  // Season 1 keepsake exclusives
  keepsake: [
    "Prismana Inferlupa",
    "Prismana Melloblum",
    "Prismana Glynsera",
    "Prismana Waleetle",
    "Dazmand",
    "Fulmintis",
    "Sparkelf",
    "Hoptail",
    "Hypnyto",
    "Jaguaraun",
    "Prismana Pouchwisp",
    "Prismana Royalby",
    "Prismana Jeburst",
    "Prismana Glameep",
  ],

  // Season 2 keepsake exclusives
  keepsake2: [
    "Prismana Scrubbit",
    "Prismana Jartillary",
    "Prismana Stromp",
    "Prismana Stashix",
    "Frostwingel",
    "Conchkid",
  ],

  // One-time event specials (no duplicates possible)
  event: [
    "Prismana Somniwing",
    "Prismana Iris",
    "Prismana Irisal",
    "Prismana Sherro",
    "Prismana Fenmane",
    "Besauce",
    "Prismana Infergon",
    "Prismana Fulmintis",
    "Prismana Hypnyto",
    "Prismana Ekrim",
    "Prismana Sparkelf",
    "Prismana Irisalis",
    "Prismana Malevsera",
    "Prismana Frostwingel",
    "Starfrost Shining Conchkid",
    "Prismana Tempestra",
  ],

  // Pick one: a player can only own one form from each group, so each group shares one tile,
  // placed where the first form would be.
  pickOne: [
    ["Prismana Iris", "Prismana Irisal"],
    ["Lunara", "Helion"],
  ],

  // Gender forms: these forms come as both ♂ and ♀. Shown as two tiles when the gender checkbox is ticked.
  genders: [
    "Budclaw",
    "Mudflat Budclaw",
    "Mudflat Shrubclaw",
  ],

  // Exclude: forms the source data lists but that don't exist in the game. They're left out entirely.
  exclude: [
    "Somniwing", // only exists as Prismana Somniwing, a one-time event
  ],
};
