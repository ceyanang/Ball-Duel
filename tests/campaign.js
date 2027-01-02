// Multi-run campaign bot: plays N runs in a row with the real relic economy (boss drops, wear, dust, diamond repair, coin caches).
//   BALL=sword CAMP=12 RUNS=12 POL=y SEED=3 CAP=40 node campaign.js      (NOREL=1 for the no-relic baseline)
const vm = require('vm');
const h = require('./harness.js');
const ctx = h.makeContext(+(process.env.SEED || 3));
const cfg = JSON.stringify({ ball: process.env.BALL || 'sword', camps: +(process.env.CAMP || 12), runs: +(process.env.RUNS || 12), pol: process.env.POL || 'y', cap: +(process.env.CAP || 40), norel: !!process.env.NOREL, nobuy: !!process.env.NOBUY });
const out = vm.runInContext(`(function(C){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
  const agg=[];for(let i=0;i<C.runs;i++)agg.push({w:[],rp:[],eq:0,broke:0,drops:0,bag:[],reach10:0,reach5:0,reach15:0});let errs=0,firstErr=null,fights=0;
  for(let camp=0;camp<C.camps;camp++){
    AD.relics=[];AD.load={};AD.dust=0;AD.rid=1;AD.coins=0;AD.dia=0;AD.rr=0;AD.err=0;AD.best=0;AD.bestScore=0;AD.inv={rev:0,head:0,luck:0,charm:0};AD.unl=[];
    for(let run=0;run<C.runs;run++){
      try{
        // spend: repair broken relics with diamonds, then buy caches with coins
        if(!C.norel){
          for(let g=0;g<20;g++){const br=AD.relics.filter(x=>x.bk).sort((a,b)=>'lerc'.indexOf(RDEF(a).r)-'lerc'.indexOf(RDEF(b).r));let did=false;for(const x of br){if(AD.dia>=RFIX[RDEF(x).r]){adRepair(x);did=true;break}}if(!did)break}
          if(!C.nobuy)for(let g=0;g<20;g++){const it=[...RCACHE].reverse().find(i=>AD.coins>=i.c);if(!it)break;adBuyCache(it)}
          // equip the best (highest rarity, then freshest) relic per slot
          AD.load[C.ball]={};
          for(const s of RSL){const c=AD.relics.filter(x=>!x.bk&&RDEF(x).s===s).sort((a,b)=>'lerc'.indexOf(RDEF(a).r)-'lerc'.indexOf(RDEF(b).r)||(a.age-b.age));if(c.length)adEquip(C.ball,c[0])}
        }
        const bagBefore=AD.relics.filter(x=>!x.bk).length;
        adStartRun(C.ball);
        const rp=AD.p.rp||0;
        const first=AD.perks[Math.random()*AD.perks.length|0];adPick(first);AD.first=false;
        let guard=0;
        while(guard++<400){
          const cards=adCards();let idx=cards.length===1?0:cards[0].boss?Math.random()<.5?0:1:C.pol==='y'?1:C.pol==='r'?2:C.pol==='g'?0:(AD.wins%3);
          AD.card=cards[idx];sim=adSim();let k=0;while(!sim.over&&k++<120*300)step(H);fights++;
          if(!sim.win)continue;
          const w=sim.win.team===0;adResolve(sim.win);
          if(!w)break;
          if(AD.wins>=C.cap){adLose();break}
          if(AD.run.last)AD.run.last=0;
          adPick(adOffer()[0]);
        }
        const a=agg[run],L=AD.rlog||{broke:[],drops:[]};
        a.w.push(AD.wins);a.rp.push(rp);a.eq+=(AD.run.relics||[]).length;a.broke+=L.broke.length;a.drops+=L.drops.length;a.bag.push(bagBefore);
        if(AD.wins>=5)a.reach5++;if(AD.wins>=10)a.reach10++;if(AD.wins>=15)a.reach15++;
      }catch(e){errs++;if(!firstErr)firstErr=String(e.stack).slice(0,500)}
    }
  }
  const mean=a=>a.length?a.reduce((t,v)=>t+v,0)/a.length:0;
  return JSON.stringify({errs,firstErr,fights,rows:agg.map((a,i)=>({run:i+1,wins:+mean(a.w).toFixed(1),rp:+mean(a.rp).toFixed(1),eq:+(a.eq/Math.max(1,a.w.length)).toFixed(1),bag:+mean(a.bag).toFixed(1),drops:+(a.drops/Math.max(1,a.w.length)).toFixed(2),broke:+(a.broke/Math.max(1,a.w.length)).toFixed(2),r5:Math.round(100*a.reach5/Math.max(1,a.w.length)),r10:Math.round(100*a.reach10/Math.max(1,a.w.length)),r15:Math.round(100*a.reach15/Math.max(1,a.w.length))}))})
})(${cfg})`, ctx);
const o = JSON.parse(out);
console.log('errs', o.errs, 'fights', o.fights, o.firstErr || '');
console.log('run  wins  relicPts equipped bag drops/run broke/run  reach5 reach10 reach15');
for (const r of o.rows) console.log(String(r.run).padStart(3), String(r.wins).padStart(6), String(r.rp).padStart(8), String(r.eq).padStart(8), String(r.bag).padStart(5), String(r.drops).padStart(9), String(r.broke).padStart(9), String(r.r5).padStart(7) + '%', String(r.r10).padStart(6) + '%', String(r.r15).padStart(6) + '%');
