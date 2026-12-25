// Splitting teams and dealing roles, kept apart from the page so deal.test.js can check them: node --test teams/
// Nothing here is random: the page shuffles the names or the pool first.

// How many teams n makes: n is either the number of teams, or the most players on one
const teamCount=(players,n,by)=>by==='size'?Math.ceil(players/n):Math.min(n,players);
// Deals names out in turn, so teams are never more than one player apart
const splitTeams=(names,count)=>Array.from({length:count},(_,t)=>names.filter((_,i)=>i%count===t));

// One role id for each player, with null for everyone left over, or nothing when there are more roles than players
function rolePool(roles,players){
  const pool=roles.flatMap(r=>Array(r.count).fill(r.id));
  return pool.length>players?undefined:pool.concat(Array(players-pool.length).fill(null));
}
// What each player gets to see: {name, role, note, knows}. knows lists the other players whose roles theirs knows about,
// without saying which is which, or is null when their role doesn't know about any. rest names the leftover players' role.
function dealRoles(names,pool,roles,rest){
  return names.map((name,i)=>{
    const r=roles.find(r=>r.id===pool[i]);
    return r?{name,role:r.name,note:r.note,knows:r.knows.length?names.filter((_,j)=>j!==i&&r.knows.includes(pool[j])):null}
      :{name,role:rest,note:'',knows:null};
  });
}
