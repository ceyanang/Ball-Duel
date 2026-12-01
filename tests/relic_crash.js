// Every relic on every Adventure ball, fights run with draw(); then each full set on a few balls. Expect errs 0
// (unfinished about 6-9% is normal: Adventure has no sudden death).
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(4);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const C={fights:0,errs:0,firstErr:null,unfinished:0};
const fight=(ball,ids)=>{try{AD.relics=[];AD.load={};AD.rid=1;AD.run={};AD.p=adFresh();AD.ball=ball;AD.wins=6;
  for(const id of ids){const x={u:AD.rid++,id,age:0,rf:0,bk:0};AD.relics.push(x);adEquip(ball,x)}
  adRelicStart(ball);const cards=adCards();AD.card=cards[Math.random()*cards.length|0];sim=adSim();let n=0;
  while(!sim.over&&n++<120*90){step(H);if(n%7===0)draw()}C.fights++;if(!sim.over)C.unfinished++}
 catch(e){C.errs++;if(!C.firstErr)C.firstErr=ball+' '+ids.join(',')+' '+String(e.stack).slice(0,300)}};
for(const b of ADROSTER)for(const d of RLC)fight(b,[d.id]);
for(const b of ['sword','sf','wizard','hammer','jester','roadrager','scythe'])for(const S of RSETS)fight(b,RLC.filter(x=>x.set===S.id).map(x=>x.id));
return JSON.stringify(C)})()`,ctx));
