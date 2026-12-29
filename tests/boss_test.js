// Boss Balls (The Sword King, Archangel, Archdemon, Eclipse Empress, Kaiju Koi, The Drowned Queen, Grandmaster Wizard, One Ball Army, Gangstar Delinquent): rules, every attack, Adventure card, save and reload, fights with draw(). Expect "failures 0".
// SECS=<n> SEED=<n> node boss_test.js        win rate in Subpath Battle against random subpaths, for n seconds
// BOSS=archangel, archdemon, eclipse, koi, kraken, grandmaster, onearmy or maffia picks the boss for both sims (default swordking)
// PART=0/4 (to 3/4) plays only that quarter of the fights, so four runs can go side by side
// ADV=1 SECS=<n> SEED=<n> node boss_test.js  the same Adventure heroes against the King and against a normal boss, per boss round
const vm = require('vm'), h = require('./harness.js'), ctx = h.makeContext(+process.env.SEED || 5), SECS = +process.env.SECS || 0;
const out = vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
{const k=${process.env.K || '{}'};for(const n in k)Object.assign(eval(n),k[n])}
const bad=[],ok=(n,c)=>{if(!c)bad.push(n)},KG=BOSS.find(b=>b.id==='swordking'),AA=BOSS.find(b=>b.id==='archangel'),DD=BOSS.find(b=>b.id==='archdemon'),BB=BOSS.find(b=>b.id==='${process.env.BOSS || 'swordking'}'),all=[];for(const r of R)for(const x of sbPaths(r.id))all.push([r,x]);
const rnd=()=>all[Math.random()*all.length|0],K=(b=KG)=>[b,sbPaths(b.id)[0]],mkS=L=>{pick=L.map(l=>l[0]);SB.p=L.map(l=>l[1]);SB.on=true;return sim=sbSim()};
const tfOn=f=>f.kng?f.kng.dk:(f.arc||f.dmn||f.bx||{}).tf;let tfT=0,tfN=0;
const run=(dr)=>{let n=0,on=0;const B=(sim.ALL||sim.F).filter(f=>f.d.boss);while(!sim.over&&n++<120*150){step(H);if(B[0]&&!B[0].dead&&tfOn(B[0])){tfT+=H;on=1}if(dr&&n%40===0)draw()}tfN+=on;return sim.win?sim.win.team:-1};
if(${SECS}&&!${+process.env.ADV || 0}){const t0=Date.now();let w=0,n=0,tm=0;const src={};while(Date.now()-t0<${SECS}*1000){const f=n%2,b=rnd();mkS(f?[b,K(BB)]:[K(BB),b]);const t=run();n++;tm+=sim.t;if(t===f)w++;const X=sim.ALL[f].kng||sim.ALL[f].arc||sim.ALL[f].dmn||sim.ALL[f].bx,q={...X.dmg,...(X.healed?{healed:X.healed}:{})};for(const k in q)src[k]=(src[k]||0)+q[k]}
  for(const k in src)src[k]=+(src[k]/n).toFixed(1);return JSON.stringify({w,n,rate:Math.round(100*w/n)+'%',avg:+(tm/n).toFixed(1),formSeen:Math.round(100*tfN/n)+'%',formSecs:+(tfT/Math.max(1,tfN)).toFixed(1),dmgPerFight:src})}
if(${SECS}){const t0=Date.now(),res={};while(Date.now()-t0<${SECS}*1000)for(const w of[4,9,14,19]){const id=ADROSTER[Math.random()*ADROSTER.length|0];AD.ball=id;AD.run={};AD.wins=w;AD.p=adFresh();AD.lv=null;
    const st=adStartPerks(id,AD.p);adPick(st.find(x=>x.core)||st[0]);for(let i=0;i<w;i++){AD.card={boss:i%5===4,tier:'y',extra:0};const o=adOffer();adPick(o.sort((a,b)=>COST[b.r]-COST[a.r])[0]);if(AD.p.pend)AD.p.pend=null}
    const p=JSON.stringify(AD.p);for(const kind of ${JSON.stringify((process.env.KIND || 'king,norm').split(','))}){AD.p=JSON.parse(p);AD.run={bR:w,bK:kind==='king',bI:BB.id};AD.card=adCards()[0];sim=adSim();const t=run(),q=res[w+1+kind]=res[w+1+kind]||[0,0,0,0,0];q[0]++;if(t===0)q[1]++;q[2]+=AD.card.m.hp;q[3]+=AD.card.m.dmg;q[4]+=sim.t}}
  return JSON.stringify(res)}
// lists
ok('not in roster',!R.includes(KG)&&!ALL.includes(KG)&&!ADROSTER.includes('swordking')&&!DSHOP.some(x=>x.id==='swordking'));
ok('one pseudo path',sbPaths('swordking').length===1);
{const j=mk(ALL.find(r=>r.id==='jester'),100,100,0);let q=1;for(let i=0;i<400;i++)if(adJPick(j).boss)q=0;ok('Jester never becomes a boss',q)}
{pick=[KG,ALL[0]];sbMode(false);ok('plain Fight drops the boss',!pick.some(d=>d.boss)&&pick.length===2)}
// kit
const dummy=()=>{const s=mkS([K(),[ALL.find(r=>r.id==='sword'),sbPaths('sword')[0]]]),[k,e]=s.F;ok('140 HP',k.hp===SKG.hp&&k.max===SKG.hp);ok('name',fName(k)==='The Sword King');e.max=e.hp=1e6;s.sd=false;e.d={...e.d,up(){}};return[s,k,e]};
{const[s,k,e]=dummy(),d0=k.dmg;let back=0,rain=0,wave=0,kn=0,st=0,ov=0;const h0=hit;
  for(let i=0;i<120*60;i++){step(H);if(k.kng.st&&k.kng.st.ph===0)back++;rain=Math.max(rain,(s.KSW||[]).length);wave=Math.max(wave,(s.KWV||[]).length);if(k.kng.kn>0)kn++;if(e.stn>0)st++;if(e.stn>SKG.knS+.01)ov++;k.hp=k.max;if(i%60===0)draw()}
  ok('swings back',back>20);ok('rain falls',rain>1);ok('kneels',kn>60);ok('4 waves',wave===SKG.knN);ok('no growth',k.dmg===d0);ok('waves stun',st>0);ok('stun is capped',!ov);ok('all attacks hurt',k.kng.dmg.sword>0&&k.kng.dmg.rain>0&&k.kng.dmg.kneel>0)
  k.hp=k.max*SKG.dk-1;step(H);ok('dark form',k.kng.dk===1&&k.dbl===1&&k.jinv>0);let w2=0;for(let i=0;i<120*12;i++){step(H);k.hp=Math.max(k.hp,20);w2=Math.max(w2,(s.KWV||[]).length);if(i%30===0)draw()}ok('6 dark waves',w2===SKG.knN2)
  k.kng.rip=0;k.d.pr(k);step(H);ok('riposte',k.kng.rip>1&&k.rm===SKG.ripK||k.kng.kn>0)}
