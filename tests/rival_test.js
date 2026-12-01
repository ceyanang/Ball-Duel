// Rival Duel and Street Fighter route tests: BALL=sf RUNS=12 node rival_test.js <perk+perk> ...
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(77);
const perks=process.argv.slice(2);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const res={};let errs=0;
for(const EP of ${JSON.stringify(perks)}){const R2={w:0,n:0},names={};
 for(let run=0;run<${+process.env.RUNS||12};run++){AD.ball='${process.env.BALL||'sf'}';AD.wins=3;AD.p=adFresh();AD.rivalLast=false;for(const id of EP.split('+'))if(id!=='none')adPick(ADP.find(x=>x.id===id));
  for(let m=0;m<4;m++){try{const R=adRival();AD.card={d:R.d,tier:'r',boss:false,rival:1,m:R.m,mult:2,mut:[ADMUT[Math.random()*ADMUT.length|0]],cond:[]};if(m==0)names[R.m.list.map(x=>x.id).join(',')]=1;sim=adSim();let n=0;while(!sim.over&&n++<36000)step(H);R2.n++;if(sim.win&&sim.win.team===0)R2.w++}catch(e){errs++;res.err=String(e.stack).slice(0,300)}}}
 res[EP]=Math.round(100*R2.w/Math.max(1,R2.n))+'%';res[EP+'_rv']=Object.keys(names).slice(0,2)}
res.errs=errs;return JSON.stringify(res)})()`,ctx))
