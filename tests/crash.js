// Draw-loop crash test for one ball/perk (edit the ball and perk ids inside).
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(3);
console.log(vm.runInContext(`(function(){MUTE=true;if(typeof getComputedStyle==="undefined")globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});const errs=[];AD.ball='hammer';AD.wins=3;AD.p=adFresh();adPick(ADP.find(x=>x.id==='thor'));
for(let m=0;m<8&&errs.length<3;m++){AD.card=adCards()[0];sim=adSim();let n=0;while(!sim.over&&n++<36000){step(H);if(n%3===0){try{draw()}catch(e){errs.push(String(e)+' '+e.stack.split('\\n').slice(0,3).join('|'))}}}}
return JSON.stringify(errs)})()`,ctx));
