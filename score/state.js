// Score Pad's saved data, and making it safe to use. state.test.js checks it: node --test score/
// Saved data. players: {id, name, score, time (ms on their clock), color ('#rrggbb')}. start: the score players start at. step: what - and + change.
// counters: {id, name, start, step (what its - and + change), icon (a key of ICONS, or '' for none), color ('#rrggbb', fills the icon)},
// in the order they show, for things players count beside their score. A player's counts are {counter id: number}, and one
// they haven't changed has no entry and shows the counter's start.
// history: newest first, {id (player), c (the counter, or none for the score), delta, to (the number after), at (ms timestamp)};
// quick taps on one number merge.
// timer: {mode ('off', 'turn' or 'shared'), minutes (counts down from this, or null to count up), running, since (ms timestamp
// the clock last started), used (ms on the shared clock), turn (whose clock runs in 'turn' mode), done (clocks that ran out)}.
const STEPS=[1,2,5,10,25,50,100];
const num=x=>Math.round(x*100)/100||0; // 0 for anything that isn't a number
const stepOf=x=>Math.abs(num(x))||1; // a counter's step from what was typed: 1 when it's empty or 0

// The saved data with its gaps filled in. Ids, numbers, icons and colors go into the page's markup unescaped, so any that
// aren't what they should be (from a backup someone else made) are replaced here. Names are escaped where they're shown.
function cleanState(saved){
  const s=Object.assign({players:[],start:0,step:1,counters:[],history:[],timer:{}},saved);
  [...s.players,...s.counters].forEach(x=>{if(!okId(x.id))x.id=uid();});
  s.timer=Object.assign({mode:'off',minutes:null,running:false,since:0,used:0,turn:null,done:[]},s.timer);
  if(!s.players.length)s.players=[1,2].map(i=>({id:uid(),name:'Player '+i,score:0,counts:{},time:0,color:PALETTE[i-1]}));
  s.start=num(s.start);s.step=STEPS.includes(s.step)?s.step:1;
  s.players.forEach((p,i)=>{
    p.score=num(p.score);p.counts=Object.fromEntries(Object.entries(p.counts||{}).map(([id,n])=>[id,num(n)]));
    // Colors used to be a place in PALETTE
    p.color=typeof p.color==='number'&&PALETTE[p.color]||hexColor(p.color)||PALETTE[i%PALETTE.length];
  });
  s.counters.forEach(c=>{
    c.start=num(c.start);c.step=stepOf(c.step);
    if(c.icon!==''&&!okIcon(c.icon))c.icon=guessIcon(c.name);
    c.color=hexColor(c.color)||ICONS[c.icon||'cube'][1];
  });
  s.history=s.history.filter(h=>!h.c||s.counters.some(c=>c.id===h.c));
  s.history.forEach(h=>{h.delta=num(h.delta);h.to=num(h.to);});
  return s;
}
