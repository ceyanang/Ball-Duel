// Akuma / World Warrior balance: compares them against an epic + 8 points build. Supports ONLY=, RUNS=, WINS=.
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(21);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});const out={};const pk=id=>adPick(ADP.find(x=>x.id===id));
const fill=(left)=>{for(let g=0;g<60&&left>0;g++){const c=ADP.filter(x=>(!x.b||adPM(x,'sf'))&&!x.po&&!x.core&&x.id!=='nobl'&&(x.r==='c'||x.r==='r')&&COST[x.r]<=left&&(!x.ok||x.ok(AD.p))&&!(x.nb));if(!c.length)break;const y=c[Math.random()*c.length|0];pk(y.id);left-=COST[y.r]}};
const cfgs={akuma:()=>{pk('sats');for(let i=0;i<4;i++)pk('tempt');AD.p.fate=null},denjin:()=>{pk('sats');for(let i=0;i<4;i++)pk('resist');AD.p.fate=null;fill(0)},shinku:()=>{pk('shinku');fill(8)},dkick:()=>{pk('dkick');fill(8)},sats:()=>{pk('sats');fill(8)},focus:()=>{pk('focus');fill(8)}};
for(const k in cfgs){if(!${JSON.stringify((process.env.ONLY||'akuma,denjin,shinku,dkick,sats,focus').split(','))}.includes(k))continue;let w=0,n=0,errs=0,pts=0;for(let run=0;run<${+process.env.RUNS||20};run++){AD.ball='sf';AD.wins=${+process.env.WINS||3};AD.p=adFresh();cfgs[k]();if(k==='akuma'||k==='denjin')fill(0);pts+=adPts();
 AD.card=adCards()[1];try{sim=adSim();let s=0;while(!sim.over&&s++<40000)step(H);n++;if(sim.win&&sim.win.team===0)w++}catch(e){errs++}}
 out[k]=Math.round(100*w/n)+'% pts'+(pts/n).toFixed(1)+(errs?' ERR'+errs:'')}
return JSON.stringify(out)})()`,ctx))
