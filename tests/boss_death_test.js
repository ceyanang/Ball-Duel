// Boss Ball death animations: every boss has one, the last knockout waits for it, a running fight does not, wins are saved at once, every frame draws. Expect "failures 0".
const vm = require('vm'), h = require('./harness.js'), ctx = h.makeContext(+process.env.SEED || 5);
const out = vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const bad=[],ok=(n,c)=>{if(!c)bad.push(n)},sw=()=>[ALL.find(r=>r.id==='sword'),sbPaths('sword')[0]],K=b=>[b,sbPaths(b.id)[0]];
const mkS=L=>{pick=L.map(l=>l[0]);SB.p=L.map(l=>l[1]);SB.on=true;sim=sbSim();sim.sd=false;return sim};
const play=s=>{let n=0;while(bdyHold(s,H)&&n<2000){if(n++%6===0)draw()}return n*H};
for(const b of BOSS){const id=b.id;ok(id+' has a death',BDY[id]&&BDY[id].T>=3&&BDY[id].T<4);
  for(const tf of[0,1]){const s=mkS([K(b),sw()]),[f,e]=s.F;e.max=e.hp=1e6;for(let i=0;i<60;i++)step(H);if(tf){f.hp=f.max*.5;for(let i=0;i<360&&f.hp>0;i++){f.hp=Math.max(f.hp,30);step(H)}}
    if(s.gwT&&s.gwT.length)for(const q of s.gwT.slice())gwReturn(s,q);
    f.x=-40;f.y=700;f.gone=1;f.hp=0;step(H);ok(id+' over at once',s.over&&s.win===e&&f.dead);ok(id+' one death',s.BDY.length===1&&s.BDY[0].last);
    ok(id+' inside the arena',s.BDY[0].x>=0&&s.BDY[0].y<=W);
    const hp=e.hp,T=play(s);ok(id+' plays in full '+T.toFixed(2),Math.abs(T-BDY[id].T)<.05);ok(id+' K.O. waits',s.ko===0&&!s.kq);ok(id+' hurts nobody',e.hp===hp);
    ok(id+' then K.O.',!koHold(s,H)&&s.kq.L.length===0);draw()}
  // the fight goes on: no wait, and the death leaves by itself
  {const s=mkS([K(b),sw(),sw()]);s.F.forEach((f,i)=>{f.team=i;f.max=f.hp=i?1e6:f.hp});s.F.slice(1).forEach(f=>f.d={...f.d,up(){}});const f=s.F[0];step(H);f.hp=0;step(H);ok(id+' brawl goes on',!s.over&&!s.F.includes(f)&&s.BDY.length===1&&!s.BDY[0].last&&!bdyHold(s,H));
    const t0=s.t;for(let i=0;i<120*4;i++){step(H);if(i%20===0)draw()}ok(id+' fight ran',s.t>t0+3);ok(id+' death is over',!s.BDY.length)}
  // a boss that wins changes nothing
  {const s=mkS([K(b),sw()]);step(H);s.F[1].hp=0;step(H);ok(id+' wins as before',s.over&&!(s.BDY||[]).length&&!bdyHold(s,H)&&koHold(s,H)&&s.kq.L.length===1)}}
// both down, two bosses, a copy, a normal ball
{const s=mkS([K(BOSS[0]),sw()]);step(H);s.F.forEach(f=>f.hp=0);step(H);ok('draw still plays',s.over&&!s.win&&play(s)>3&&!koHold(s,H));draw()}
{const s=mkS([K(BOSS[1]),K(BOSS[3])]);step(H);s.F.forEach(f=>f.hp=0);step(H);ok('two deaths',s.BDY.length===2&&play(s)>3)}
{const s=mkS([K(BOSS[0]),sw()]);step(H);const f=s.F[0];ok('no show for copies',!bdyAdd(s,{...f,bdCopy:1})&&!bdyAdd(s,{...f,pgPrint:1})&&!bdyAdd(s,{...f,gwC:1})&&!bdyAdd(s,s.F[1]))}
// Adventure: the win is saved when the boss falls, not when the show ends
{AD.ball='sword';AD.run={bR:4,bK:true,bI:'koi'};AD.wins=4;AD.p=adFresh();AD.lv=null;AD.done=false;AD.card=adCards()[0];AD.live=true;AD.dia=0;AD.relics=AD.relics||[];sim=adSim();const s=sim,b=s.F.find(f=>f.d.boss);step(H);b.hp=0;step(H);ok('Adventure boss falls',s.over&&!AD.done);bdyHold(s,H);ok('win saved at once',AD.done&&AD.won&&AD.wins===5&&!AD.lv);const d=AD.dia;play(s);adResolve(s.win);ok('paid once',AD.wins===5&&AD.dia===d&&d>0);AD.live=false}
return'failures '+bad.length+(bad.length?'\\n'+[...new Set(bad)].join('\\n'):'')})()`, ctx);
console.log(out);
