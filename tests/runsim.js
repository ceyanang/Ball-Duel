// Full-run Adventure bot. Prints the death-round distribution (where the wall is).
//   BALL=sword RUNS=60 POL=y SEED=5 RELICS="rrrr" node runsim.js
// RELICS format: rarity letters per slot w,a,h,t, e.g. "rrrr" (4 rares), "cccc", "eeee", "llll", "set:iron", "" for none
const vm = require('vm');
const h = require('./harness.js');
const ctx = h.makeContext(+(process.env.SEED || 5));
const cfg = JSON.stringify({
  ball: process.env.BALL || 'sword', runs: +(process.env.RUNS || 40), pol: process.env.POL || 'y',
  relics: process.env.RELICS || '', cap: +(process.env.CAP || 40), fresh: process.env.FRESH || '', depth: process.env.DEPTH,
});
vm.runInContext(`function relicTestSetup(ball,spec){AD.relics=[];AD.load={};AD.rid=1;AD.dust=0;if(!spec){adRelicStart(ball);return}
  if(spec.startsWith('set:')){const sid=spec.slice(4);for(const s of RSL){const d=RLC.find(x=>x.set===sid&&x.s===s);const x={u:AD.rid++,id:d.id,age:0,rf:0,bk:0};AD.relics.push(x);adEquip(ball,x)}}
  else for(let i=0;i<4;i++){const c=spec[i];if(c==='-')continue;const pool=RLC.filter(x=>x.s===RSL[i]&&x.r===c&&!x.set);const d=pool[Math.random()*pool.length|0];const x={u:AD.rid++,id:d.id,age:0,rf:0,bk:0};AD.relics.push(x);adEquip(ball,x)}
  adRelicStart(ball)}`, ctx);
const out = vm.runInContext(`(function(C){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
  const hist={},pts={},rpts={};let errs=0,total=0,firstErr=null,reach={5:0,10:0,15:0,20:0,25:0},n=0,fights=0;
  for(let run=0;run<C.runs;run++){
    try{
      AD.ball=C.ball;AD.wins=0;AD.score=0;AD.p=adFresh();AD.run={};AD.phase='perk';AD.first=true;AD.rivalLast=false;AD.inv={rev:0,head:0,luck:0,charm:0};
      if(typeof relicTestSetup==='function')relicTestSetup(C.ball,C.relics);
      const first=ADP.filter(x=>x.r==='e'&&(!x.b||adPM(x,C.ball))&&(!x.ok||x.ok(AD.p))).sort(()=>Math.random()-.5).slice(0,3);
      adPick(first[0]);AD.first=false;
      let guard=0;
      while(guard++<400){
        const cards=adCards();let idx=cards.length===1?0:cards[0].boss?Math.random()<.5?0:1:C.pol==='y'?1:C.pol==='r'?2:C.pol==='g'?0:(AD.wins%3);
        AD.card=cards[idx];sim=adSim();let k=0;while(!sim.over&&k++<120*300)step(H);fights++;
        if(!sim.win)continue; // draw: replay
        const w=sim.win.team===0;adResolve(sim.win);
        if(!w)break;
        if(AD.wins>=C.cap)break;
        AD.card=AD.card;const off=adOffer();adPick(off[0]);
      }
      const wns=AD.wins;hist[wns]=(hist[wns]||0)+1;n++;for(const t of [5,10,15,20,25])if(wns>=t)reach[t]++;
      pts[wns]=(pts[wns]||0)+adPts();
    }catch(e){errs++;if(!firstErr)firstErr=String(e.stack).slice(0,400)}
  }
  const keys=Object.keys(hist).map(Number).sort((a,b)=>a-b);
  const mean=keys.reduce((t,k)=>t+k*hist[k],0)/Math.max(1,n);
  return JSON.stringify({n,errs,firstErr,mean:+mean.toFixed(2),reach:Object.fromEntries(Object.entries(reach).map(([k,v])=>[k,Math.round(100*v/Math.max(1,n))+'%'])),hist:Object.fromEntries(keys.map(k=>[k,hist[k]])),fights})
})(${cfg})`, ctx);
console.log(out);
