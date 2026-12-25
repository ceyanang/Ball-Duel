// Bomber checks: each Adventure build does what its card says, Jester can morph in and out of Bomber cleanly,
// and full fights (hero and opponent Bombers, all perks) run with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)},near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6);
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
// a real Adventure fight against a sturdy, harmless Sword; put() parks both balls
const mk=(perks,foeId)=>{AD.ball='bomber';AD.wins=1;AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=900;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
const put=(a,ax,ay,e,ex,ey)=>{a.x=ax;a.y=ay;e.x=ex;e.y=ey;a.vx=a.vy=e.vx=e.vy=0;a.ft=99;e.cd=99;e.spin=a.spin=0;e.ang=a.ang=-Math.PI/2};
const lob=(a,x,y,vx,vy)=>{sim.D.push({x,y,vx,vy,o:a,rot:0})};
{ok('Bomber is in every Adventure list',ADROSTER.includes('bomber')&&DSHOP.some(x=>x.id==='bomber')&&!!RATE.bomber);
 for(const c of ADP.filter(x=>x.b==='bomber'&&x.core)){const p=adFresh();p.core=c.id;ok(c.n+' has 2 supporting rares',ADP.filter(x=>x.b==='bomber'&&x.r==='r'&&x.ok(p)).length>=2)}}
{const[a,e]=mk(['bmhp']);put(a,100,300,e,400,300);lob(a,340,300,520,0);step(H);const q=(sim.BP||[])[0];ok('a direct hit sticks the potato to the enemy',q&&q.h===e&&near(q.t0,2.5));
 const hp=e.hp,dm=a.dmg;let n=0;while(sim.BP.length&&n++<400){put(a,100,300,e,400,300);step(H)}ok('it blows after 2.5s for 5.5x damage and grows him',near(n*H,2.5,.03)&&near(hp-e.hp,5.5*dm,.01)&&a.dmg===dm+1)}
{const[a,e]=mk(['bmhp','bmin']);put(a,100,300,e,400,300);bmStick(a,e);const q=sim.BP[0];sim.t+=1;put(a,300,300,e,400,300);a.vx=200;const hp0=a.hp;step(H);ok('a bump passes it, 0.3s less fuse, 45% more damage with Interest',q.h===a&&q.n===1&&near(q.t,2.2-H,.02)&&near(bmHeat(q),5.5*1.45));
 q.t=.001;const hp=a.hp;put(a,100,300,e,400,300);step(H);ok('the Bomber takes 35% when it blows on him',near(hp-a.hp,a.dmg*5.5*1.45*.35,.01))}
{const[a]=mk(['bmhp','bmlf']);ok('Long Fuse adds half a second',near(a.bmFu,3))}
{const kick=p=>{const[a,e]=mk(p);put(a,300,300,e,60,60);explode({x:260,y:300,o:a},1);return a};const v0=kick([]).vx,b=kick(['bmhc','bmab']);ok('Cannonball launches 60% harder',near(b.vx/v0,1.6));ok('Afterburner flies longer',near(b.bs,.85))}
{const[a,e]=mk(['bmhc','bmch']);put(a,300,300,e,400,300);a.vx=300;a.bs=.6;const d0=a.dmg,hp=e.hp;step(H);ok('ramming while flying deals double damage',near(hp-e.hp,2*d0,.01)&&a.dmg===d0);ok('Crash Helmet only works while flying',near(a.tk,.7));a.bs=0;step(H);ok('and wears off after',near(a.tk,1));
 put(a,300,300,e,400,300);a.vx=300;a.bs=0;sim.t+=1;const h2=e.hp;step(H);ok('no ram damage on the ground',e.hp===h2)}
{const[a,e]=mk(['bmcl']);put(a,60,60,e,540,540);explode({x:300,y:300,o:a},1);const L=sim.D.filter(p=>p.bl);ok('a blast spits 3 bomblets at 45% damage and half size',L.length===3&&near(L[0].dm,.45*a.dmg)&&near(L[0].rr,(100+15*(a.rad-1))*.5));
 for(let i=0;i<9;i++)explode({x:300,y:300,o:a},1);ok('never more than 12 alive',sim.D.filter(p=>p.bl).length===12);
 const d=a.dmg;sim.D=sim.D.filter(p=>p.bl).slice(0,1);Object.assign(sim.D[0],{x:480,y:480,vx:300,vy:300,t:.2});const hp=e.hp;let n=0;while(sim.D.length&&n++<200){put(a,60,60,e,540,540);step(H)}ok('bomblets hurt, do not grow him and never split',near(hp-e.hp,.45*d,.01)&&a.dmg===d&&!sim.D.length)}
{const[a,e]=mk(['bmcl','bmep','bmep','bmrs']);put(a,60,60,e,300,540);explode({x:300,y:300,o:a},1);const L=sim.D.filter(p=>p.bl);ok('Extra Postage adds bomblets',L.length===5);const p=L[0];sim.D=[p];p.vx=p.sp;p.vy=0;for(let i=0;i<60;i++)bmLet(p,H,1);ok('Return to Sender curves toward the enemy',p.vy>0)}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('bomber'),4);explode({x:j.x+20,y:j.y,o:j},1);ok('Jester as Bomber scales and flies',j.dmg===5&&j.rad===5&&j.bs===.6&&!j.bmHp);sim.F[1].hp=sim.F[1].max=900;for(let i=0;i<240;i++){step(H);draw()}morph(j,D('jester'),0);ok('Jester drops Bomber state',j.bs===undefined&&!j.d.bmb);for(let i=0;i<60;i++){step(H);draw()}}
let err='',seen={};const all=ADP.filter(x=>x.b==='bomber'),cores=all.filter(x=>x.core);
const play=(tag,cap)=>{let n=0;while(!sim.over&&n++<120*cap){step(H);if(n%6===0)draw();if((sim.BP||[]).length)seen.potato=1;const bl=sim.D.filter(p=>p.bl);if(bl.length>12*sim.F.length)throw new Error('too many bomblets');for(const f of sim.F)if(!isFinite(f.x+f.y+f.hp+f.ang+(f.tk||1)))throw new Error('NaN')}for(let i=0;i<30;i++){fx(H);draw()}};
for(const c of cores)for(const foe of['luchador','delinquent','photographer','jester','bomber'])try{AD.ball='bomber';AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  const m=adOppPerks(14,true,null,foe);m.hp=160;AD.card={d:D(foe),tier:'y',m,mult:1};sim=adSim();play(c.id,25)}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}
// team fights: a Bomber partner and a pair of Bombers, each with its own epic
for(const c of cores)for(const team of['duo','pair'])try{AD.ball='bard';AD.wins=3;AD.p=adFresh();adPick(X('bdcr'));const mm=()=>{const m=adFresh();c.a(m);m.core=c.id;for(const x of all)if(!x.core&&x.ok(m))x.a(m);m.hp=130;m.list=[];return m};
  AD.card={d:D('bomber'),tier:'y',m:mm(),mult:1,team,[team==='duo'?'mate':'pair']:{d:D('bomber'),m:mm()}};sim=adSim();play(team,25)}catch(e){err+=c.id+' '+team+' '+String(e.stack).slice(0,200)+' '}
ok('stacked and team fights run and draw '+err,!err&&seen.potato);
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
