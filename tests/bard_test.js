// Bard checks: each Adventure college does what its card says, songs stay on their chords, Jester can morph in and out,
// and full fights (hero and opponent Bards, all perks) run with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)};
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
const mk=(perks,foeId)=>{AD.ball='bard';AD.wins=1;AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=900;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
const park=(a,e)=>{a.x=200;a.y=300;e.x=360;e.y=300;a.vx=a.vy=e.vx=e.vy=0;a.spin=e.spin=0;e.ang=0;a.cd=0};
const strum=(a,e,n)=>{park(a,e);a.bdN=n;a.ft=0;sim.BW=[];step(H)};
const settle=(a,e,t)=>{for(let i=0;i<t/H&&!sim.over;i++){a.ft=9;step(H)}};
{const[a,e]=mk([]);strum(a,e,0);const h0=e.hp;settle(a,e,.3);const n=h0-e.hp;strum(a,e,3);const h1=e.hp;settle(a,e,.3);ok('Power Chord hits twice as hard',Math.abs((h1-e.hp)/n-2)<.01);ok('landing it moves the song on',a.bdC===1&&a.bdN===4);
 strum(a,e,3);e.x=560;e.y=560;a.x=60;a.y=60;settle(a,e,.3);ok('a missed Power Chord stays charged',a.bdC===1&&bdChord(a))}
{const[a,e]=mk(['bdhm']);const at=(x,y)=>{strum(a,e,3);settle(a,e,.3);sim.SPK[sim.SPK.length-1].x=x;sim.SPK[sim.SPK.length-1].y=y};
 strum(a,e,0);settle(a,e,.3);ok('a normal wave makes no speaker',!sim.SPK.length);at(480,120);ok('a Power Chord drops a speaker',sim.SPK.length===1);strum(a,e,3);settle(a,e,.3);const q=sim.SPK[sim.SPK.length-1];ok('it lands where the enemy was hit',Math.abs(q.x-360)<25&&Math.abs(q.y-300)<25);sim.SPK=[sim.SPK[0]];at(100,120);at(300,520);const old=sim.SPK[0];at(520,520);ok('a 4th speaker breaks the oldest',sim.SPK.length===3&&!sim.SPK.includes(old));sim.SPK[2].x=480;sim.SPK[2].y=120;
 strum(a,e,0);const w=sim.BW.find(p=>!p.sp),z=sim.BW.filter(p=>p.sp);ok('every speaker plays along at half damage and reach',z.length===3&&z.every(p=>p.mu===.5*w.mu&&Math.abs(p.R/w.R-.5)<1e-9));
 e.x=480;e.y=230;a.x=100;a.y=400;const n0=a.bdN,h0=e.hp;settle(a,e,.3);ok('a speaker can hit on its own',e.hp<h0&&a.bdN===n0+1);
 for(const f of[a,e]){const o=f===a?e:a;o.x=80;o.y=300;o.vx=o.vy=0;const k=sim.SPK[sim.SPK.length-1];k.x=300;k.y=300;k.on.clear();sim.SPK=[k];f.x=440;f.y=300;f.vx=-380;f.vy=0;let min=999,back=0;for(let i=0;i<120;i++){a.ft=9;step(H);min=Math.min(min,f.x);if(f.vx>0)back=1}ok((f===a?'Bard':'enemy')+' bounces off a speaker',back&&min>=300+BDP.spW+f.r-4&&min<440)}}
{const[a,e]=mk(['bdcr']);for(let i=0;i<4;i++){strum(a,e,3);settle(a,e,.3)}const c=sim.F.filter(f=>f.bdCopy&&!f.dead);ok('at most 2 copies, full size, on your team',c.length===2&&c.every(q=>q.r===e.r&&q.team===a.team&&q.max===BDP.crHp&&q.d.w===e.d.w));a.hp=0;step(H);step(H);ok('the fight ends when the Bard falls, copies or not',sim.over&&sim.win===e)}
{const[a,e]=mk(['bdsw']);strum(a,e,0);settle(a,e,.3);const no=!(a.lgs>0);strum(a,e,3);let l=0,h0=0;const real=hit;let best=0;for(let i=0;i<70;i++){a.ft=9;h0=e.hp;step(H);if(a.lgs>0){l=1;best=Math.max(best,h0-e.hp)}}ok('only a landed Power Chord makes him lunge',no&&l);ok('the lunge hits hard (got '+best.toFixed(1)+')',best>a.dmg*BDP.swD*4.5)}
{const[a,e]=mk(['bdlo']);a.hp=40;const seen=[];for(let i=0;i<3;i++){strum(a,e,2);const h0=a.hp;for(let j=0;j<40;j++){a.ft=9;const b=[sim.SF.length,sim.L.length,a.hp];step(H);if(sim.SF.length>b[0])seen.push('fire'+sim.SF.length);if(sim.L.length>b[1])seen.push('bolt');if(a.hp>b[2]+1)seen.push('heal')}sim.SF=[];sim.L=[]}ok('every 3rd hit casts fire, lightning, heal in order: '+seen,seen.join()==='fire3,bolt,heal')}
{const old=sfx;let bad=0,n=0;const tr=MUS.tr;for(const T of['synth','battle'])for(const S of[...BDS,...BDSM]){MUS.tr=T;const f={bdS:S,d:{}};for(let i=0;i<S.c.length*2;i++){f.bdC=i;const c=bdCh(f);for(const m of[bdNext(f),...bdVoice(c),...bdVoice(c,1)]){n++;if(!BDQ[c.q].includes(((m-c.r-bdKey())%12+12)%12))bad++}}}MUS.tr=tr;ok('all '+n+' notes sit on their chord',!bad)}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('bard'),7);ok('Jester as Bard scales',j.bdN===7&&bdChord(j));morph(j,D('jester'),0);ok('Jester drops Bard state',['bdN','bdK','bdS','bdC','bdM','bdL'].every(k=>j[k]===undefined));for(let i=0;i<60;i++){step(H);draw()}}
let err='',shut=0;const all=ADP.filter(x=>x.b==='bard'),cores=all.filter(x=>x.core);
for(const c of cores)for(const foe of['luchador','delinquent','shield','bard','spaceknight','rapier'])try{AD.ball='bard';AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:Object.assign(adOppPerks(14,true,null,foe),{}),mult:1};AD.card.m.hp=160;sim=adSim();let n=0;while(!sim.over&&n++<120*40){step(H);if(n%8===0){draw();for(const f of sim.F)adStat(f)}for(const f of sim.F){if(!isFinite(f.x+f.y+f.hp+f.ang))throw new Error('NaN');if(!f.dead&&(f.x<-5||f.y<-5||f.x>W+5||f.y>W+5))shut++}}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}
ok('stacked fights run and draw '+err,!err);ok('nobody gets pushed out of the arena',!shut);
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