// one stun per target per Kneel, waves always end
{const[s,k,e]=dummy();step(H);kngWaves(s,k);for(const q of s.KWV){q.x=e.x-60;q.y=e.y;q.vx=SKG.knV;q.vy=0}let n=0,was=0;for(let i=0;i<240;i++){k.kng.t=9;k.x=k.r;e.x=300;e.y=300;step(H);const on=e.stn>0?1:0;if(on&&!was)n++;was=on}ok('one stun per kneel '+n,n===1);for(let i=0;i<120*20;i++){k.kng.t=9;step(H)}ok('waves end',!s.KWV.length)}
// a stunned king keeps moving afterwards, a kneel cut short gives his speed back
{const[s,k]=dummy();k.kng=null;step(H);k.kng.t=0;k.kng.n=1;step(H);ok('kneel starts',k.kng.kn>0);k.stn=.3;for(let i=0;i<120;i++){k.kng.t=9;step(H)}ok('moves again',Math.hypot(k.vx,k.vy)>100&&!(k.kng.kn>0))}
// Archangel
ok('Archangel is not in the roster',!R.includes(AA)&&!ALL.includes(AA)&&!ADROSTER.includes('archangel')&&!DSHOP.some(x=>x.id==='archangel'));
const angel=()=>{const s=mkS([K(AA),[ALL.find(r=>r.id==='sword'),sbPaths('sword')[0]]]),[k,e]=s.F;e.max=e.hp=1e6;s.sd=false;e.d={...e.d,up(){}};step(H);return[s,k,e]};
{const[s,k,e]=angel(),d0=k.dmg;let up=0,j=0,mid=0,fire=0,hitUp=0,out=0;for(let i=0;i<120*60;i++){const h1=k.hp;step(H);if(arcUp(k)){up++;if(k.hp<h1)hitUp++}const q=k.arc.q;if(q&&q.k==='judge'){j++;if(q.t>ARG.jgM+.05&&Math.hypot(k.x-300,k.y-300)<1)mid++}fire=Math.max(fire,(s.APL||[]).length);if(k.x<k.r-1||k.x>W-k.r+1||k.y<k.r-1||k.y>W-k.r+1)out++;k.hp=k.max;if(i%30===0)draw()}
  ok('leaps',up>200);ok('nothing hurts him in the air',!hitUp);ok('Judgment in the middle',j>200&&mid>100);ok('16 wall sections '+fire,fire===16);ok('stays in the arena',!out);ok('Archangel does not grow',k.dmg===d0);for(const n in k.arc.dmg)ok(n+' hurts',k.arc.dmg[n]>0)}
{const L=[...Array(16)].map((_,i)=>arcRect(i));ok('clockwise from the top left',L[0].x===0&&L[0].y===0&&L[3].x===450&&L[4].x+L[4].w===W&&L[4].y===0&&L[8].x===450&&L[8].y+L[8].h===W&&L[12].x===0&&L[12].y===450&&L[15].y===0)}
{const[s,k,e]=angel();k.hp=80;for(let i=0;i<120*10;i++){k.arc.t=9;k.hp=Math.max(k.hp,k.max*ARG.tf);k.x=100;k.y=100;e.x=500;e.y=500;step(H)}ok('heals 0.5% a second '+k.hp,Math.abs(k.hp-80-k.max*ARG.rg*10)<.2);k.hp=k.max;step(H);ok('no overheal',k.hp<=k.max)}
// the laser starts on his spot and he lands where it stops
{const[s,k,e]=angel();k.x=200;k.y=200;e.x=500;e.y=500;k.arc.t=0;k.arc.n=1;step(H);const x0=k.x,y0=k.y;let x1,y1;while(k.arc.q){if(k.arc.q.t<=ARG.asU)ok('laser starts on his spot',Math.hypot(k.x-x0,k.y-y0)<5);if(k.arc.q.t<ARG.asU+ARG.asT){x1=k.x;y1=k.y}step(H)}ok('lands on the laser',Math.hypot(k.x-x1,k.y-y1)<4);ok('it hunts',Math.hypot(x1-x0,y1-y0)>40);ok('flies on',Math.hypot(k.vx,k.vy)>100)}
// Judgment reaches everyone; a stun cuts it short, gives the wings' armor back and lets him move again
{const[s,k,e]=angel();k.arc.t=0;k.arc.n=2;step(H);ok('wings block half',k.dr===ARG.jgA);let w=0;while(k.arc.q){e.x=60;e.y=60;step(H)}ok('reaches the corner',k.arc.dmg.wings>=ARG.jgD-.01&&!k.dr);k.arc.t=0;k.arc.n=2;step(H);const d=k.arc.dmg.wings;k.stn=.3;for(let i=0;i<240;i++){k.arc.t=9;step(H)}ok('stun stops Judgment',!k.arc.q&&!k.dr&&k.arc.dmg.wings===d&&Math.hypot(k.vx,k.vy)>100)}
// true form: opens once below 65%, stops healing, both fire waves, two lasers, two Judgments
{const[s,k,e]=angel();k.x=100;k.y=100;e.x=500;e.y=500;k.hp=k.max*ARG.tf-1;step(H);ok('true form opens',k.arc.tf===1&&k.jinv>0);const h0=k.hp;for(let i=0;i<60;i++){k.arc.t=9;step(H)}ok('healing stops',k.hp===h0);
  k.arc.t=0;k.arc.n=0;step(H);ok('32 wall sections',s.APL.length===32);k.arc.t=0;k.arc.n=1;let L=0,near=1,ls;step(H);while(k.arc.q){if(k.arc.q.L)ls=k.arc.q.L.map(l=>({...l}));L=Math.max(L,(ls||[]).length);step(H);if(L)draw()}ok('two lasers',L===2);ok('lands on one of them',ls.some(l=>Math.hypot(l.x-k.x,l.y-k.y)<4));
  s.APL=[];k.arc.t=0;k.arc.n=2;const w0=k.arc.dmg.wings;step(H);let bl=0,was=null;while(k.arc.q){e.x=60;e.y=60;step(H);if(s.AFL&&s.AFL!==was){bl++;was=s.AFL}draw()}ok('two blasts',bl===2&&Math.abs(k.arc.dmg.wings-w0-ARG.jgD-ARG.jg2D)<.01);ok('armor given back',!k.dr);
  k.hp=k.max;step(H);ok('never closes again',k.arc.tf===1)}
{const[s,k,e]=angel();k.arc.t=0;k.arc.n=1;step(H);step(H);k.hp=5;step(H);ok('no change in the air',!k.arc.tf);for(let i=0;i<120*4;i++)step(H);ok('opens after landing',k.arc.tf===1)}
{const[s,k,e]=angel();k.arc.t=0;k.arc.n=2;step(H);for(let i=0;i<120;i++)step(H);k.hp=5;step(H);ok('Judgment gives way to the true form',k.arc.tf===1&&!k.arc.q&&!k.dr)}
// Archdemon
ok('Archdemon is not in the roster',!R.includes(DD)&&!ALL.includes(DD)&&!ADROSTER.includes('archdemon')&&!DSHOP.some(x=>x.id==='archdemon'));
const demon=()=>{const s=mkS([K(DD),[ALL.find(r=>r.id==='sword'),sbPaths('sword')[0]]]),[k,e]=s.F;e.max=e.hp=1e6;s.sd=false;e.d={...e.d,up(){}};step(H);return[s,k,e]};
const cast=(k,n)=>{k.dmn.t=0;k.dmn.n=n;step(H)},hold=k=>{k.dmn.t=9};
{const[s,k,e]=demon(),d0=k.dmg;let out=0;for(let i=0;i<120*60;i++){k.hp=k.max*(i<120*30?1:.3);step(H);if(![k.x,k.y,k.vx,k.vy,e.x,e.y,e.vx].every(isFinite))out++;if(k.x<k.r-1||k.x>W-k.r+1||e.x<e.r-1||e.x>W-e.r+1||e.y<e.r-1||e.y>W-e.r+1)out++;if(i%30===0)draw()}
  ok('demon and enemy stay in the arena '+out,!out);ok('Archdemon does not grow',k.dmg===d0&&k.maceR===DMN.R);for(const n in k.dmn.dmg)ok('demon '+n+' hurts',k.dmn.dmg[n]>0);ok('demon heals',k.dmn.healed>0)}
