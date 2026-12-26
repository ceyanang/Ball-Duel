// Win-rate sim for Adventure builds. This is how balance is measured (target 70-78%).
//   BALL=<ball> RUNS=<n> node sword_test.js adv <perk+perk> [<perk+perk> ...]
//   SEED=<n> picks the random seed; K='{"NJP":{"tC":6}}' overrides knob objects without editing the game. tune.sh runs several at once.
// Other modes: probe (Scythe weaken check), base (Scythe vs the roster).
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(+process.env.SEED||77);
const mode=process.argv[2];
if(mode==='probe'){console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const sc=ALL.find(r=>r.id==='scythe'),sw=ALL.find(r=>r.id==='sword');const out={};
out.inR=R.some(r=>r.id==='scythe');out.len=sc.len;
sim=newSim(sc,sw);const a=sim.F[0],b=sim.F[1];let first=null,n=0,maxS=0,maxT=0,errs=0,dmgA=null;
while(!sim.over&&n++<36000){try{step(H)}catch(e){errs++;out.err=String(e.stack).slice(0,300);break}
 if(b.wkT>0&&first===null){first={t:+sim.t.toFixed(2),s:b.wkS,T:+b.wkT.toFixed(2),skn:a.skn,dmg:a.dmg}}
 maxS=Math.max(maxS,b.wkS||0);maxT=Math.max(maxT,b.wkT||0)}
out.first=first;out.maxS=+maxS.toFixed(3);out.maxT=+maxT.toFixed(2);out.skn=a.skn;out.aDmg=a.dmg;out.winner=sim.win&&sim.win.d.id;out.t=+sim.t.toFixed(1);out.errs=errs;
// decay check
b.wkT=1;b.wkS=.3;for(let i=0;i<150;i++){b.hp=100;sim.over=false;}
return JSON.stringify(out)})()`,ctx))}
if(mode==='base'){console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const sc=ALL.find(r=>r.id==='scythe');const res={};let errs=0;
for(const r of R){if(r.id==='scythe'||r.sp&&r.id!=='jester')continue;let w=0,N=40,tt=0;
 for(let i=0;i<N;i++){sim=newSim(sc,r);let n=0;try{while(!sim.over&&n++<36000)step(H)}catch(e){errs++;break}
  if(sim.win&&sim.win.d.id==='scythe')w++;tt+=sim.t}
 res[r.id]=Math.round(100*w/N)+'%/'+Math.round(tt/N)+'s'}
return JSON.stringify({res,errs})})()`,ctx))}
if(mode==='adv'){const perks=process.argv.slice(3);console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const origOpp=adOpp;
adOpp=(w,tier,boss,bid)=>{const mine=adPts();const o=adOppPerks(Math.max(1,mine),true,null,bid);o.budget=mine;o.hp=Math.round(HP0+o.hp*HPS);return o};
{const k=${process.env.K||'{}'};for(const n in k)Object.assign(eval(n),k[n])}const res={};let errs=0;if(${+process.env.ADV||0})SKT.adv=${+process.env.ADV||0};if(${+process.env.KG||0})SKT.kg=${+process.env.KG||0};
for(const EP of ${JSON.stringify(perks)}){const R2={w:0,n:0};
 for(let run=0;run<${+process.env.RUNS||20};run++){AD.ball='${process.env.BALL||'sword'}';AD.wins=3;AD.p=adFresh();for(const id of EP.split('+'))if(id!=='none')adPick(ADP.find(x=>x.id===id));
  for(let m=0;m<6;m++){try{AD.card=adCards()[m%3];sim=adSim();let n=0;while(!sim.over&&n++<36000)step(H);R2.n++;if(sim.win&&sim.win.team===0)R2.w++}catch(e){errs++;res.err=String(e.stack).slice(0,300)}}}
 res[EP]=Math.round(100*R2.w/Math.max(1,R2.n))+'%'}
res.errs=errs;return JSON.stringify(res)})()`,ctx))}
