// Miner checks: each Adventure build does what its card says, Jester keeps his flat gain and drops Miner state,
// and full fights (hero and opponent Miners, all perks) run with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)};
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
const mk=(perks,foeId)=>{AD.ball='miner';AD.wins=1;AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=900;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
const run=(t,cb)=>{const n=Math.round(t/H);for(let i=0;i<n&&!sim.over;i++){step(H);if(cb)cb()}};
// park both balls so only the thing under test moves
const park=(a,e)=>{for(const f of[a,e]){f.vx=f.vy=0;f.spin=0;f.d=Object.assign({},f.d,{spd:0})}a.x=100;a.y=300;e.x=450;e.y=300;a.ang=e.ang=Math.PI/2};
for(const[p,n]of[[['mnld'],6],[['mnld','mnfr'],5]]){const[a]=mk(p);let bad=0;for(let i=0;i<=n*20;i++){const q=(a.gmN||[0,0,0,0,0]).slice();mine(a);const big=a.gmN[3]+a.gmN[4]>q[3]+q[4];if(i%n===0&&!big)bad++}ok('the first and every '+n+'th gem after it is Diamond or better',!bad)}
{const[a]=mk([]);let c=0;for(let i=0;i<4000;i++)mine(a);c=a.gmN[0]/4000;ok('no perk: gem odds unchanged (Copper '+(100*c).toFixed(0)+'%)',Math.abs(c-.49)<.03&&a.mnG===undefined)}
{const[a]=mk(['mngd','mngd']);for(let i=0;i<4000;i++)mine(a);ok('Copper Sifter turns Copper into Gold',Math.abs(a.gmN[0]/4000-.392)<.03&&Math.abs(a.gmN[2]/4000-.248)<.03)}
{const[a]=mk(['mnkg']);const d=a.dmg;mine(a);const i=a.gmN.findIndex(x=>x);ok('Polished Gems adds 10%',Math.abs(a.dmg-d-GEMS[i].d*1.1)<1e-9)}
{const[a,e]=mk(['mncv']);park(a,e);mnDig(a,8,300);const n=sim.RKS.length,h0=e.hp,cd=a.cd;run(.7);const early=e.hp===h0;run(.4);ok('Cave-In drops 2 rocks',n===2);ok('rocks warn first, then hit',early&&e.hp<h0);ok('rocks do not dig gems or use his swing',!a.gmN&&!(a.cd>0));ok('no stun without Bonk',!(e.stn>0))}
{const[a,e]=mk(['mncv','mncr','mncs']);park(a,e);mnDig(a,8,300);ok('Loose Ceiling adds a rock',sim.RKS.length===3);let m=0,t=0;run(1.6,()=>{m=Math.max(m,e.stn||0);if(e.stn>0)t+=H});ok('Bonk stuns for 0.3 seconds (max '+m.toFixed(2)+')',m>0&&m<=.3)}
{const[a,e]=mk(['mnct']);park(a,e);mnDig(a,40,300);ok('a wall dig sends a cart',sim.CRT.length===1);mnDig(a,40,300);ok('only one per cooldown',sim.CRT.length===1);const h0=e.hp;let v=0;run(1,()=>{v=Math.max(v,e.vx)});ok('cart hits for double damage (got '+(h0-e.hp).toFixed(2)+')',Math.abs(h0-e.hp-2*a.dmg)<.01);ok('cart shoves away',v>600);ok('cart is gone after the crash',!sim.CRT.length);run(4.2);const w=a.mnCtC>0;run(1.2);ok('ready again after 6 seconds',w&&!(a.mnCtC>0))}
{const[a,e]=mk(['mnct'],'shield');park(a,e);e.ang=Math.PI;mnDig(a,170,300);const h0=e.hp;run(1);ok('a Shield sends the cart back',e.hp===h0&&a.hp<a.max)}
{const[a,e]=mk(['mnld']);park(a,e);a.x=a.r+10;a.ang=Math.PI;a.lockA=a.ang;a.mc=-1;a.stn=1;run(.9);const n=(a.gmN||[]).reduce((x,y)=>x+y,0);ok('a stunned Miner does not dig (got '+n+')',n<=1)}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('miner'),4);const d0=j.dmg;j.d.up(j);ok('Jester as Miner keeps his flat +1',d0===5&&j.dmg===6&&!j.gmN);sim.F[1].hp=sim.F[1].max=900;run(2,()=>draw());j.mnG=3;j.mnCtC=1;morph(j,D('jester'),0);ok('Jester drops Miner state',j.mnG===undefined&&j.mnCtC===undefined&&!j.d.mi);run(1,()=>draw())}
let err='';const all=ADP.filter(x=>x.b==='miner'),cores=all.filter(x=>x.core);
for(const c of cores)ok(c.n+' has two or more rares',(()=>{const p=adFresh();c.a(p);p.core=c.id;return all.filter(x=>x.r==='r'&&x.ok&&x.ok(p)&&!x.ok(adFresh())).length>=2})());
for(const c of cores)for(const foe of['luchador','delinquent','photographer','miner'])try{AD.ball='miner';AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:adOppPerks(14,true,null,foe),mult:1};AD.card.m.hp=160;sim=adSim();let n=0;while(!sim.over&&n++<120*40){step(H);if(n%6===0)draw();for(const f of sim.F)if(!isFinite(f.x+f.y+f.hp+f.ang+f.dmg))throw new Error('NaN');if((sim.RKS||[]).length>24||(sim.CRT||[]).length>6||(sim.GSP||[]).length>36)throw new Error('cap')}for(let i=0;i<40;i++){sim.ko+=H*4;fx(H);draw()}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}
ok('stacked fights run and draw '+err,!err);
try{sim=newSimN(['miner','sword','bow','miner','jester','bard'].map(D),[0,0,0,1,1,1]);sim.F.forEach(f=>{if(f.d.mi){f.mnCv=3;f.mnCs=.3;f.mnCt=1;f.mnCtM=1;f.mnCtF=1;f.mnCtZ=1;f.mnCtD=2}});let n=0;while(!sim.over&&n++<120*40){step(H);if(n%8===0)draw()}ok('six fighters in teams',1)}catch(e){ok('six fighters in teams '+String(e.stack).slice(0,200),0)}
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
