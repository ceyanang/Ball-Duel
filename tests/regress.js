// Deterministic duel regression: runs a fixed set of 1v1 fights and prints winners, times and HP,
// so you can diff before and after a change.
const vm=require('vm');const h=require('./harness.js');
const ctx=h.makeContext(77);
// SKIP=id,id takes balls out of the roster first, so older pairings can still be compared after adding a ball
const skip=(process.env.SKIP||'').split(',').filter(Boolean);
if(skip.length)vm.runInContext(`for(const id of ${JSON.stringify(skip)}){const i=R.findIndex(r=>r.id===id);if(i>=0)R.splice(i,1)}`,ctx);
console.log(vm.runInContext(`(function(){MUTE=true;const out=[];const ids=R.map(r=>r.id);
 for(let i=0;i<ids.length;i++){const A=R[i],B=R[(i*7+3)%R.length];if(A===B)continue;
  sim=newSim(A,B);let k=0;while(!sim.over&&k++<120*150)step(H);
  out.push(A.id+'-'+B.id+':'+(sim.win?sim.win.d.id:'draw')+':'+Math.round(sim.t*100)+':'+sim.F.map(f=>Math.round(f.hp*10)).join(','))}
 return out.join('|')})()`,ctx));
