// Dark Saber checks: each Adventure build does what its card says, Jester drops his state,
// and stacked fights and brawls run with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)},near=(a,b)=>Math.abs(a-b)<.02;
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
const mk=(perks,foeId)=>{AD.ball='darksaber';AD.wins=1;AD.relics=[];AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=900;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
const run=(t,cb)=>{const n=Math.round(t/H);for(let i=0;i<n&&!sim.over;i++){step(H);if(cb)cb()}};
// park both balls (weapons pointing away from each other) so only the thing under test happens
const park=(a,e,d)=>{for(const f of[a,e]){f.vx=f.vy=0;f.spin=0;f.d=Object.assign({},f.d,{spd:0,krm:0})}a.x=150;a.y=300;e.x=150+d;e.y=300;a.ang=e.ang=Math.PI/2;a.ft=99};
ok('in the roster and the shop',ADROSTER.includes('darksaber')&&DSHOP.some(x=>x.id==='darksaber')&&R.some(r=>r.id==='darksaber'));
{const[a,e]=mk(['dspm']);park(a,e,200);a.ang=Math.PI;let h0=e.hp;step(H);ok('Phantom Menace: second blade hits for 75% (got '+(h0-e.hp).toFixed(2)+')',near(h0-e.hp,.75)&&a.force===2);
  run(1);a.ang=Math.PI/2;run(.1);forcePull(a);e.x=350;e.vx=0;a.ang=Math.PI;a.cd=0;h0=e.hp;const w=(5+a.force/2)*.75;step(H);ok('and 75% of a pull hit after a pull (got '+(h0-e.hp).toFixed(2)+')',near(h0-e.hp,w));ok('both blades can parry',segsOf(a).length===2);a.cd=0;a.ang=0;a.pb=0;h0=e.hp;step(H);ok('main blade hits exactly as hard',near(h0-e.hp,.75))}
{const[a,e]=mk(['dslt']);park(a,e,250);const h0=e.hp;a.pb=.01;a.dsW=1;run(.05);ok('Force Lightning fires when a pull is wasted (got '+(h0-e.hp).toFixed(2)+')',near(h0-e.hp,dsPw(a)*a.dsLt)&&sim.DL.length===1);ok('builds no Force on its own',a.force===1);
  const h1=e.hp;run(1);a.pb=.05;a.dsW=1;a.ang=0;e.x=330;step(H);const f1=a.force;run(.5);ok('no lightning after a saber hit',f1===2&&!sim.DL.length)}
{const[a,e]=mk(['dslt']);park(a,e,250);e.x=150;e.y=550;a.pb=.01;a.dsW=1;run(.05);ok('the cone is aimed at the enemy',near(sim.DL[0].a,Math.PI/2));}
{const[a,e]=mk(['dsch']);park(a,e,150);const x0=e.x;let st=0,sl=0;forcePull(a);let x1=0;run(2.5,()=>{if(e.stn>0)st+=H;else if(e.slw>0)sl+=H;if(e.dsCkU>sim.t)x1=e.x});ok('Force Choke stuns for 0.4 s (got '+st.toFixed(2)+')',Math.abs(st-.4)<.03);ok('slowed for about 1 s after (got '+sl.toFixed(2)+')',Math.abs(sl-1)<.05);ok('the pull still drags the choked enemy',x1<x0-5)}
{const[a,e]=mk(['dsmo']);park(a,e,150);a.ang=0;const h0=e.hp;step(H);const h1=e.hp,w=dsPw(a)*3;a.ang=Math.PI/2;ok('Death Moon marks the spot of a hit',h1<h0&&sim.DM.length===1&&near(sim.DM[0].x,e.x));run(.8);const early=e.hp===h1;e.x=sim.DM[0].x;run(.4);ok('it warns first, then hits for 3 pull hits (got '+(h1-e.hp).toFixed(1)+')',early&&near(h1-e.hp,w));ok('the blast does not mark again or build Force',sim.DM.length<=1&&a.force===2);run(1);ok('it clears up',!sim.DM.length)}
{const[a,e]=mk(['dsmo']);park(a,e,150);a.ang=0;step(H);a.ang=Math.PI/2;const h1=e.hp;run(.5);e.x=520;run(.8);ok('stepping out of the circle dodges it',e.hp===h1)}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('darksaber'),4);sim.F[1].hp=sim.F[1].max=900;run(3,()=>draw());j.dsW=1;morph(j,D('jester'),0);ok('Jester morphs in and out clean',j.dsW===undefined&&j.dsCkU===undefined&&!j.dbl)}
const all=ADP.filter(x=>x.b==='darksaber'),cores=all.filter(x=>x.core);ok('four paths',cores.length===4);
for(const c of cores)ok(c.n+' has two or more rares',all.filter(x=>x.r==='r'&&x.ok&&String(x.ok).includes("'"+c.id+"'")).length>=2);
let err='';for(const c of cores)for(const foe of['luchador','delinquent','shinobi','darksaber','shield'])try{AD.ball='darksaber';AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:adOppPerks(14,true,null,foe),mult:1};AD.card.m.hp=260;sim=adSim();let n=0;while(!sim.over&&n++<120*40){step(H);if(n%6===0){draw();for(const f of sim.F)f.adx&&f.adx(f)}for(const f of sim.F)if(!isFinite(f.x+f.y+f.hp+f.ang+f.dmg+f.force))throw new Error('NaN');if((sim.DM||[]).length>8)throw new Error('cap')}for(let i=0;i<40;i++){sim.ko+=H*4;fx(H);draw()}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}
ok('stacked fights run and draw '+err,!err);
err='';try{sim=newSimN(['darksaber','darksaber','jester','darksaber','darksaber','shinobi'].map(D),[0,0,0,1,1,1]);['dspm','dslt',0,'dsch','dsmo'].forEach((c,i)=>{if(c){const p=adFresh();p[c]=1;dsApply(sim.F[i],p)}});let n=0;while(!sim.over&&n++<120*40){step(H);if(n%8===0)draw()}}catch(e){err=String(e.stack).slice(0,200)}ok('six fighters in teams '+err,!err);
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