// the chain goes back first, then drags the enemy in, then he spins faster for a while
{const[s,k,e]=demon();k.x=120;k.y=300;e.x=500;e.y=300;cast(k,0);let back=0,ph=0;while(k.dmn.q&&k.dmn.q.ph===0){e.x=500;e.y=300;step(H);if(k.stk[0].x<k.x)back=1}ok('mace thrown back',back);let g=0;while(k.dmn.q&&g++<400){if(k.dmn.q.e)ph=1;else{e.x=500;e.y=300}step(H)}
  ok('caught',ph);ok('dragged next to him '+Math.hypot(e.x-k.x,e.y-k.y),Math.hypot(e.x-k.x,e.y-k.y)<k.r+e.r+60);ok('gets its speed back',Math.hypot(e.vx,e.vy)>50);step(H);ok('frenzy spin',k.spin===DD.spin*DMN.spK);for(let i=0;i<120*3;i++){hold(k);step(H)}ok('frenzy ends',k.spin===DD.spin)}
// a stun in the middle of the drag lets go
{const[s,k,e]=demon();k.x=120;k.y=300;cast(k,0);let g=0;while(k.dmn.q&&!k.dmn.q.e&&g++<400){e.x=520;e.y=300;step(H)}ok('hooked',!!(k.dmn.q&&k.dmn.q.e));k.stn=.3;step(H);ok('stun lets go',!k.dmn.q);for(let i=0;i<240;i++){hold(k);step(H)}ok('demon moves again',Math.hypot(k.vx,k.vy)>100)}
{const[s,k,e]=demon();k.x=300;k.y=300;cast(k,1);const g=new Set;while(k.dmn.q){step(H);for(const q of s.DFB||[])g.add(q.g)}ok('3 waves '+g.size,g.size===3);for(let i=0;i<120*6;i++){hold(k);step(H)}ok('flames leave',!s.DFB.length)}
{const[s,k,e]=demon();e.x=60;e.y=60;k.x=450;k.y=450;cast(k,2);let m=0;while(k.dmn.q){e.x=60;e.y=60;step(H);m=Math.max(m,dmnImps(s,k))}ok('3 imps '+m,m===3);k.hp=100;for(const c of s.C)c.hp=0;for(let i=0;i<360;i++){hold(k);e.x=60;e.y=60;k.x=450;k.y=450;k.cd=1;step(H)}ok('heals the HP of 3 imps '+k.hp,Math.abs(k.hp-100-3*DMN.imH)<.01);
  dmnImp(s,k,300,300,0);k.hp=k.max;s.C[0].hp=0;for(let i=0;i<240;i++){hold(k);step(H)}ok('demon no overheal',k.hp<=k.max)}
// below 65%: wings and portals, no more belly imps
{const[s,k,e]=demon();k.hp=k.max*DMN.tf-1;step(H);ok('hell unleashed',k.dmn.tf===1&&k.jinv>0);const at=new Set;let bel=0,un=0;const pre=new Set;for(let i=0;i<120*18;i++){k.hp=40;e.x=300;e.y=300;hold(k);step(H);for(const c of s.C)if(!pre.has(c)){pre.add(c);DMNP.forEach((p,j)=>{if(Math.hypot(c.x-p[0],c.y-p[1])<30)at.add(j)})}}ok('imps from every portal '+at.size,at.size===4);
  for(let i=0;i<120*40;i++){k.hp=40;step(H);if(k.dmn.q&&k.dmn.q.n===2)bel=1}ok('no belly imps',!bel)}
{const[s,k,e]=demon();k.hp=40;step(H);for(let i=0;i<90;i++){hold(k);step(H)}cast(k,2);ok('takes off',dmnFly(k));const L=new Set;let g=0;while(k.dmn.q&&g++<1200){step(H);for(const q of s.DFL||[])L.add(q);if(g%10===0)draw()}const P=[...L];ok('+ and X: 4 lines '+P.length,P.length===4);const near=(q,a)=>Math.hypot(q.x1-q.x0-a[0],q.y1-q.y0-a[1])<12;
  ok('+',near(P[0],[480,0])&&near(P[1],[0,480])&&Math.abs(P[0].y0-300)<2&&Math.abs(P[1].x0-300)<2);ok('X',near(P[2],[480,-480])&&near(P[3],[480,480]));for(let i=0;i<120*3;i++){hold(k);step(H)}ok('fires burn out',!s.DFL.length);ok('lands moving',Math.hypot(k.vx,k.vy)>100)}
{const[s,k,e]=demon();k.hp=40;step(H);for(let i=0;i<90;i++){hold(k);step(H)}cast(k,2);for(let i=0;i<170;i++)step(H);k.stn=.4;step(H);ok('stun stops the flight',!k.dmn.q);for(let i=0;i<360;i++){hold(k);step(H)}ok('cut lines burn out',!s.DFL.length)}
// the council bosses: shared checks, then what each attack promises
const EE=BOSS.find(b=>b.id==='eclipse'),KK=BOSS.find(b=>b.id==='koi'),QQ=BOSS.find(b=>b.id==='kraken');
const duel=D=>{const s=mkS([K(D),[ALL.find(r=>r.id==='sword'),sbPaths('sword')[0]]]),[k,e]=s.F;e.max=e.hp=1e6;s.sd=false;e.d={...e.d,up(){}};step(H);return[s,k,e]},wait=k=>{k.bx.t=9;k.bx.sl=9;k.bx.hit.clear()},go1=(k,n)=>{k.bx.t=0;k.bx.n=n;step(H)},at=(f,x,y)=>{f.x=x;f.y=y;f.vx=f.vy=0};
for(const D of[EE,KK,QQ]){const id=D.id;ok(id+' is not in the roster',!R.includes(D)&&!ALL.includes(D)&&!ADROSTER.includes(id)&&!DSHOP.some(x=>x.id===id));
  const[s,k,e]=duel(D),d0=k.dmg;let out=0,air=0;for(let i=0;i<120*70;i++){k.hp=k.max*(i<120*35?1:.3);const h0=k.hp;step(H);if(k.gone===1&&k.hp<h0)air++;if(![k.x,k.y,k.vx,k.vy,e.x,e.y,e.vx].every(isFinite))out++;for(const f of[k,e])if(f.x<f.r-13||f.x>W-f.r+13||f.y<f.r-13||f.y>W-f.r+13)out++;if(i%30===0){draw();bxStat(k)}}
  ok(id+' stays in the arena '+out,!out);ok(id+' untouchable when gone',!air);ok(id+' does not grow',k.dmg===d0);ok(id+' true form',k.bx.tf===1);for(const n in k.bx.dmg)ok(id+' '+n+' hurts',k.bx.dmg[n]>0);
  // a stun ends a special and he moves again
  for(let n=0;n<3;n++){const[s,k]=duel(D);go1(k,n);k.stn=.3;for(let i=0;i<240;i++){wait(k);step(H)}ok(id+' moves after a stun '+n,!k.bx.q&&!k.gone&&Math.hypot(k.vx,k.vy)>90)}
  {const[s,k]=duel(D);k.hp=k.max*.39;for(let i=0;i<360;i++){step(H);k.hp=Math.max(k.hp,5)}ok(id+' transforms and comes back',k.bx.tf===1&&k.gone!==1)}}
