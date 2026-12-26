// Rapier checks: each Adventure build does what its card says, Jester gets the plain lunge only,
// and stacked fights and brawls run with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)},near=(a,b)=>Math.abs(a-b)<.02;
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
const mk=(perks,foeId)=>{AD.ball='rapier';AD.wins=1;AD.relics=[];AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=9000;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
const run=(t,cb)=>{const n=Math.round(t/H);for(let i=0;i<n&&!sim.over;i++){step(H);if(cb)cb()}};
// both balls hold still, the enemy blade points away, and Rapier is ready to lunge
const park=(a,e,ax,ay,ex,ey,ang)=>{for(const f of[a,e]){f.vx=f.vy=0;f.spin=0;f.d=Object.assign({},f.d,{spd:f===a?225:0})}a.x=ax;a.y=ay;e.x=ex;e.y=ey;a.ang=ang||0;e.ang=0;e.len=0;a.lgt=0;a.regen=e.regen=0};
ok('in the roster, the shop and the Jester pool',ADROSTER.includes('rapier')&&DSHOP.some(x=>x.id==='rapier')&&R.some(r=>r.id==='rapier'));
{const[a,e]=mk([]);park(a,e,80,300,360,300);const h0=e.hp,d=a.dmg;run(.35);ok('plain: a lunge hits 5 times as hard',near(h0-e.hp,d*5));ok('and grows him slower than in Fight mode',near(a.dmg-d,.3*RPP.bm)&&near(a.lr,1+RPP.lG))}
{const[a,e]=mk(['rpzo']);park(a,e,70,70,300,300);a.rpN=2;let st=new Set(),land=0,q=null;const d0=a.dmg;run(1.6,()=>{e.x=e.y=300;e.vx=e.vy=0;if(a.rpQ){q=a.rpQ;st.add(q.i);land=a.dmg}});
  ok('Z: runs to a corner, then carves 3 strokes',st.size===4&&q.i===4);ok('through the enemy, and the whole Z grows him once',near(land-d0,.3*RPP.bm));ok('the mark flashes and is gone',!sim.RPZ.length);ok('he wears the hat and the cape',a.rpHat==='rpzorro'&&!!DECO.rpzorro)}
{const[a,e]=mk(['rpzo']);park(a,e,560,560,300,300);sim.RPZ=[{o:a,p:[[135,135],[465,135],[135,465],[465,465]],t:0,c:0}];a.lgt=9;const h0=e.hp;run(RPP.zT+.1);ok('the flash cuts who stands on the Z',near(h0-e.hp,rpBig(a)*a.rpZd));
  e.x=300;e.y=300;sim.RPZ=[{o:a,p:[[60,60],[200,60],[60,200],[200,200]],t:0,c:0}];const h1=e.hp;run(RPP.zT+.1);ok('and spares who does not',e.hp===h1)}
{const[a,e]=mk(['rpma']);park(a,e,80,80,480,480);a.ang=0;run(.1);const c=sim.RPC[0];ok('Matador: the cape stays where he took off',near(c.x,80)&&near(c.y,80));a.lgt=9;e.d=Object.assign({},e.d,{spd:215});e.vx=300;e.vy=0;let best=9e9;run(3,()=>{a.x=560;a.y=80;a.vx=a.vy=0;a.cd=9;best=Math.min(best,Math.hypot(e.x-c.x,e.y-c.y))});ok('the enemy charges it',best<e.r+15&&c.ole===1);
  a.x=400;a.y=400;a.ang=0;a.lgt=0;a.lga=0;a.cd=9;step(H);ok('the next lunge goes at the cape',near(a.ang,Math.atan2(c.y-a.y,c.x-a.x)));ok('and leaves a new one',sim.RPC.length===1&&sim.RPC[0]!==c)}
{const[a,e]=mk(['rpsk']);park(a,e,80,300,330,300);const h0=e.hp;let car=0,mx=0;run(.6,()=>{if(a.rpV===e)car++;mx=Math.max(mx,e.stn||0)});ok('Kebab: he carries the enemy to the wall',car>3&&e.x>W-e.r-2);ok('and pins it',near(mx,RPP.kS));ok('for a second big hit',h0-e.hp>a.dmg*5*1.5);run(1);
  ok('it can move again after',!(e.stn>0)&&!a.rpV);e.x=330;e.y=300;e.vx=e.vy=0;a.x=80;a.y=300;a.ang=0;a.lgt=0;a.lga=0;a.cd=0;let again=0;run(.3,()=>{if(a.rpV)again++});ok('no second skewer right away',!again)}
{const[a,e]=mk(['rpen']);park(a,e,150,150,400,420);a.lgt=9;a.d.pr(a);step(H);ok('En Garde: a parry lunges right at the enemy',a.lgs>0&&near(a.ang,Math.atan2(e.y-150,e.x-150)));ok('the streak starts',a.rpSt===1);
  const m1=a.rpM;run(.7);a.x=150;a.y=150;a.rpRc=0;a.d.pr(a);step(H);ok('the second one hits harder',a.rpSt===2&&a.rpM>m1);run(.7);e.cd=0;hit(e,a,1);ok('getting hit resets it',a.rpSt===0)}
{const[a,e]=mk(['rpen','rpch']);a.rpSt=4;hit(e,a,1);ok('Cool Head keeps half',a.rpSt===2)}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('rapier'),4);ok('Jester gets the plain lunge at full growth',!j.rp&&near(j.lr,2.2));sim.F[1].hp=sim.F[1].max=900;j.jT=9;j.lgt=0;let L=0;run(1,()=>{if(j.lgs>0)L++;draw()});ok('and it lunges',L>0);morph(j,D('jester'),0);ok('and morphs out clean',!(j.lgs>0)&&!j.rpHat)}
const all=ADP.filter(x=>x.b==='rapier'),cores=all.filter(x=>x.core);ok('four paths',cores.length===4);
let err='';for(const c of cores)for(const foe of['luchador','delinquent','shinobi','rapier','shield','photographer','jester'])try{AD.ball='rapier';AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:adOppPerks(14,true,null,foe),mult:1};AD.card.m.hp=400;sim=adSim();let n=0;while(!sim.over&&n++<120*40){step(H);if(n%6===0){draw();for(const f of sim.F)f.adx&&f.adx(f)}for(const f of sim.F)if(!isFinite(f.x+f.y+f.hp+f.ang+f.dmg+f.vx))throw new Error('NaN')}for(let i=0;i<40;i++){sim.ko+=H*4;fx(H);draw()}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}
ok('stacked fights run and draw '+err,!err);
err='';try{sim=newSimN(['rapier','rapier','jester','rapier','rapier','shinobi'].map(D),[0,0,0,1,1,1]);['rpzo','rpma',0,'rpsk','rpen'].forEach((c,i)=>{if(c){const p=adFresh();p[c]=1;sim.F[i].d=adDefFor(sim.F[i].d,p);rpApply(sim.F[i],p)}});let n=0;while(!sim.over&&n++<120*40){step(H);if(n%8===0)draw()}}catch(e){err=String(e.stack).slice(0,200)}ok('six fighters in teams '+err,!err);
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
