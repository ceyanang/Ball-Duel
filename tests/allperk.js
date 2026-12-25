// Crash test: plays 25 Adventure fights (with perks) calling step and draw every few frames. Expect "errs":0
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(8);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const C={fights:0,errs:0,firstErr:null,done:0};
const ids=['spf','sxh','sedge','scspin','seye','sboon','sluck','ssea','spfs','spfd','fmate','spfb'];
for(let m=0;m<25;m++){try{AD.ball='scallywag';AD.p=adFresh();for(const id of ids){if(Math.random()<.7){try{adPick(ADP.find(y=>y.id===id))}catch(e){}}}
 AD.card=adCards()[0];sim=adSim();let n=0;while(!sim.over&&n++<36000){step(H);if(n%5===0){draw()}}C.fights++;if(sim.over)C.done++}
 catch(e){C.errs++;if(!C.firstErr)C.firstErr=String(e.stack).slice(0,300)}}
return JSON.stringify(C)})()`,ctx));
