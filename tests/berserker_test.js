// Berserker checks: each Adventure build does what its card says, Jester and photo prints drop its state cleanly,
// and full fights (hero and opponent Berserkers, all perks) run with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)},near=(a,b,e)=>Math.abs(a-b)<(e||1e-6);
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
// a real Adventure fight against a sturdy Sword; park() freezes both balls apart so only the thing under test acts
const mk=(perks,foeId)=>{AD.ball='berserker';AD.wins=1;AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=900;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
const park=(a,e)=>{for(const f of[a,e]){f.d=Object.assign({},f.d,{spd:0});f.vx=f.vy=0;f.spin=0}a.x=150;a.y=300;a.ang=Math.PI;e.x=460;e.y=300;e.ang=0};
const run=(t,cb)=>{const n=Math.round(t/H);for(let i=0;i<n&&!sim.over;i++){step(H);if(cb)cb()}};
{const f={max:100,hp:100};const v=hp=>{f.hp=hp;return bkDmg(f)};ok('damage grows with missing HP',near(v(100),BKP.lo)&&near(v(50),15)&&near(v(1),20))}
{const[a]=mk([]),[b]=mk(['bkpact']);ok('blood pact starts at 70% HP',near(b.hp/b.max,.7)&&near(a.hp,a.max));a.hp=a.max-40;b.hp=b.max-40;ok('blood pact counts missing HP 50% more',near(bkMiss(b)/bkMiss(a),1.5));const[c]=mk(['bkpact','bkscar']);c.hp=c.max-40;ok('old scars adds 20% more and 15% damage',near(bkMiss(c),68)&&near(c.bkA/b.bkA,1.15))}
{const[a,e]=mk(['bkpact','bkfeast']);a.hp=20;hit(a,e,1,0);ok('blood feast heals 5 below half HP',near(a.hp,25));a.hp=a.max*.8;const h0=a.hp;hit(a,e,1,0);ok('blood feast does nothing above half HP',near(a.hp,h0))}
{const[a,e]=mk(['bkrage']);park(a,e);a.hp=-50;let t=0,low=9;step(H);ok('a killing blow leaves him raging at 1 HP',!sim.over&&a.hp===1&&a.bkR>0);
 run(5,()=>{if(a.bkR>0){t+=H;a.hp-=5;low=Math.min(low,a.dead?-1:1)}});ok('nothing kills him for 3.5 seconds (got '+t.toFixed(2)+')',near(t,3.5,.05)&&low===1);ok('without 3 hits there is no heal and the next blow kills',sim.over||a.hp<=1&&(a.hp=-1,step(H),sim.over))}
{const[a,e]=mk(['bkrage']);park(a,e);a.hp=-1;step(H);for(let i=0;i<3;i++)hit(a,e,1,0);run(3.7);ok('3 hits in the rage heal 40% of max HP',near(a.hp,1+a.max*.4,.5));a.hp=-1;step(H);ok('rage works once per fight',sim.over&&a.dead)}
{const[a]=mk(['bkrage','bklong','bkgore']);a.hp=1;const d0=bkDmg(a);a.bkR=1;ok('refuse to die and blood price',near(a.bkRT,4.5)&&near(a.bkRH,.65)&&near(bkDmg(a)/d0,1.65))}
{const[a,e]=mk(['bkrage']);park(a,e);a.lockA=a.ang;a.stn=1;a.hp=-1;step(H);run(.5);ok('a stun pauses the countdown',near(a.bkR,3.5,.03));}
{const[a,e]=mk(['bkrage']);park(a,e);AD.card.cond=[ADCOND.find(x=>x.id==='noheal')];sim=adSim();const q=sim.F[0];park(q,sim.F[1]);run(.1);q.hp=-1;step(H);run(4);ok('No heals arenas do not kill him when the rage ends',!sim.over&&q.hp===1)}
{const[a,e]=mk(['bkquake']);park(a,e);a.x=300;e.x=300+a.r+e.r+60;a.bsm=1.5;a.hp=a.max-50;step(H);bkHit(a);ok('no shockwave below 1.6x speed',!(sim.BKW||[]).length);
 a.bsm=1.6;const h0=e.hp,d=a.dmg;bkHit(a);run(.4);ok('a shockwave deals 30% of his damage once',near(h0-e.hp,d*.3,.05));ok('shockwaves clean themselves up',!sim.BKW.length);
 a.x=a.r+1;a.vx=-200;run(.05);ok('wall bounces send a shockwave',sim.BKW.length===1);for(let i=0;i<40;i++){a.bkCd=0;bkWave(a)}ok('shockwaves are capped',sim.BKW.length<=8)}
{const s2=[];for(const p of[['bkquake'],['bkquake','bkearly','bkwide']]){const[a]=mk(p);s2.push([a.bkQt,a.bkQr])}ok('short fuse and earthshaker',near(s2[1][0],1.3)&&near(s2[1][1]/s2[0][1],1.25))}
{const[a]=mk([]),[b]=mk(['bkhv','bklh','bkfr','bkmist']);a.hp=a.max-30;b.hp=b.max-30;ok('commons apply',near(bkDmg(b)/bkDmg(a),1.12)&&near(b.len-a.len,8));b.bsm=1;b.d.up(b);ok('frenzy speeds up 12% per hit',near(b.bsm,1.12));b.hp=10;bkDmg(b);const lo=b.rm;b.hp=b.max;bkDmg(b);ok('red mist spins faster only below half HP',near(lo,1.2)&&near(b.rm,1))}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('berserker'),4);ok('Jester as Berserker scales',near(j.bsm,1.4));sim.F[1].hp=sim.F[1].max=900;run(2,()=>draw());j.bkR=1;j.bkPh=1;morph(j,D('jester'),0);ok('Jester drops Berserker state',j.bkR===undefined&&j.bkPh===undefined&&j.bsm===undefined);run(1,()=>draw())}
{const[a,e]=mk(['bkrage']);pgMakePrint(sim,e,a);const c=sim.F[sim.F.length-1];ok('photo prints do not copy the rage',!c.bkRg&&c.d.bers===1)}
let err='';const all=ADP.filter(x=>x.b==='berserker'),cores=all.filter(x=>x.core);
ok('four epics with two gated rares each',cores.length===4&&cores.every(c=>all.filter(x=>x.r==='r'&&x.ok&&x.ok(Object.assign(adFresh(),{core:c.id}))&&!x.ok(adFresh())).length>=2));
for(const c of cores)for(const foe of['luchador','delinquent','photographer','bard','nunchuck','berserker'])try{AD.ball='berserker';AD.wins=3;AD.p=adFresh();adPick(c);adPick(X('wind'));for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:Object.assign(adOppPerks(14,true,null,foe),{}),mult:1};AD.card.m.hp=160;sim=adSim();let n=0;while(!sim.over&&n++<120*40){step(H);if(n%6===0)draw();for(const f of sim.F)if(!isFinite(f.x+f.y+f.hp+f.ang))throw new Error('NaN')}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}
for(let t=0;t<2;t++)try{const defs=['berserker','sword','berserker','warlock','berserker','jester'].map(D);sim=newSimN(defs,t?[0,1,0,1,0,1]:[0,1,2,3,4,5]);for(const f of sim.F)if(f.d.bers){f.bkRg=1;f.bkRT=3;f.bkRH=.3;f.bkQ=1;f.bkQt=1.1;f.bkQr=110;f.bkMs=1.4}let n=0;while(!sim.over&&n++<120*30){step(H);if(n%6===0)draw()}}catch(e){err+='brawl '+t+' '+String(e.stack).slice(0,200)}
ok('stacked fights run and draw '+err,!err);
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
