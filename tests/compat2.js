// Opponent-perk sanity: opponents never get two core epics, gated perks only appear with their core. Expect "nbad":0
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(17);
console.log(vm.runInContext(`(function(){MUTE=true;const req={};for(const x of ADP){const m=x.ok&&String(x.ok).match(/p\\.core===['"](\\w+)['"]/);if(m)req[x.id]=m[1]}
 const bad=[];let fights=0,seen=new Set();
 for(const bid of ADROSTER){for(let i=0;i<200;i++){const o=adOppPerks(8+(i%40),true,null,bid);
   if(o.list.filter(x=>x.core).length>1)bad.push(bid+' 2 cores');
   for(const x of o.list){if(req[x.id]){seen.add(x.id);if(o.core!==req[x.id])bad.push(bid+':'+x.id+' needs '+req[x.id]+' has '+o.core)}}
   if(i%25===0){AD.ball='sword';AD.p=adFresh();AD.wins=4;o.hp=100+o.hp;AD.card={d:ALL.find(r=>r.id===bid),tier:'r',boss:false,mult:2,m:o};try{sim=adSim();let k=0;while(!sim.over&&k++<120*60)step(H);fights++}catch(e){bad.push('crash '+bid+' '+e.message)}}}}
 // player side: every locked perk is only offered with its epic
 for(const [id,core] of Object.entries(req)){const x=ADP.find(y=>y.id===id);const p=adFresh();if(x.ok(p))bad.push('offered without epic: '+id)}
 return JSON.stringify({nbad:bad.length,bad:bad.slice(0,8),fights,lockedSeen:seen.size,lockedTotal:Object.keys(req).length})})()`,ctx));