// Eclipse Empress. Solar Flare: one big hit, a parry turns it around and costs nothing
{const[s,k,e]=duel(EE);at(k,300,300);at(e,470,300);e.len=0;e.spin=0;go1(k,0);let sun=0;while(k.bx.q){at(e,k.x+160,k.y);step(H);sun=Math.max(sun,k.bx.m)}ok('solar flare '+k.bx.dmg.flare,Math.abs(k.bx.dmg.flare-ECG.flD)<.01);ok('full sun '+sun,sun>.95)}
{const[s,k,e]=duel(EE);at(k,300,300);go1(k,0);k.bx.d=1;let turned=0;while(k.bx.q){at(e,k.x+180,k.y);e.ang=Math.PI;step(H);if(k.bx.d<0)turned=1}ok('parry turns the flare',turned);ok('parry costs nothing '+k.bx.dmg.flare,!k.bx.dmg.flare)}
{const[s,k,e]=duel(EE);k.bx.tf=1;let n=0,d=k.bx.d;for(let i=0;i<120*4;i++){wait(k);k.bx.mt=9;at(k,300,300);at(e,300+k.r+e.r+70,300);e.ang=Math.PI;step(H);if(k.bx.d!==d){n++;d=k.bx.d}}ok('corona flares get parried '+n,n>0&&!k.bx.dmg.flare)}
// Star Storm: every star lands, the rift seals
{const[s,k,e]=duel(EE);go1(k,1);const q=s.ecS[0],L=new Set;let g=0,moon=0;while(s.ecS.length&&g++<900){wait(k);step(H);q.L.forEach(p=>L.add(p));moon=Math.min(moon,k.bx.m);if(g%10===0)draw()}ok('stars '+L.size,L.size===ECG.stN);ok('rift seals '+g,g<600);ok('full moon '+moon,moon<-.95);for(let i=0;i<120;i++){wait(k);step(H)}ok('half and half again',Math.abs(k.bx.m)<.05)}
// Totality: safe in the moonlight, burned outside
for(const safe of[0,1]){const[s,k,e]=duel(EE);go1(k,2);let g=0;while((s.ecT||[]).length&&g++<900){wait(k);const q=s.ecT[0];at(e,safe?q.x:q.x<300?540:60,safe?q.y:q.y<300?540:60);at(k,q.x<300?540:60,300);step(H)}ok('totality '+safe,Math.abs(k.bx.dmg.totality-(safe?0:ECG.toD))<.01)}
// the transformation: nothing hurts her, and the moon covers the sun
{const[s,k,e]=duel(EE);k.hp=k.max*ECG.tf-1;step(H);ok('the moon moves',!!(k.bx.q&&k.bx.q.tfm));let lost=0,g=0;while(k.bx.q&&g++<900){const h0=k.hp;at(e,300,300);k.stn=.2;step(H);if(k.hp<h0)lost++;if(g%8===0)draw()}ok('safe while transforming '+g,!lost&&k.bx.tf===1&&!k.gone&&Math.abs(g/120-ECG.tfT)<.1)}
// Blinding Light: one sweep that starts beside the enemy and slows down on it, a stun does not stop it, no corona flares meanwhile
{const[s,k,e]=duel(EE);k.bx.tf=1;at(e,540,540);go1(k,0);const q=k.bx.q;let g=0,fl=0;while(k.bx.q&&g++<1800){k.bx.mt=9;at(e,540,540);k.stn=g===400?.5:k.stn;step(H);if(q.t>ECG.blI&&eclRays(k).length&&q.t>ECG.blI+.4)fl++;if(g%20===0)draw()}ok('one sweep '+(q.a-q.a0),Math.abs(q.a-q.a0)>ECG.blA/2&&Math.abs(q.a-q.a0)<ECG.blA+.01);ok('no flares in the light '+fl,!fl);ok('light hurts',k.bx.dmg.light>0);ok('light ends',k.bx.q!==q&&!k.gone)}
{const T=[];for(const on of[0,1]){const[s,k,e]=duel(EE);k.bx.tf=1;at(e,540,300);go1(k,0);const q=k.bx.q;let g=0;while(!q.off&&g++<1800){k.bx.mt=9;const a=q.a0+(on?q.d*ECG.blA/2:Math.PI+q.d*ECG.blA/2);at(e,300+Math.cos(a)*220,300+Math.sin(a)*220);step(H)}T.push(q.off-ECG.blI);ok('light hits '+on,(k.bx.dmg.light>0)===!!on)}ok('light slows on a target '+T,T[1]>T[0]+.5&&T[1]<=ECG.blT+.02)}
// Zodiac Ring: safe in the gap, one hit outside it
for(const safe of[0,1]){const[s,k,e]=duel(EE);k.bx.tf=1;go1(k,1);const q=s.ecZ[0];let g=0;while(s.ecZ.length&&g++<900){wait(k);k.bx.mt=9;k.bx.ct=ECG.cOn;k.bx.cn=0;const a=q.a+(safe?0:Math.PI);at(e,300+Math.cos(a)*200,300+Math.sin(a)*200);at(k,60,60);step(H);if(g%10===0)draw()}ok('zodiac '+safe+' '+k.bx.dmg.zodiac,Math.abs(k.bx.dmg.zodiac-(safe?0:ECG.znD))<.01)}
// Meteor Shower: only in the eclipse, always left to right
{const[s,k,e]=duel(EE);for(let i=0;i<600;i++)step(H);ok('no meteors before the eclipse',!(s.ecM||[]).length);k.bx.tf=1;let n=new Set;for(let i=0;i<1200;i++){step(H);for(const q of s.ecM||[]){n.add(q);if(q.vx<=0||q.vy<=0)bad.push('meteor direction')}}ok('meteors '+n.size,n.size>8)}
// Koi: whirlpool pulls in, one dive or three, waterfall slams once each
{const[s,k,e]=duel(KK);at(e,480,300);go1(k,0);let far=0,near=1e9;const q=s.koP[0];q.x=300;q.y=300;while(s.koP.length){wait(k);at(k,60,60);step(H);const d=Math.hypot(e.x-300,e.y-300);near=Math.min(near,d)}ok('whirlpool pulls '+near,near<90)}
for(const tf of[0,1]){const[s,k,e]=duel(KK);k.bx.tf=tf;go1(k,1);let n=0,was=0,un=0,g=0;while(k.bx.q&&g++<2000){step(H);const u=k.gone===1?1:0;if(u&&!was)n++;was=u}ok('dives '+n,n===(tf?3:1)&&!k.gone)}
for(let d=0;d<4;d++){const[s,k,e]=duel(KK);at(k,60,60);at(e,300,300);go1(k,2);const q=s.koF[0];q.d=d;q.c=300;while(s.koF.length){wait(k);at(k,60,60);if(q.t<KOI.wfT)at(e,300,300);step(H)}const g=[[300,W],[0,300],[300,0],[W,300]][d];ok('waterfall '+d+' '+k.bx.dmg.fall,Math.abs(k.bx.dmg.fall-KOI.wfD-KOI.wfS)<.01)}
{const[s,k,e]=duel(KK);k.hp=20;step(H);ok('gate',!!(k.bx.q&&k.bx.q.gate));let lost=0;while(k.bx.q){const h0=k.hp;at(e,300,300);step(H);if(k.hp<h0)lost++;draw()}ok('safe during the leap',!lost&&k.bx.tf===1&&!k.gone)}
// Queen: one safe lane for the Kraken, a hit at most once per lane set, riptide drags to its wall, ink halves damage and wears off
{const[s,k,e]=duel(QQ);k.bx.tf=1;at(k,300,60);go1(k,0);ok('three lanes',s.qnL.length===3&&s.qnS.length===1);const q=s.qnS[0];while(s.qnL.length){wait(k);k.bx.w.forEach(w=>w.t=9);q.v?at(e,300,q.c):at(e,q.c,300);step(H)}ok('safe lane',!k.bx.dmg.slam);go1(k,0);const l=s.qnL[0];while(s.qnL.length){wait(k);k.bx.w.forEach(w=>w.t=9);l.d%2?at(e,300,l.c):at(e,l.c,300);step(H)}ok('slam hits once '+k.bx.dmg.slam,Math.abs(k.bx.dmg.slam-QNG.wbD)<.01)}
{const[s,k,e]=duel(QQ);at(e,300,300);go1(k,1);const d=s.qnR[0].d;let m=0;while(s.qnR.length){wait(k);k.bx.w.forEach(w=>w.t=9);at(k,d%2?300:60,d%2?60:300);step(H);m=Math.max(m,[W-e.y,e.x,e.y,W-e.x][d])}ok('riptide drags '+m,m>W-e.r-60&&k.bx.dmg.slam>0)}
{const[s,k,e]=duel(QQ);const dm=()=>{k.jinv=0;const h0=k.hp;e.crit=0;hit(e,k,1,1,1,6);const v=h0-k.hp;k.hp=k.max;return v},a=dm();e.inkU=s.t+1;const b=dm();ok('ink halves '+a+' '+b,b>0&&Math.abs(b-a*QNG.inK)<.01);e.inkU=s.t-.1;ok('ink wears off',Math.abs(dm()-a)<.01)}
// Grandmaster Wizard
const GG=BOSS.find(b=>b.id==='grandmaster'),calmGW=k=>{k.bx.t=9;k.bx.ft=9;k.bx.ct=9};
ok('Grandmaster is not in the roster',!R.includes(GG)&&!ALL.includes(GG)&&!ADROSTER.includes('grandmaster')&&!DSHOP.some(x=>x.id==='grandmaster'));
{const[s,k,e]=duel(GG),d0=k.dmg;let out=0,turned=0,two=0;for(let i=0;i<120*80;i++){k.hp=k.max*(i<120*40?1:.3);if(k.gwOut)k.gwOut.c.hp=k.hp;step(H);if(k.gwOut)turned=1;if(s.gwS&&s.gwS[0])two=Math.max(two,s.gwS[0].L.length);for(const f of s.F){if(![f.x,f.y,f.vx,f.vy].every(isFinite))out++;if(f.x<f.r-13||f.x>W-f.r+13||f.y<f.r-13||f.y>W-f.r+13)out++}if(i%30===0){draw();gwStat(k)}}
  ok('Grandmaster stays in the arena '+out,!out);ok('Grandmaster does not grow',k.dmg===d0);ok('transforms and summons',turned&&two===2&&k.bx.tf===1);for(const n in k.bx.dmg)ok('Grandmaster '+n+' hurts',k.bx.dmg[n]>0)}
{const[s,k]=duel(GG);calmGW(k);s.L=[];k.ang=.7;k.bx.ft=0;gwTick(s,k,H);ok('5 bounces '+s.L[0].pts.length,s.L.length===1&&s.L[0].pts.length===7)}
// Transfiguration: same numbers as the ball he copies, his own HP, and back again
{const[s,k,e]=duel(GG);for(let i=0;i<9;i++)ALL.find(r=>r.id==='sword').up(e);e.udm=1.3;calmGW(k);at(e,60,60);at(k,500,500);k.bx.n=1;k.bx.t=0;let g=0;while(!k.gwOut&&g++<200){step(H);k.bx.ft=k.bx.ct=9}const c=k.gwOut&&k.gwOut.c;ok('he became a sword',c&&c.d===e.d&&s.F.includes(c)&&!s.F.includes(k)&&s.F.length===2);ok('same scaling',c.dmg===e.dmg&&c.len===e.len&&c.udm===e.udm&&c.r===e.r);ok('his own HP',c.hp===k.hp&&c.max===k.max);c.jinv=0;c.hp-=10;at(e,60,60);step(H);ok('copy shares his HP',Math.abs(k.hp-k.max+10)<.01);let n=0;while(k.gwOut&&n++<900){k.bx.ct=9;step(H)}ok('turns back after 5 s '+n,Math.abs(n/120-GWZ.tr)<.1&&s.F.includes(k)&&!s.F.includes(c)&&c.dead&&Math.hypot(k.vx,k.vy)>90)}
// killing the copy kills him, a copy that wins makes him the winner
for(const w of[0,1]){const[s,k,e]=duel(GG);calmGW(k);gwTurn(s,k);const c=k.gwOut.c;(w?e:c).hp=-1;step(H);ok('result while transformed '+w,s.over&&s.win===(w?k:e)&&!k.gwOut)}
// a hurt copy ends early and the book comes; nothing hurts him inside the book
{const[s,k,e]=duel(GG);gwTurn(s,k);k.gwOut.c.hp=k.max*GWZ.tf-1;step(H);ok('back before the book',!k.gwOut);step(H);ok('the book opens',!!(k.bx.q&&k.bx.q.wake));const h0=k.hp;let g=0;while(k.bx.q&&g++<900){k.jinv=0;at(e,k.x+60,k.y);k.stn=.2;hit(e,k,1,1,1,9);k.bld=1;k.bldD=5;step(H);ok('safe in the book',k.hp>=h0-.001);if(g%8===0)draw()}ok('one with the book',k.bx.tf===1&&!k.gwH&&!k.wHide&&Math.hypot(k.vx,k.vy)>90)}
// phase two: 3 fireballs, beams last longer, 2 invincible copies for 4 s
{const[s,k,e]=duel(GG);k.bx.tf=1;k.bx.tfT=0;calmGW(k);k.bx.ft=0;step(H);ok('3 fireballs',s.gwB.length===3);const len=b=>{s.gwP=[];k.bx.tf=b;gwPortal(s,k,k.bx);let n=0;while(s.gwP.length){calmGW(k);step(H);n++}return n};ok('beams last longer',len(1)>len(0)+60);
  k.bx.tf=1;s.gwB=[];for(let r=0;r<12;r++){gwSummon(s,k);const L=s.gwS[0].L.slice();ok('two of the same ball',L.length===2&&L[0].d===L[1].d&&L.every(c=>s.F.includes(c)));let n=0;while(s.gwS.length&&n++<900){calmGW(k);k.hp=k.max;L.forEach(c=>{const h=c.hp;hit(e,c,1,1,1,50);if(c.hp<h)bad.push('summon was hurt')});step(H);if(n%40===0)draw()}ok('gone after 4 s '+n,n<=GWZ.su*120+60&&L.every(c=>c.dead)&&s.F.length===2)}}
