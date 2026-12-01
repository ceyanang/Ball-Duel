// Samples every opponent tier at every stage: node tiertest.js <ball> <runs> <seed>; checks for unfinished fights.
const vm=require('vm');const h=require('./harness.js');
const [,,ball='sword',runs='40',seed='3']=process.argv;
const ctx=h.makeContext(+seed);
console.log(vm.runInContext(`(function(){MUTE=true;Object.assign(ADT,JSON.parse(${JSON.stringify(process.env.ADT||'{}')}));
 const T={};let crash=0;
 for(let run=0;run<${runs};run++){AD.ball=${JSON.stringify(ball)};AD.wins=0;AD.score=0;AD.p=adFresh();
  for(let m=0;m<30;m++){const cards=adCards();const ci=cards.length===1?0:(m%3);// cycle tiers so every tier is sampled at every stage
   AD.card=cards[ci];sim=adSim();let n=0;while(!sim.over&&n++<120*300)step(H);if(!sim.over)crash++;
   const key=(AD.card.boss?'boss':AD.card.tier)+(AD.wins<=2?' early':' late');T[key]=T[key]||[0,0];T[key][1]++;
   const won=sim.win&&sim.win===sim.F[0];if(won)T[key][0]++;
   // keep progressing regardless of result so deeper stages get data
   if(!sim.win)continue;AD.wins++;
   const off=adOffer(AD.card.mult=AD.card.mult),o=off[Math.random()*off.length|0];if(won){AD.p[o.p.id]=+(AD.p[o.p.id]+o.v).toFixed(2);if(AD.p.reload>60)AD.p.reload=60}
   else AD.wins--; if(!won&&m>=3)break;
  }}
 const out={};for(const k of Object.keys(T).sort())out[k]=Math.round(100*T[k][0]/T[k][1])+'% n'+T[k][1];
 return JSON.stringify({crash,out})})()`,ctx));
