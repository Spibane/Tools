// Totals and places, kept apart from the page so totals.test.js can check them: node --test sheet/
// Gives {total, place} for each player, in the order given. Ties share a place. A player with nothing entered has no
// place (null), so an empty column doesn't lead a game where the lowest total wins.
function standings(players,rows,low){
  const all=players.map(p=>{
    const scores=rows.map(r=>r.scores[p.id]).filter(s=>Number.isFinite(s));
    return {total:Math.round(scores.reduce((a,b)=>a+b,0)*100)/100,played:scores.length>0};
  });
  return all.map(a=>({total:a.total,place:a.played?1+all.filter(b=>b.played&&(low?b.total<a.total:b.total>a.total)).length:null}));
}
