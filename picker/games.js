// Reading lists of games and choosing from them, kept apart from the page so games.test.js can check it: node --test picker/
// A game is {name, min, max (players), time (the most minutes it takes), tags, played (times), last (ms timestamp)}.
// A number that isn't known is null, and never rules a game out.
const DAY=864e5;

// A typed or pasted line: "Catan, 3-4, 90, trading". The players ("2-4", "4" or "3+") mark where the name ends, so a name
// can have commas in it. A line without them is all name.
function parseLine(line){
  const parts=line.split(',').map(s=>s.trim()),i=parts.findIndex((p,i)=>i&&/^\d{1,2}(\s*[-–]\s*\d{1,2}|\s*\+)?$/.test(p));
  if(i<0)return {name:line.trim(),min:null,max:null,time:null,tags:[]};
  const [a,b]=parts[i].match(/\d+/g).map(Number),rest=parts.slice(i+1),timed=/^\d+/.test(rest[0]||'');
  return {name:parts.slice(0,i).join(', '),min:a,max:parts[i].includes('+')?null:b??a,time:timed?parseInt(rest[0]):null,tags:rest.slice(timed?1:0).filter(Boolean)};
}
// A CSV file as rows of fields. Quoted fields can hold commas, line breaks and doubled quotes.
function parseCSV(text){
  const rows=[[]];let field='',quoted=false;
  const s=text.replace(/^\uFEFF/,'');
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(quoted){if(c!=='"')field+=c;else if(s[i+1]==='"'){field+='"';i++;}else quoted=false;}
    else if(c==='"')quoted=true;
    else if(c===','){rows.at(-1).push(field);field='';}
    else if(c==='\n'){rows.at(-1).push(field);field='';rows.push([]);}
    else if(c!=='\r')field+=c;
  }
  rows.at(-1).push(field);
  return rows.filter(r=>r.length>1||r[0]);
}
// The games in a BoardGameGeek collection export: the ones you own, without expansions. Null when the file isn't one.
function fromBGG(text){
  const [head,...rows]=parseCSV(text),at=name=>(head||[]).findIndex(h=>h.trim().toLowerCase()===name);
  const col=Object.fromEntries(['objectname','minplayers','maxplayers','playingtime','maxplaytime','own','itemtype','numplays'].map(n=>[n,at(n)]));
  if(col.objectname<0)return null;
  // BoardGameGeek writes 0 for what it doesn't know
  const get=(r,n)=>(r[col[n]]||'').trim(),num=(r,n)=>parseInt(get(r,n))||null;
  return rows.filter(r=>get(r,'objectname')&&(col.own<0||get(r,'own')==='1')&&get(r,'itemtype')!=='expansion')
    .map(r=>({name:get(r,'objectname'),min:num(r,'minplayers'),max:num(r,'maxplayers'),time:num(r,'maxplaytime')??num(r,'playingtime'),tags:[],played:num(r,'numplays')||0}));
}

// Whether a game suits: enough and not too many players, time for it, every tag, and not played too lately.
// recent is 'any', 'never' (only games never played) or a number of days it mustn't have been played in.
function fits(g,{players,time,tags,recent},now){
  return (!players||((g.min??0)<=players&&(g.max??Infinity)>=players))&&(!time||(g.time??0)<=time)&&tags.every(t=>g.tags.includes(t))&&
    (recent==='any'||(recent==='never'?!g.played:!g.last||now-g.last>=recent*DAY));
}
// The first count ids of a shuffled pool, leaving the ones already on show until last, so picking again gives something new
const choose=(pool,shown,count)=>[...pool.filter(id=>!shown.includes(id)),...pool.filter(id=>shown.includes(id))].slice(0,count);