// a stun cuts the spell short
{const[s,k]=duel(GG);k.bx.n=1;k.bx.t=0;step(H);k.stn=.3;for(let i=0;i<240;i++){calmGW(k);step(H)}ok('stun stops the spell',!k.bx.q&&!k.gwOut&&Math.hypot(k.vx,k.vy)>90)}
// a printed copy of a hidden boss is visible, and Luchador can grab again after a grab was slipped
{const[s,k,e]=duel(QQ);k.gone=1;pgMakePrint(s,e,k);ok('print is visible',!s.F[s.F.length-1].gone)}
{const[s,k,e]=duel(KK);k.grb={o:e,t:.2,ph:0,y0:0};e.gc=99;bxFree(k);ok('grab released',!k.grb&&e.gc<1)}
// fights against every ball, a mirror match, brawls
let fights=0;const[P0,PN]='${process.env.PART || '0/1'}'.split('/').map(Number);let gi=0;const go=(L,dr)=>{if(gi++%PN!==P0)return;fights++;try{mkS(L);run(dr);if(!sim.over)bad.push('unfinished '+L.map(l=>l[1].id));for(const f of sim.ALL)if(!isFinite(f.hp+f.x+f.r+f.ang))bad.push('NaN '+L.map(l=>l[1].id))}catch(e){bad.push('crash '+L.map(l=>l[1].id)+' '+String(e.stack).slice(0,300))}};
for(const r of R){const L=sbPaths(r.id);go([K(),[r,L[Math.random()*L.length|0]]],1)}for(const r of R){const L=sbPaths(r.id);go([K(AA),[r,L[Math.random()*L.length|0]]],1)}for(const r of R){const L=sbPaths(r.id);go([K(DD),[r,L[Math.random()*L.length|0]]],1)}go([K(DD),K(DD)],1);go([K(DD),K(AA)],1);go([K(),K(DD)],1);go([rnd(),K(DD),rnd(),K(DD),rnd()],1);for(const D of[EE,KK,QQ]){for(const r of R){const L=sbPaths(r.id);go([K(D),[r,L[Math.random()*L.length|0]]],1)}for(const b of BOSS)go([K(D),K(b)],1);go([rnd(),K(D),rnd(),K(D),rnd()],1)}go([K(EE),K(KK),K(QQ)],1);for(const r of R)for(const x of sbPaths(r.id))if(r.id!=='wizard'||Math.random()<.4)go([K(GG),[r,x]],1);for(const b of BOSS)go([K(GG),K(b)],1);go([rnd(),K(GG),rnd(),K(GG),rnd()],1);go([K(AA),K(AA)],1);go([K(AA),K()],1);go([rnd(),K(AA),rnd(),K()],1);go([K(),K()],1);go([K(),rnd(),rnd(),rnd()],1);go([rnd(),K(),rnd(),K(),rnd()],1);
// One Ball Army
const OO=BOSS.find(b=>b.id==='onearmy'),calmO=k=>{k.bx.t=9;k.bx.g=9;k.bx.sq=0},rug=k=>{k.bx.tf=1;k.bx.tfT=0;k.hp=k.max*.5;k.len=66};
ok('One Ball Army is not in the roster',!R.includes(OO)&&!ALL.includes(OO)&&!ADROSTER.includes('onearmy')&&!DSHOP.some(x=>x.id==='onearmy'));
{const[s,k,e]=duel(OO),d0=k.dmg;let out=0,tk=0,cr=0,tu=0;for(let i=0;i<120*90;i++){k.hp=k.max*(i<120*40?1:.4);step(H);if(k.bx.tk)tk++;cr+=(s.vetC||[]).length;tu+=(s.vetU||[]).length;for(const f of s.F){if(![f.x,f.y,f.vx,f.vy,f.ang].every(isFinite))out++;if(f.x<f.r-13||f.x>W-f.r+13||f.y<f.r-13||f.y>W-f.r+13)out++}if(i%30===0){draw();vetStat(k)}}
  ok('One Ball Army stays in the arena '+out,!out);ok('One Ball Army does not grow',k.dmg===d0);ok('crates, turret and tank',cr&&tu&&tk);for(const n in k.bx.dmg)if(n!=='trail')ok('One Ball Army '+n+' hurts',k.bx.dmg[n]>0)}
