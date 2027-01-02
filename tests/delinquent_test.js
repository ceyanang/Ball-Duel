// Delinquent Adventure paths: Judge beatdown, Niche Abilities (breath and finger swipe), Next Generation (Jailbird, ropes, rage),
// time stops in the middle of a move, old saves, Jester, and stacked and team fights with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(+process.env.SEED||41);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const bad=[],ok=(c,m)=>{if(!c)bad.push(m)},P=id=>ADP.find(x=>x.id===id),near=(a,b)=>Math.abs(a-b)<1e-6,DQ=ALL.find(r=>r.id==='delinquent');
const duel=(mine,foeId)=>{AD.ball='delinquent';AD.wins=3;AD.p=adFresh();for(const i of mine)adPick(P(i));const o=adFresh();o.list=[];o.hp=100;o.budget=1;
  AD.card={d:ALL.find(r=>r.id===(foeId||'sword')),tier:'r',boss:false,mult:2,m:o};sim=adSim();const a=sim.F[0],b=sim.F[1];b.hp=b.max=1e4;b.dmg=0;b.spin=0;return[a,b,sim.F[2]]};
const put=(f,x,y)=>{f.x=x;f.y=y;f.vx=f.vy=0};
const until=(c,n)=>{for(let i=0;i<n;i++){step(H);if(c())return true}return false};
// ---- Judge ----
{const[a,b]=duel(['dljg']);ok(a.dlJgH===DLP.jgH,'judge count');put(a,200,300);put(b,330,300);a.cd=b.cd=99;a.tsc=99;
  for(let i=0;i<DLP.jgH;i++){ok(!a.dlJ,'too early '+i);hit(a,b,1,0,1,1)}ok(a.dlJ,'beatdown starts');const h0=b.hp;let wall=0;
  ok(until(()=>{wall=Math.max(wall,b.x);a.cd=b.cd=99;return!a.dlJ},600),'beatdown ends');ok(wall>W-b.r-25,'pushed into the wall '+wall);ok(h0-b.hp>a.dmg*DLP.jgF*2,'beatdown hurts '+(h0-b.hp));ok(sim.dlF.length===1,'giant punch shows')}
{const[a,b]=duel(['dljg']);a.cd=b.cd=99;a.tsc=99;for(let i=0;i<DLP.jgH;i++)hit(a,b,1,0,1,1);until(()=>a.dlJ&&a.dlJ.on,200);const t=a.dlJ.t;a.tsc=0;ok(until(()=>sim.ts>0,20),'stop during a beatdown');
  ok(until(()=>!sim.ts,800),'time moves again');ok(sim.tsg===null,'stand handed back');ok(a.dlJ===null||a.dlJ.t<=t,'beatdown goes on');ok(until(()=>!a.dlJ,600),'and ends')}
{const[a,b]=duel(['dljg']);a.tsc=0;until(()=>sim.ts>0,20);let q=0;until(()=>{q=Math.max(q,sim.tsq);return!sim.ts},800);ok(q>=3,'glued blows '+q)}
{const[a,b]=duel(['dljg']);for(let i=0;i<DLP.jgH;i++)hit(a,b,1,0,1,1);b.hp=0;until(()=>0,30);ok(!a.dlJ,'ends with the enemy')}
{const[a,b]=duel(['dljg']);for(let i=0;i<DLP.jgH;i++)hit(a,b,1,0,1,1);a.stn=1;step(H);ok(!a.dlJ,'a stun stops it')}
// ---- Niche Abilities ----
{const[a,b]=duel(['dlsf']);put(a,150,300);put(b,300,300);a.cd=b.cd=99;a.tsc=99;a.dlNt=0;step(H);ok(a.dlN&&a.dlN.p===0,'breath starts');const h0=b.hp;ok(until(()=>{a.cd=b.cd=99;return a.dlN&&a.dlN.p===1},400),'caught');ok(until(()=>!a.dlN,300),'burst ends');ok(h0-b.hp>a.dmg*DLP.nbK*DLP.nbN*.9,'burst hurts '+(h0-b.hp))}
{const[a,b]=duel(['dlsf']);a.tsc=99;a.dlNt=0;const hold=()=>{put(a,120,300);put(b,420,300);a.cd=b.cd=99};hold();const h0=b.hp;let sw=0,st=0;until(()=>{hold();if(a.dlN&&a.dlN.p===2)sw=1;if(b.stn>0)st=1;return sw&&!a.dlN},500);ok(sw&&st&&b.hp<h0,'swipe hits and stuns '+sw+st+' '+(h0-b.hp))}
{const[a,b]=duel(['dlsf']);a.dlNt=0;step(H);a.frz=1;step(H);ok(!a.dlN,'freeze stops the breath')}
{const[a,b]=duel(['dlsf']);put(a,100,100);put(b,500,500);a.tsc=99;a.dlNt=0;step(H);a.tsc=0;until(()=>sim.ts>0,20);const t=a.dlN&&a.dlN.t;until(()=>!sim.ts,800);ok(!a.dlN||a.dlN.t<=t+.1,'breath waits in stopped time');until(()=>!a.dlN,900);ok(!a.dlN,'and ends')}
// ---- Next Generation ----
{const[a,b,j]=duel(['dlor']);ok(j&&j.jb&&j.jbO===a&&a.jbK===j&&j.team===a.team,'Jailbird is here');ok(j.max>a.max,'she has more health '+j.max+' '+a.max);ok(j.dmgMax*j.udm>a.dmg*a.udm,'she hits harder')}
{const B=duel(['dlor']).map(f=>[f.max,f.udm||1]),F=duel(['dlor','pow','vit','dlpw']).map(f=>[f.max,f.udm||1]);
  ok(near(F[2][1]/B[2][1],1.1*1.12),'she gets all of Power '+F[2][1]/B[2][1]);ok(near(F[0][1]/B[0][1],1.08),'he gets 80% of Power '+F[0][1]/B[0][1]);ok(F[2][0]>B[2][0]&&F[0][0]>B[0][0],'both get health')}
