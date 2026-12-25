// Serpent checks: body, cuts, apples, Jester, the three Adventure builds, and crowded fights with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(11);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)};
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
// a straight body: head at x 420, tail trailing off to the left, enemy parked out of the way
const lay=(a,e)=>{a.x=420;a.y=300;a.vx=1;a.vy=0;a.cd=0;a.srP=[];for(let x=60;x<=420;x+=7)a.srP.push({x,y:300});e.x=80;e.y=530;e.vx=e.vy=0;e.spin=0;e.ang=1.57};
const mk=(perks,foeId)=>{AD.ball='serpent';AD.wins=1;AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=900;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
{sim=newSim(D('serpent'),D('unarmed'));const[a,e]=sim.F;lay(a,e);step(H);ok('the body trails behind the head',a.srS.length===srLen(a)||a.srS.length>9);
 const n=srLen(a),d=a.dmg,h0=e.hp;e.x=a.srS[4].x;e.y=300-e.r-8;e.vy=300;step(H);ok('touching the body hurts',e.hp<h0);ok('a hit makes it longer and stronger',srLen(a)===n+1&&a.dmg>d);ok('runners bounce off the body',e.vy<0);
 a.hp=100;const m=srLen(a);hit(e,a,1,1,1,20);ok('a heavy blow to the head knocks segments off',srLen(a)===m-SRX.pop2);hit(e,a,1,1,1,1);ok('a light one does not',srLen(a)===m-SRX.pop2)}
{sim=newSim(D('serpent'),D('sword'));const[a,e]=sim.F;a.srN=16;lay(a,e);step(H);const q=a.srS[11];e.x=q.x;e.y=300+e.r+60;e.ang=-1.571;a.srC=0;step(H);ok('a blade across the body chops the end off (now '+srLen(a)+')',srLen(a)<16&&srLen(a)>=SRX.min);ok('the lost pieces become apples',sim.AP.length>0);
 const p=sim.AP[0];p.t=1;sim.AP=[p];p.x=a.x;p.y=a.y;const n=srLen(a);step(H);ok('eating an apple grows it back',srLen(a)===n+1&&!sim.AP.length);
 srApple(a,{x:e.x,y:e.y});sim.AP[0].t=1;e.hp=50;step(H);ok('the enemy heals from one',e.hp===51)}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('serpent'),4);ok('Jester as Serpent scales',srLen(j)===SRX.n0+4&&Math.abs(j.dmg-4-4*SRX.g)<.01);for(let i=0;i<120;i++)step(H);morph(j,D('jester'),0);ok('Jester drops Serpent state',['srP','srS','srN','srH','srC'].every(k=>j[k]===undefined))}
{const[a,e]=mk(['srco']);e.x=300;e.y=300;a.x=150;a.y=300;a.srN=17;a.srP=[];for(let i=0;i<=90;i++){const t=-3.14+i*-.0698;a.srP.unshift({x:300+Math.cos(t)*95,y:300+Math.sin(t)*95})}a.x=300-95;e.vx=e.vy=0;srLay(a);srEpic(a,sim,H,1);ok('Constrictor squeezes and slows',e.srQz>sim.t&&e.slw>0&&e.srQk>.3)}
{const[a,e]=mk(['srhy']);lay(a,e);step(H);srCut(a,9);ok('Hydra: a cut piece grows a head',(sim.HY||[]).length===1);srCut(a,8);srCut(a,8);srPop(a);step(H);ok('at most 2 heads',sim.HY.length<=2);const h0=e.hp;for(let i=0;i<120*4;i++){a.cd=9;step(H)}ok('heads hunt on their own',e.hp<h0);sim.HY.forEach(p=>p.l=0);step(H);ok('heads fade out',sim.HY.length===0)}
{const[a,e]=mk(['srvn']);let bit=0;for(let i=0;i<120*12&&!bit;i++){step(H);if(e.srPs>sim.t)bit=1}ok('Venom: the strike bites and poisons',bit&&e.bld>0&&e.slw>0)}
let err='',shut=0;const chk=()=>{for(const f of sim.F){if(!isFinite(f.x+f.y+f.hp+f.vx))throw new Error('NaN '+f.d.id);if(!f.dead&&(f.x<-5||f.y<-5||f.x>W+5||f.y>W+5))shut++}if((sim.AP||[]).length>60||(sim.HY||[]).length>12)throw new Error('list too long')};
const all=ADP.filter(x=>x.b==='serpent'),cores=all.filter(x=>x.core);
for(const c of cores)for(const foe of['luchador','delinquent','shield','serpent','spaceknight','rapier','photographer','druid'])try{AD.ball='serpent';AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:Object.assign(adOppPerks(14,true,null,foe),{}),mult:1};AD.card.m.hp=160;sim=adSim();let n=0;while(!sim.over&&n++<120*12){step(H);if(n%12===0){draw();for(const f of sim.F)adStat(f)}chk()}for(let i=0;i<20;i++){step(H);draw()}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,300)}
try{sim=newSimN(['serpent','serpent','sword','jester','bow','shinobi'].map(D),[0,1,0,1,0,1]);let n=0;while(!sim.over&&n++<120*20){step(H);if(n%12===0)draw();chk()}}catch(e){err+='six '+String(e.stack).slice(0,300)}
ok('crowded fights run and draw '+err,!err);ok('nobody gets pushed out of the arena',!shut);
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