// standing on the trail hurts, but not once per mine
{const[s,k,e]=duel(OO);calmO(k);at(k,500,500);at(e,120,120);const h=e.hp,m=new Map;s.vetM=[{o:k,L:Array.from({length:10},()=>({x:120,y:120,b:[[120,120],[130,120]],t:0})),t:0,i:0,on:1,w:0,m}];let n=0;while(s.vetM.length&&n++<400){calmO(k);at(e,120,120);step(H)}const d=(h-e.hp)/VET.trD;ok('trail hurts '+d,d>=2&&d<=VET.trN*VET.trG/VET.trC+1.01)}
// 3 rounds, slow first, then fast
{const[s,k,e]=duel(OO);calmO(k);at(k,100,500);at(e,500,100);k.bx.g=0;let n=0,seen=new Set,slow=0,fast=0;while(n++<150){k.bx.t=9;step(H);for(const q of s.vetB||[]){seen.add(q);if(q.t<VET.psT)slow=Math.max(slow,q.v);fast=Math.max(fast,q.v)}}ok('3 rounds '+seen.size,seen.size===3);ok('slow, then fast '+slow+' '+fast,slow<60&&fast>1000)}
// the trail blows up one after another; 3 mines a row in the second form; no target is hit twice in a blink
for(const w of[0,1]){const[s,k,e]=duel(OO);if(w)rug(k);calmO(k);e.pgInv=1e9;k.bx.n=w?2:0;k.bx.t=0;step(H);const g=s.vetM[0];let n=0,L=[],p=0;while(s.vetM.length&&n++<900){calmO(k);k.hp=Math.max(k.hp,40);step(H);if(g.i>p){L.push(g.i-p);p=g.i}}ok('trail of '+g.L.length,g.L.length===VET.trN&&g.L.every(l=>l.b.length===(w?3:1)));ok('staggered',L.length===VET.trN&&L.every(x=>x===1));ok('trail ends',!s.vetM.length)}
// crates: healing stops at full HP, the boost adds 50% and runs out, the turret opens by itself
{const[s,k,e]=duel(OO);const take=w=>{s.vetC=[];k.bx.bag=[w];vetSupply(s,k,k.bx);let n=0;while(s.vetC.length&&n++<1400){calmO(k);at(e,60,60);step(H)}};k.hp=k.max-30;let h=k.hp;e.pgInv=1e9;e.stn=1e9;take(0);ok('crate heals '+(k.hp-h),Math.abs(k.hp-h-VET.crH)<.01);k.hp=k.max-2;take(0);ok('no overheal',k.hp===k.max);
  take(1);ok('boost',k.bx.bo>0);e.pgInv=0;let a=e.hp;vetHurt(k,e,4,'pistol');ok('boost adds half '+(a-e.hp),Math.abs(a-e.hp-4*VET.bsK)<.01);for(let i=0;i<120*VET.bsT+5;i++){calmO(k);step(H)}a=e.hp;vetHurt(k,e,4,'pistol');ok('boost ends',Math.abs(a-e.hp-4)<.01);
  take(2);ok('turret opens',s.vetU.length===1);let n=0;while(s.vetU.length&&n++<2000){calmO(k);step(H)}ok('turret ends',!s.vetU.length)}
