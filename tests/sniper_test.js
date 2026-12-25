// Sniper checks: each Adventure build does what its card says, Jester can morph in and out of Sniper cleanly,
// and full fights (hero and opponent Snipers, all perks) run with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)};
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
// a real Adventure fight against a sturdy Sword, with the enemy parked if asked
const mk=(perks,foeId)=>{AD.ball='sniper';AD.wins=1;AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=900;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
const run=(t,cb)=>{const n=Math.round(t/H);for(let i=0;i<n&&!sim.over;i++){step(H);if(cb)cb()}};
{const[a]=mk([]),f0=a.fcd,[b]=mk(['snar']);ok('assault rifle fires 10x faster',Math.abs(f0/b.fcd-10)<1e-9);fireB(b);ok('assault rifle bullets deal 90% less',Math.abs(sim.B[sim.B.length-1].mu-.1)<1e-9)}
{const[a,e]=mk(['snls']);a.vx=a.vy=e.vx=e.vy=0;a.spin=0;e.spin=0;a.x=100;a.y=300;e.x=450;e.y=300;a.ang=0;a.ft=.7;step(H);const on=.7-a.ft;a.ang=Math.PI/2;a.ft=.7;step(H);const off=.7-a.ft;ok('laser sight speeds the timer up only on target',on>off*1.1&&Math.abs(off-H)<1e-9);a.spin=2;e.d=Object.assign({},e.d,{spd:0});const turn=ang=>{a.x=100;a.y=300;e.x=450;e.y=300;a.ang=ang;a.ft=.7;step(H);const q=a.ang;step(H);return Math.abs(a.ang-q)};const slow=turn(0),free=turn(Math.PI/2);ok('laser sight slows the turn only on target',Math.abs(slow/free-SNP.lsS)<.01)}
{const[a,e]=mk(['sncr']);a.x=100;a.y=300;e.x=450;e.y=300;a.ang=0;fireB(a);let max=0,t=0;run(6,()=>{a.ft=9;max=Math.max(max,e.stn||0);if(e.stn>0)t+=H});ok('cripple shot stuns for 3 seconds (got '+t.toFixed(2)+')',Math.abs(t-3)<.05&&max<=3)}
{const[a,e]=mk(['snsp']);let corner=0,shot=0,was=null;a.snGT=.01;run(3,()=>{if(a.snG&&a.snG.ph===1&&Math.min(a.x,W-a.x)<a.r+30&&Math.min(a.y,W-a.y)<a.r+30)corner=1;for(const p of sim.B)if(p.o===a&&was&&was.ph===1&&!a.snG){const d=Math.atan2(e.y-a.y,e.x-a.x);if(Math.cos(d-p.a)>.95)shot=1}was=a.snG&&{ph:a.snG.ph}});ok('spy gear reaches a corner',corner);ok('spy gear fires at the enemy',shot)}
{const[a]=mk(['snsp']);a.snGT=.01;run(.05);const mid=!!a.snG;a.lockA=a.ang;a.stn=1;run(1.5);ok('a stun cancels the grapple',mid&&!a.snG&&Math.hypot(a.vx,a.vy)<600)}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('sniper'),4);fireB(j);ok('Jester as Sniper scales and shoots',j.dmg===19&&sim.B.length===1);sim.F[1].hp=sim.F[1].max=900;run(2,()=>draw());j.snG={};j.snGT=1;morph(j,D('jester'),0);ok('Jester drops Sniper state',j.snG===undefined&&j.snGT===undefined&&!j.d.sn);run(1,()=>draw())}
let err='';const all=ADP.filter(x=>x.b==='sniper'),cores=all.filter(x=>x.core);
for(const c of cores)for(const foe of['luchador','delinquent','shield','sniper'])try{AD.ball='sniper';AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:Object.assign(adOppPerks(14,true,null,foe),{}),mult:1};AD.card.m.hp=160;sim=adSim();let n=0;while(!sim.over&&n++<120*40){step(H);if(n%6===0)draw();for(const f of sim.F)if(!isFinite(f.x+f.y+f.hp+f.ang))throw new Error('NaN')}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}
ok('stacked fights run and draw '+err,!err);
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
