// Icons for Score Pad's counters, and guessing one from a counter's name. icons.test.js checks them: node --test score/
// Each is drawn on a 24 by 24 grid with cut corners, like the site's logo:
// name (its id in saved data, so don't change it): [label, the color it starts with, words that suggest it, outline path, detail path].
// The outline is filled with the counter's color. The detail is lines over that fill, in black or white, whichever shows.
const ICONS={
  coin:['Coin','#ffd43b','gold coin money cash dollar credit silver','M8 2h8l6 6v8l-6 6H8l-6-6V8z','M12 7v10'],
  gem:['Gem','#66d9e8','gem jewel diamond crystal ruby emerald sapphire','M6 3h12l4 6-10 13L2 9z','M4 9h16'],
  wood:['Wood','#d8b48a','wood log lumber timber plank','M5 5h14l3 4v6l-3 4H5l-3-4V9z','M9 6v12M13 10h6M12 14h4'],
  stone:['Stone','#b8bec4','stone rock ore iron metal coal steel','M7 4h8l6 7v6l-4 3H6l-4-4v-5z','M10 9l3 3v4'],
  brick:['Brick','#ff8787','brick clay','M2 5h20v14H2z','M3 12h18M9 6v6M15 12v6'],
  wheat:['Wheat','#ffd43b','wheat grain corn crop hay','M12 22v-6M12 2l3 4-3 4-3-4zM4 7l8 4v5l-8-4zM20 7l-8 4v5l8-4z',''],
  food:['Food','#ff8787','food apple fruit ration meal bread meat','M12 8V3M12 8l4-2 5 4v6l-4 6h-3l-2-1-2 1H7l-4-6v-6l5-4z','M7 12v3'],
  fish:['Fish','#74c0fc','fish','M2 12l6-6h5l4 4 5-4v12l-5-4-4 4H8z','M8 10v3'],
  animal:['Animal','#dfe3e6','animal sheep wool cow cattle pig horse livestock','M6 17v5M13 17v5M5 4h9l4 4v6l-3 4H5l-3-4V8zM16 5h4l3 3-2 5h-4l-2-4z',''],
  tree:['Tree','#8ce99a','tree forest nature','M12 18v4M12 2l7 9h-3l5 7H3l5-7H5z',''],
  leaf:['Leaf','#8ce99a','leaf plant herb seed flower','M4 20V10l6-7h10v10l-7 7z','M6 18l9-10'],
  water:['Water','#74c0fc','water rain oil fuel','M12 2l7 10v5l-4 5H9l-4-5v-5z','M9 13v3l2 2'],
  fire:['Fire','#ffa94d','fire heat flame','M13 2l1 6 3-2 3 7v4l-4 5H8l-4-5v-5l4-5 2 3z','M12 14l-2 3 2 2'],
  energy:['Energy','#ffd43b','energy power action electricity charge stamina bolt','M14 2L4 14h7l-2 8 11-13h-7z',''],
  heart:['Heart','#ff8787','heart health hp life live hit hitpoint','M7 3h2l3 3 3-3h2l5 5v4L12 22 2 12V8z',''],
  shield:['Shield','#74c0fc','shield armor armour defense defence block','M3 5l9-3 9 3v8l-9 9-9-9z','M12 6v12'],
  sword:['Sword','#b8bec4','sword attack damage strength weapon might military','M22 2v5L12 17l-5-5L17 2zM4 11l9 9M8 16l-5 5',''],
  skull:['Skull','#dfe3e6','skull death kill poison corruption curse wound','M6 2h12l4 5v6l-4 3v6H6v-6l-4-3V7z','M8 8v4M16 8v4M12 17v4'],
  star:['Star','#ffd43b','star victory vp point prestige fame glory renown reputation experience xp','M12 2l3 7h7l-5.5 5 2 8-6.5-4.5L5.5 22l2-8L2 9h7z',''],
  crown:['Crown','#b197fc','crown king queen royal influence','M2 6l5 4 5-7 5 7 5-4-2 14H4z','M5 16h14'],
  flag:['Flag','#ff8787','flag territory control objective capture','M5 2v20M5 3h15l-4 5 4 5H5z',''],
  person:['Person','#ffa94d','person people worker villager population citizen meeple unit troop soldier army crew','M9 2h6l2 3v3l-2 3H9L7 8V5zM7 14h10l4 4v4H3v-4z',''],
  house:['House','#d8b48a','house building home settlement city town castle','M12 2l10 9h-3v11H5V11H2z','M12 21v-6'],
  card:['Card','#dfe3e6','card hand deck','M5 2h11l4 4v16H5z','M9 9h7M9 14h7'],
  book:['Book','#74c0fc','book knowledge lore research tech technology culture','M2 4h8l2 2 2-2h8v16h-8l-2 2-2-2H2z','M12 7v13'],
  flask:['Flask','#b197fc','flask potion science elixir mana magic','M9 2h6v7l6 10-2 3H5l-2-3L9 9z','M7 16h10'],
  gear:['Gear','#b8bec4','gear machine part scrap supply material tool','M9.8 4.3L9.9 1.2L14.1 1.2L14.2 4.3L17.6 6.2L20.3 4.8L22.4 8.4L19.8 10.1L19.8 13.9L22.4 15.6L20.3 19.2L17.6 17.8L14.2 19.7L14.1 22.8L9.9 22.8L9.8 19.7L6.4 17.8L3.7 19.2L1.6 15.6L4.2 13.9L4.2 10.1L1.6 8.4L3.7 4.8L6.4 6.2z','M12 9l3 1.5v3L12 15l-3-1.5v-3z'],
  hourglass:['Hourglass','#66d9e8','hourglass time turn round day','M5 2h14v4l-5 6 5 6v4H5v-4l5-6-5-6z',''],
  cube:['Cube','#ffa94d','cube goods resource token','M12 2l9 5v10l-9 5-9-5V7z','M4 7.5l8 4.5 8-4.5M12 12v9'],
  square:['Square','#ff8787','square','M3 3h18v18H3z',''],
  triangle:['Triangle','#8ce99a','triangle','M12 3l10 18H2z',''],
  diamond:['Rhombus','#f783ac','rhombus','M12 2l10 10-10 10L2 12z',''],
};
const okIcon=s=>typeof s==='string'&&Object.hasOwn(ICONS,s);

// The icon a name suggests, going by its first word that means something here, or a cube: "Victory points" gives star
function guessIcon(name){
  for(const w of String(name).toLowerCase().match(/\p{L}+/gu)||[])
    for(const [id,icon] of Object.entries(ICONS)){const words=icon[2].split(' ');if(words.includes(w)||words.includes(w.replace(/s$/,'')))return id;}
  return 'cube';
}

// An icon as markup, for ids that are okIcon and '#rrggbb' colors. It's hidden from screen readers: the counter's name is always beside it.
const iconSvg=(id,color)=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"'+(color?' style="--ic:'+color+';--ic-ink:'+inkOn(color)+'"':'')+'>'+
  '<path d="'+ICONS[id][3]+'"/>'+(ICONS[id][4]?'<path class="ic-d" d="'+ICONS[id][4]+'"/>':'')+'</svg>';