// gearing up: invincible, then headband, hair and gatling gun
{const[s,k,e]=duel(OO);calmO(k);k.hp=k.max*VET.tf-1;step(H);ok('gears up',!!(k.bx.q&&k.bx.q.wake));const h0=k.hp;let g=0;while(k.bx.q&&g++<900){k.jinv=0;at(e,k.x+60,k.y);k.stn=.2;hit(e,k,1,1,1,9);k.bld=1;k.bldD=5;step(H);ok('safe while gearing up',k.hp>=h0-.001);if(g%8===0)draw()}ok('rugged',k.bx.tf===1&&!k.wHide&&Math.hypot(k.vx,k.vy)>90);
  e.pgInv=1e9;k.bx.g=0;k.bx.t=99;let n=0,seen=new Set;while(n++<200){k.bx.t=99;step(H);for(const q of s.vetR||[])seen.add(q)}ok('gatling burst '+seen.size,seen.size>12)}
// tank: half damage, shells, over after tkT, damage back to normal; a stun while it falls calls it off
{const[s,k,e]=duel(OO);rug(k);calmO(k);e.d={...e.d,nm:1};const P=mk(ALL.find(r=>r.id==='sword'),60,60,e.team);k.bx.n=1;k.bx.t=0;let n=0;while(!k.bx.tk&&n++<300)step(H);ok('in the tank',!!k.bx.tk);k.jinv=0;let h=k.hp;hit(P,k,1,1,1,10);ok('half damage '+(h-k.hp),Math.abs(h-k.hp-5)<.01);k.bx.g=0;let sh=0;n=0;while(k.bx.tk&&n++<900){k.bx.t=9;k.hp=k.max*.5;step(H);if((s.vetR||[]).some(q=>q.sh))sh=1}ok('shells',sh);ok('tank time '+n,Math.abs(n/120-VET.tkT)<.1);h=k.hp;hit(P,k,1,1,1,10);ok('full damage again',Math.abs(h-k.hp-10)<.01)}
{const[s,k]=duel(OO);rug(k);calmO(k);k.bx.n=1;k.bx.t=0;step(H);k.stn=.3;for(let i=0;i<240;i++){calmO(k);step(H)}ok('stun stops the tank',!k.bx.q&&!k.bx.tk&&!k.dr&&Math.hypot(k.vx,k.vy)>90)}
{const[s,k,e]=duel(OO);rug(k);calmO(k);k.bx.n=0;k.bx.t=0;step(H);let n=0,m=0;while(s.vetN.length&&n++<900){calmO(k);m=Math.max(m,s.vetN.length);step(H)}ok('3 nukes',m===VET.nkN&&n<900)}
// Gangstar Delinquent
const MM=BOSS.find(b=>b.id==='maffia'),calmM=k=>{k.bx.t=9},sym=k=>{k.bx.tf=1;k.bx.tfT=0;k.hp=k.max*.5;k.bx.zc=1e9};
ok('Gangstar is not in the roster',!R.includes(MM)&&!ALL.includes(MM)&&!ADROSTER.includes('maffia')&&!DSHOP.some(x=>x.id==='maffia'));
{const[s,k,e]=duel(MM),d0=k.dmg;let out=0,p1=0;for(let i=0;i<120*110;i++){k.hp=k.max*(i<120*40?1:.4);step(H);if(i===120*40-1)p1=k.bx.zn+k.bx.dmg.loop+k.bx.dmg.thorns+k.bx.dmg.zero;for(const f of s.F){if(![f.x,f.y,f.vx,f.vy,f.ang].every(isFinite))out++;if(f.x<f.r-13||f.x>W-f.r+13||f.y<f.r-13||f.y>W-f.r+13)out++}if(i%30===0){draw();gldStat(k)}}
  ok('Gangstar stays in the arena '+out,!out);ok('Gangstar does not grow',k.dmg===d0);ok('no Symphony tricks in the first form',!p1);for(const n in k.bx.dmg)if(n!=='scorpions')ok('Gangstar '+n+' hurts',k.bx.dmg[n]>0);ok('returned to zero '+k.bx.zn,k.bx.zn>0)}
// the rush needs reach, and leaving it can daze
{const[s,k,e]=duel(MM);let dz=0;for(let r=0;r<30;r++){calmM(k);k.bx.dz=0;e.stn=0;for(let i=0;i<80;i++){calmM(k);at(k,200,300);at(e,340,300);step(H)}const d=k.bx.dmg.rush;for(let i=0;i<20;i++){calmM(k);at(k,100,300);at(e,500,300);step(H)}if(e.stn>0)dz++;ok('no rush from afar',k.bx.dmg.rush-d<GLD.ruD+.01)}ok('rush hits',k.bx.dmg.rush>5);ok('dazes sometimes '+dz,dz>3&&dz<27)}
// birds fly straight lines and leave; more of them in the Symphony
for(const tf of[0,1]){const[s,k,e]=duel(MM);if(tf)sym(k);e.pgInv=1e9;go1(k,0);const seen=new Set,dir=new Map;let n=0,bend=0;while((k.bx.q||s.gldB.length)&&n++<1500){calmM(k);step(H);for(const q of s.gldB||[]){seen.add(q);if(q.fl){const w=dir.get(q);if(w&&w[0]===q.n&&w[1]!==q.a)bend++;dir.set(q,[q.n,q.a])}}}ok('birds '+seen.size,seen.size===(tf?GLD.bdN2:GLD.bdN)&&!bend&&n<1500)}
// a beam that hits makes no scorpions, one that misses makes three, and they go away
for(const miss of[0,1]){const[s,k,e]=duel(MM);at(k,120,300);at(e,450,300);go1(k,1);while(k.bx.q){at(k,120,300);if(miss&&k.bx.q&&k.bx.q.t>GLD.bmA+.02)at(e,120,80);else at(e,450,300);step(H)}const n=s.C.filter(c=>c.d===SCORP).length;ok('scorpions '+miss+' '+n,n===(miss?3:0)&&(k.bx.dmg.beam>0)===!miss);for(let i=0;i<120*GLD.scT+60;i++){calmM(k);step(H);if(i%60===0)draw()}ok('scorpions leave',!s.C.length)}
// thorns on all four walls, each one becomes a wolf
{const[s,k,e]=duel(MM);sym(k);e.pgInv=1e9;go1(k,1);let w=new Set,m=0;for(let i=0;i<120*5;i++){calmM(k);step(H);for(const q of s.gldT||[])w.add(q.w);m=Math.max(m,s.C.filter(c=>c.d===GWOLF).length);if(i%30===0)draw()}ok('thorns on 4 walls',w.size===4);ok('wolves '+m,m===GLD.wfM);for(let i=0;i<120*GLD.wfT;i++){calmM(k);step(H)}ok('wolves leave',!s.C.length)}
// the arrow: he stops, nothing hurts him, then the Symphony
{const[s,k,e]=duel(MM);calmM(k);k.hp=k.max*GLD.tf-1;step(H);ok('takes the arrow',!!(k.bx.q&&k.bx.q.wake));const h0=k.hp,x0=k.x,y0=k.y;let g=0;while(k.bx.q&&g++<900){k.jinv=0;at(e,500,500);k.stn=.2;hit(e,k,1,1,1,9);k.bld=1;k.bldD=5;step(H);ok('safe with the arrow',k.hp>=h0-.001);if(g%8===0)draw()}ok('Symphony',k.bx.tf===1&&!k.gone&&Math.abs(g/120-GLD.wk)<.1&&Math.hypot(k.vx,k.vy)>90)}
// Return to Zero: 35% of separate attacks, none before the Symphony, the enemy's things vanish and his own stay
for(const tf of[0,1]){const[s,k,e]=duel(MM);if(tf)sym(k);let n=0,N=1500;for(let i=0;i<N;i++){k.bx.zc=k.bx.zu=0;k.bx.zq=null;k.bx.q=null;k.jinv=0;const h0=k.hp;hit(e,k,1,1,1,.001);if(k.hp===h0)n++}ok('avoids '+tf+' '+n/N,tf?Math.abs(n/N-GLD.zP)<.05:!n)}
{const[s,k,e]=duel(MM);sym(k);calmM(k);at(k,100,100);at(e,400,300);e.vx=200;e.vy=0;const c=mk(IMP,300,500,e.team);c.o=e;c.hl=9;c.hp=c.max=9;s.C.push(c);s.A.push({o:e,x:300,y:200,vx:1,vy:0,a:0,l:9});s.vetU=[{o:e,x:9,y:9,t:0,g:9,a:0}];gldSpawn(s,k,GWOLF,500,500,0);k.bx.zq=e;const h=k.bx.dmg.zero;gldTick(s,k,H);
  ok('all gone',!s.A.length&&!s.vetU.length&&s.C.length===1&&s.C[0].o===k);ok('behind him',k.x<e.x&&Math.abs(k.y-e.y)<5&&k.x>e.x-160);for(let i=0;i<120*GLD.zT+5;i++){calmM(k);step(H);if(i%9===0)draw()}ok('rushes him',k.bx.dmg.zero-h>GLD.ruDz*5&&!k.bx.q)}
