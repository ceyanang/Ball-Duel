// Shuriken checks: each Adventure build does what its card says, Jester drops his state,
// and stacked fights and brawls run with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)},near=(a,b)=>Math.abs(a-b)<.02;
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
const mk=(perks,foeId)=>{AD.ball='shuriken';AD.wins=1;AD.relics=[];AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=900;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
const run=(t,cb)=>{const n=Math.round(t/H);for(let i=0;i<n&&!sim.over;i++){step(H);if(cb)cb()}};
// park both balls so only the thing under test happens
const park=(a,e,ax,ay,ex,ey)=>{for(const f of[a,e]){f.vx=f.vy=0;f.spin=0;f.d=Object.assign({},f.d,{spd:0})}a.x=ax;a.y=ay;e.x=ex;e.y=ey;a.ang=e.ang=Math.PI/2;a.ft=99;e.regen=0};
const star1=(a,x,y,vx,vy,b)=>{const p={x,y,vx,vy,o:a,b,rot:0};sim.S.push(p);return p};
ok('in the roster, the shop and the Jester pool',ADROSTER.includes('shuriken')&&DSHOP.some(x=>x.id==='shuriken')&&R.some(r=>r.id==='shuriken'));
{const[a,e]=mk(['suice']);park(a,e,100,300,450,300);let h0=e.hp;star1(a,360,300,520,0,2);run(.1);ok('Ice: a hit deals 1 + the burst (got '+(h0-e.hp).toFixed(2)+')',near(h0-e.hp,a.dmg*(1+a.suIc))&&e.suCh===1&&a.bn===3);
  e.y=70;e.x=300;h0=e.hp;star1(a,300-80,30,0,-520,2);run(.05);ok('a wall bounce near the enemy bursts too, without growing',near(h0-e.hp,a.dmg*a.suIc)&&e.suCh===2&&a.bn===3);sim.S=[];
  let fz=0;e.suCh=a.suIn-1;suFrost(sim,a,e);ok('freezes at full Frost',e.frz>0&&e.suCh===0);run(1.2,()=>{if(e.frz>0)fz+=H});ok('for a short '+SUP.icF+' s (got '+fz.toFixed(2)+')',Math.abs(fz-SUP.icF)<.03&&SUP.icF<ICYF&&a.suIn>ICYN);
  e.suCh=2;e.suChT=SUP.icT;run(SUP.icT*2+.2);ok('Frost melts away',e.suCh===0)}
{const[a,e]=mk(['suca']);park(a,e,100,300,500,100);a.d.up(a);ok('Caltrops: bounces grow by a third',near(a.bn,2+1/3));a.d.up(a);a.d.up(a);ok('three hits make one whole bounce',Math.floor(a.bn+.001)===3);
  star1(a,300,560,0,520,0);run(.6);const q=(sim.CLT||[])[0];ok('a spent shuriken leaves a caltrop',sim.CLT.length===1);run(8);ok('it stays',sim.CLT.length===1);
  const h0=e.hp;e.x=q.x;e.y=q.y;step(H);ok('and pokes (got '+(h0-e.hp).toFixed(2)+')',near(h0-e.hp,a.dmg*a.suCa));run(.5);ok('but not again right away',near(h0-e.hp,a.dmg*a.suCa));e.x=q.x;e.y=q.y;run(.7);ok('and is still there to poke again',near(h0-e.hp,2*a.dmg*a.suCa)&&sim.CLT.length===1);
  e.x=500;e.y=100;  for(let i=0;i<60;i++)star1(a,300,570,0,520,0);run(.2);ok('at most '+SUP.caM+' on the floor',sim.CLT.length===SUP.caM);}
{const[a,e]=mk(['suca','supo','suta','sutg']);park(a,e,100,300,500,100);suPoke(sim,{o:a,x:500,y:100},e,1);ok('Poison Tips and Sticky Tar',e.bld>0&&e.bldD===1&&e.slw>0&&near(e.slwK,.7));for(let i=0;i<5;i++)star1(a,300,570,0,520,0);run(.1);ok('every 5th caltrop has a paper bomb',sim.CLT.filter(q=>q.tag).length===1);const h0=e.hp,q=sim.CLT.find(q=>q.tag);e.bld=0;suPoke(sim,q,e,1);ok('it blows up once',q.x9===1)}
{const[a,e]=mk(['sufu']);park(a,e,100,300,500,300);step(H);const q=sim.FUM[0];ok('Fuuma: one giant shuriken from the start',sim.FUM.length===1);q.x=e.x;q.y=e.y;q.vx=1;q.vy=0;const h0=e.hp;step(H);ok('it deals '+a.suFu+' (got '+(h0-e.hp).toFixed(2)+')',near(h0-e.hp,a.suFu)&&a.bn===2);q.vx=q.vy=0;run(.3);ok('not every frame',near(h0-e.hp,a.suFu));run(3);ok('sitting on an enemy never hits twice',near(h0-e.hp,a.suFu));q.x=120;q.y=480;step(H);q.x=e.x;q.y=e.y;step(H);ok('coming back does',near(h0-e.hp,2*a.suFu));q.vx=.8;q.vy=.6;e.x=e.y=5000;run(30);ok('it never stops bouncing',sim.FUM.length===1&&q.x>0&&q.x<W&&q.y>0&&q.y<W)}
{const[a,e]=mk(['suwi']);park(a,e,100,300,450,300);const p=star1(a,300,30,0,-520,4);run(.05);const an=Math.atan2(p.vy,p.vx);ok('Wind: a bounce makes it stronger and faster',near(p.mu,1+SUP.wiD)&&Math.hypot(p.vx,p.vy)>530);ok('and curves it toward the enemy',an<Math.PI/2-.1&&p.vy>0);
  p.x=e.x-90;p.y=e.y;p.vx=500;p.vy=0;const h0=e.hp;run(.1);ok('the bonus lands (got '+(h0-e.hp).toFixed(2)+')',near(h0-e.hp,a.dmg*(1+SUP.wiD)))}
{const[a,e]=mk(['sutr']);park(a,e,100,300,500,300);a.ang=-Math.PI/2;let n=0;for(let i=0;i<4;i++){a.ft=0;const k=sim.S.length;step(H);n+=sim.S.length-k}ok('Triple Star: 4 throws make 6 shurikens (got '+n+')',n===6)}
{const[a,e]=mk(['suwi'],'shield');park(a,e,100,300,450,300);e.ang=Math.PI;const h0=a.hp;star1(a,300,300,520,0,4);run(1);ok('a Shield can still reflect a shuriken',a.hp<h0)}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('shuriken'),4);ok('Jester gets full bounce growth',j.bn===6);sim.F[1].hp=sim.F[1].max=900;run(3,()=>draw());j.suN=3;j.suCh=2;morph(j,D('jester'),0);ok('and morphs out clean',j.suN===undefined&&j.suCh===undefined)}
const all=ADP.filter(x=>x.b==='shuriken'),cores=all.filter(x=>x.core);ok('four paths',cores.length===4);
for(const c of cores)ok(c.n+' has two or more rares',all.filter(x=>x.r==='r'&&x.ok&&String(x.ok).includes("'"+c.id+"'")).length>=2);
let err='';for(const c of cores)for(const foe of['luchador','delinquent','shinobi','shuriken','shield','photographer'])try{AD.ball='shuriken';AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:adOppPerks(14,true,null,foe),mult:1};AD.card.m.hp=260;sim=adSim();let n=0;while(!sim.over&&n++<120*40){step(H);if(n%6===0){draw();for(const f of sim.F)f.adx&&f.adx(f)}for(const f of sim.F)if(!isFinite(f.x+f.y+f.hp+f.ang+f.dmg+f.bn))throw new Error('NaN')}for(let i=0;i<40;i++){sim.ko+=H*4;fx(H);draw()}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}
ok('stacked fights run and draw '+err,!err);
err='';try{sim=newSimN(['shuriken','shuriken','jester','shuriken','shuriken','shinobi'].map(D),[0,0,0,1,1,1]);['suice','suca',0,'sufu','suwi'].forEach((c,i)=>{if(c){const p=adFresh();p[c]=1;suApply(sim.F[i],p)}});let n=0;while(!sim.over&&n++<120*40){step(H);if(n%8===0)draw()}}catch(e){err=String(e.stack).slice(0,200)}ok('six fighters in teams '+err,!err);
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