for(const k of[0,1,2]){const[a,b,j]=duel(['dlor']);a.tsc=99;put(a,60,540);put(j,120,300);put(b,420,300);j.jbT=0;j.jbI=k-1;j.jbC=99;const h0=b.hp;step(H);ok(j.jbA&&j.jbA.k===k,'rope '+k);ok(until(()=>!j.jbA,300),'rope '+k+' ends');until(()=>!j.jbB,80);ok(b.hp<h0-.5,'rope '+k+' hurts '+(h0-b.hp))}
{const[a,b,j]=duel(['dlor']);put(j,120,300);put(b,420,300);j.jbT=0;step(H);step(H);const q=j.jbA.t;a.tsc=0;until(()=>sim.ts>0,20);const x=j.x,y=j.y;for(let i=0;i<60;i++)step(H);ok(j.x===x&&j.y===y,'she stands still in stopped time')}
for(const who of[0,2]){const F=duel(['dlor']),m=F[2-who];const u=m.udm,v=m.mvk||1;F[2].jbT=0;step(H);F[who].hp=0;until(()=>0,10);ok(!sim.over,'the other fights on '+who);ok(m.jbRg&&near(m.udm/u,JBP.rd)&&near((m.mvk||1)/v,JBP.rs),'rage '+who);m.hp=0;until(()=>0,10);ok(sim.over&&sim.win!==m&&sim.win.team===1,'both down is a loss '+who)}
{const[a,b,j]=duel(['dlor','jbun']);j.hp=0;step(H);ok(!j.dead&&j.hp>0&&j.jbUu,'unravel');j.jinv=0;j.hp=0;until(()=>0,10);ok(j.dead,'only once')}
{const[a,b,j]=duel(['dlor','jbmb']);a.hp=a.max=j.hp=j.max=100;hit(b,j,1,1,1,10);ok(near(j.hp,95),'mobius '+j.hp);hit(b,j,1,1,1,10);ok(near(j.hp,85),'mobius waits '+j.hp);hit(b,a,1,1,1,10);ok(near(a.hp,95),'mobius covers him too '+a.hp)}
{const[a,b,j]=duel(['dlor','jbtr']);j.jbWt=0;step(H);ok(j.jbW,'trap');const q=j.jbW,h0=b.hp;until(()=>{j.jbT=9;put(b,(q.a.x+q.b.x)/2,(q.a.y+q.b.y)/2);put(a,40,40);put(j,560,40);a.cd=j.cd=b.cd=9;return b.hp<h0},90);ok(b.hp<h0&&b.stn>0,'trap trips')}
// ---- outnumbered: whoever faces more fighters grows slower, and only the growth is skipped ----
{const[a,b,j]=duel(['dlor']);ok(near(grK(b),2/3)&&grK(a)===1&&grK(j)===1,'1 against 2 is 67%');const d0=b.dmg;for(let i=0;i<30;i++){a.hp=a.max;j.hp=j.max;hit(b,a,1,0,1,.1)}ok(near(b.dmg-d0,20),'20 of 30 hits grow '+(b.dmg-d0));j.hp=0;until(()=>j.dead,10);ok(grK(b)===1,'full growth once it is 1 against 1')}
{const[a,b]=duel(['dljg']);const d0=b.dmg;for(let i=0;i<10;i++){a.hp=a.max;hit(b,a,1,0,1,.1)}ok(near(b.dmg-d0,10),'a duel grows as always')}
{const[a,b]=duel(['dlor'],'unarmed');b.dmgMax=5;b.grC=0;b.dmg=4;b.rt=1;hit(b,a,1,0,1,.1);ok(b.dmg===1&&b.rt===0&&b.dmgMax===5,'a skipped hit still resets the ramp '+b.dmg+' '+b.dmgMax)}
ok(P('dlor').po===1,'opponents never roll Jailbird');{for(let i=0;i<2000;i++)if(adOppPerks(24,true,null,'delinquent').list.some(x=>x.id==='dlor'||/^jb/.test(x.id))){bad.push('opponent rolled Jailbird');break}}
// a run saved before the rework still loads: old perk counts are harmless
{AD.ball='delinquent';AD.p=adFresh();Object.assign(AD.p,{dlor:1,dlOx:2,dlOh:3,core:'dlor',taken:{dlor:1,dlox:2,dloh:3}});AD.card=adCards()[0];sim=adSim();for(let i=0;i<600&&!sim.over;i++){step(H);if(i%30===0)draw()}ok(sim.ALL.some(f=>f.jb),'old save gets Jailbird')}
// ---- Jester drops every move when he changes ----
{AD.ball='jester';AD.p=adFresh();AD.card=adCards()[0];sim=adSim();const a=sim.F[0];morph(a,DQ,0);a.dlN={p:0,t:0,a:0,e:sim.F[1]};a.dlJ={};morph(a,ALL.find(r=>r.id==='sword'),0);ok(!a.dlN&&!a.dlJ,'Jester drops the moves');morph(a,DQ,0);for(let i=0;i<900&&!sim.over;i++){step(H);if(i%30===0)draw()}}
// ---- stacked fights with draw(), from both sides ----
let fights=0,un=0;const ext=ADP.filter(x=>x.b==='delinquent'&&!x.core).map(x=>x.id);
for(const c of['dljg','dlsf','dlor','dlsp'])for(let k=0;k<${+process.env.RUNS||6};k++)try{AD.ball='delinquent';AD.p=adFresh();AD.wins=4+k;adPick(P(c));for(let z=0;z<4;z++)for(const i of ext)if(!P(i).ok||P(i).ok(AD.p))adPick(P(i));{const cs=adCards();AD.card=cs[k%cs.length]}
  if(k%2&&c!=='dlor'){const m=AD.card.m;AD.card.d=DQ;P(c).a(m);for(const i of ext)if(!P(i).ok||P(i).ok(m))P(i).a(m)}
  sim=adSim();let n=0;while(!sim.over&&n++<120*90){step(H);if(n%9===0)draw()}for(const f of sim.ALL)if(!(f.hp===f.hp)||!(f.x===f.x))bad.push(c+' NaN');adStat(sim.ALL[0]);if(!sim.over)un++;fights++}catch(e){bad.push(c+' crash '+String(e.stack).slice(0,240))}
return 'fights '+fights+' unfinished '+un+(bad.length?'\\n'+bad.slice(0,14).join('\\n'):'')+'\\nfailures '+bad.length})()`,ctx));