// Infinite Pain Loop: held and hit many times, free afterwards; a miss does nothing
for(const miss of[0,1]){const[s,k,e]=duel(MM);sym(k);at(k,100,300);at(e,450,300);go1(k,2);let n=0,h=e.hp,hits=0,held=0;while(k.bx.q&&n++<900){calmM(k);if(k.bx.q.ph!==2)at(e,450,miss&&k.bx.q.t>GLD.lpA-.05|k.bx.q.ph===1&&miss?60:300);step(H);if(e.hp<h)hits++;h=e.hp;if(k.bx.q&&k.bx.q.ph===2){held++;if(n%5===0)draw()}}ok('loop '+miss+' '+hits,miss?!hits:hits>=20&&Math.abs(held/120-GLD.lpT)<.4);ok('loop is over',!k.gone&&n<900);for(let i=0;i<60;i++){calmM(k);at(k,60,60);step(H)}ok('target is free',!(e.stn>0))}
{const[s,k,e]=duel(MM);sym(k);at(k,200,300);at(e,400,300);go1(k,2);let g=0;while(k.bx.q&&k.bx.q.ph!==2&&g++<200)step(H);k.stn=.3;step(H);ok('a stun breaks the loop',!k.bx.q&&!k.gone)}
for(const r of R)for(const x of sbPaths(r.id))if(r.id!=='wizard'||Math.random()<.4)go([K(MM),[r,x]],1);for(const b of BOSS)go([K(MM),K(b)],1);go([rnd(),K(MM),rnd(),K(MM),rnd()],1);
// Adventure
{AD.ball='sword';AD.p=adFresh();AD.lv=null;AD.nem=null;let n=0,N=600;const seen=new Set;for(let i=0;i<N;i++){AD.run={};AD.wins=4;const c=adCards();if(c[0].d.boss){n++;seen.add(c[0].d.id);ok('comes alone',c.length===1&&c[0].boss);for(let j=0;j<4;j++){const c2=adCards();ok('reroll keeps him',c2.length===1&&c2[0].d===c[0].d)}}else ok('normal round stays normal',c.length===2&&!adCards()[0].d.boss)}
  ok('every boss shows up',seen.size===BOSS.length);ok('1 in 3 '+n,n>N*.25&&n<N*.42);AD.run={};AD.wins=5;ok('only boss rounds',!adCards().some(c=>c.d.boss));
  AD.nem={id:'bow',w:3};let q=0;for(let i=0;i<60;i++){AD.run={};AD.wins=4;if(adCards()[0].d.boss)q=1}ok('Nemesis goes first',!q);AD.nem=null;
  AD.run={bR:4,bK:true};AD.wins=4;const c=adCards()[0],c0=c;ok('no perks',c.m.list.length===0&&c.m.budget>=12);AD.wins=14;AD.run={bR:14,bK:true};const l=adCards()[0];ok('grows with the run',l.m.hp>c.m.hp&&l.m.dmg>c.m.dmg);
  const b=adCardIn(JSON.parse(JSON.stringify(adCardOut(c))));ok('survives a reload',b.d===KG&&b.boss&&b.m.hp===c.m.hp&&b.m.dmg===c.m.dmg);
  AD.run={bR:4,bK:true,bI:'archangel'};AD.wins=4;const ca=adCards()[0],ba=adCardIn(JSON.parse(JSON.stringify(adCardOut(ca))));ok('Archangel card',ca.d===AA&&ca.say==='Be not afraid.'&&ba.d===AA&&ba.m.hp===ca.m.hp);
  AD.run={bR:4,bK:true,bI:'archdemon'};const cd=adCards()[0],bd=adCardIn(JSON.parse(JSON.stringify(adCardOut(cd))));ok('Archdemon card',cd.d===DD&&cd.say==='Abandon all hope.'&&bd.d===DD&&bd.m.hp===cd.m.hp);
  AD.wins=4;const cn=[EE,KK,QQ,GG,OO,MM].map(D=>{AD.run={bR:4,bK:true,bI:D.id};const c=adCards()[0],b=adCardIn(JSON.parse(JSON.stringify(adCardOut(c))));ok(D.id+' card',c.d===D&&c.say===BSA[D.id].say&&b.d===D&&b.m.hp===c.m.hp);return c});
  AD.wins=4;for(const c of[ca,cd,c0,...cn])for(let i=0;i<3;i++){AD.card=c;sim=adSim();ok('card HP',sim.F[1].max===c.m.hp);sim.F[1].hp=sim.F[1].max*.45;for(let j=0;j<30;j++)step(H);ok('no Phase Two',!sim.F[1].ph2);run(1);ok('adventure fight ends',sim.over)}}
return 'fights '+fights+'\\n'+[...new Set(bad)].join('\\n')+'\\nfailures '+bad.length})()`, ctx);
console.log(out); process.exit(/failures [1-9]/.test(out) ? 1 : 0);
