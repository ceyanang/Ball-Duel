// Boss Balls (The Sword King, Archangel, Archdemon): rules, every attack, Adventure card, save and reload, fights with draw(). Expect "failures 0".
// SECS=<n> SEED=<n> node boss_test.js        win rate in Subpath Battle against random subpaths, for n seconds
// BOSS=archangel or archdemon picks the boss for both sims (default swordking)
// ADV=1 SECS=<n> SEED=<n> node boss_test.js  the same Adventure heroes against the King and against a normal boss, per boss round
const vm = require('vm'), h = require('./harness.js'), ctx = h.makeContext(+process.env.SEED || 5), SECS = +process.env.SECS || 0;
const out = vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
{const k=${process.env.K || '{}'};for(const n in k)Object.assign(eval(n),k[n])}
const bad=[],ok=(n,c)=>{if(!c)bad.push(n)},KG=BOSS.find(b=>b.id==='swordking'),AA=BOSS.find(b=>b.id==='archangel'),DD=BOSS.find(b=>b.id==='archdemon'),BB=BOSS.find(b=>b.id==='${process.env.BOSS || 'swordking'}'),all=[];for(const r of R)for(const x of sbPaths(r.id))all.push([r,x]);
const rnd=()=>all[Math.random()*all.length|0],K=(b=KG)=>[b,sbPaths(b.id)[0]],mkS=L=>{pick=L.map(l=>l[0]);SB.p=L.map(l=>l[1]);SB.on=true;return sim=sbSim()};
const run=(dr)=>{let n=0;while(!sim.over&&n++<120*150){step(H);if(dr&&n%40===0)draw()}return sim.win?sim.win.team:-1};
if(${SECS}&&!${+process.env.ADV || 0}){const t0=Date.now();let w=0,n=0,tm=0;const src={};while(Date.now()-t0<${SECS}*1000){const f=n%2,b=rnd();mkS(f?[b,K(BB)]:[K(BB),b]);const t=run();n++;tm+=sim.t;if(t===f)w++;const X=sim.ALL[f].kng||sim.ALL[f].arc||sim.ALL[f].dmn,q={...X.dmg,...(X.healed?{healed:X.healed}:{})};for(const k in q)src[k]=(src[k]||0)+q[k]}
  for(const k in src)src[k]=+(src[k]/n).toFixed(1);return JSON.stringify({w,n,rate:Math.round(100*w/n)+'%',avg:+(tm/n).toFixed(1),dmgPerFight:src})}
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
{const[s,k,e]=angel();k.hp=60;for(let i=0;i<120*10;i++){k.arc.t=9;k.hp=Math.max(k.hp,k.max*ARG.tf);k.x=100;k.y=100;e.x=500;e.y=500;step(H)}ok('heals 0.5% a second '+k.hp,Math.abs(k.hp-60-k.max*ARG.rg*10)<.2);k.hp=k.max;step(H);ok('no overheal',k.hp<=k.max)}
// the laser starts on his spot and he lands where it stops
{const[s,k,e]=angel();k.x=200;k.y=200;e.x=500;e.y=500;k.arc.t=0;k.arc.n=1;step(H);const x0=k.x,y0=k.y;let x1,y1;while(k.arc.q){if(k.arc.q.t<=ARG.asU)ok('laser starts on his spot',Math.hypot(k.x-x0,k.y-y0)<5);if(k.arc.q.t<ARG.asU+ARG.asT){x1=k.x;y1=k.y}step(H)}ok('lands on the laser',Math.hypot(k.x-x1,k.y-y1)<4);ok('it hunts',Math.hypot(x1-x0,y1-y0)>40);ok('flies on',Math.hypot(k.vx,k.vy)>100)}
// Judgment reaches everyone; a stun cuts it short, gives the wings' armor back and lets him move again
{const[s,k,e]=angel();k.arc.t=0;k.arc.n=2;step(H);ok('wings block half',k.dr===ARG.jgA);let w=0;while(k.arc.q){e.x=60;e.y=60;step(H)}ok('reaches the corner',k.arc.dmg.wings>=ARG.jgD-.01&&!k.dr);k.arc.t=0;k.arc.n=2;step(H);const d=k.arc.dmg.wings;k.stn=.3;for(let i=0;i<240;i++){k.arc.t=9;step(H)}ok('stun stops Judgment',!k.arc.q&&!k.dr&&k.arc.dmg.wings===d&&Math.hypot(k.vx,k.vy)>100)}
// true form: opens once below 40%, stops healing, both fire waves, two lasers, two Judgments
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
// below 40%: wings and portals, no more belly imps
{const[s,k,e]=demon();k.hp=k.max*DMN.tf-1;step(H);ok('hell unleashed',k.dmn.tf===1&&k.jinv>0);const at=new Set;let bel=0,un=0;const pre=new Set;for(let i=0;i<120*18;i++){k.hp=40;e.x=300;e.y=300;hold(k);step(H);for(const c of s.C)if(!pre.has(c)){pre.add(c);DMNP.forEach((p,j)=>{if(Math.hypot(c.x-p[0],c.y-p[1])<30)at.add(j)})}}ok('imps from every portal '+at.size,at.size===4);
  for(let i=0;i<120*40;i++){k.hp=40;step(H);if(k.dmn.q&&k.dmn.q.n===2)bel=1}ok('no belly imps',!bel)}
{const[s,k,e]=demon();k.hp=40;step(H);for(let i=0;i<90;i++){hold(k);step(H)}cast(k,2);ok('takes off',dmnFly(k));const L=new Set;let g=0;while(k.dmn.q&&g++<1200){step(H);for(const q of s.DFL||[])L.add(q);if(g%10===0)draw()}const P=[...L];ok('+ and X: 4 lines '+P.length,P.length===4);const near=(q,a)=>Math.hypot(q.x1-q.x0-a[0],q.y1-q.y0-a[1])<12;
  ok('+',near(P[0],[480,0])&&near(P[1],[0,480])&&Math.abs(P[0].y0-300)<2&&Math.abs(P[1].x0-300)<2);ok('X',near(P[2],[480,-480])&&near(P[3],[480,480]));for(let i=0;i<120*3;i++){hold(k);step(H)}ok('fires burn out',!s.DFL.length);ok('lands moving',Math.hypot(k.vx,k.vy)>100)}
{const[s,k,e]=demon();k.hp=40;step(H);for(let i=0;i<90;i++){hold(k);step(H)}cast(k,2);for(let i=0;i<170;i++)step(H);k.stn=.4;step(H);ok('stun stops the flight',!k.dmn.q);for(let i=0;i<360;i++){hold(k);step(H)}ok('cut lines burn out',!s.DFL.length)}
// fights against every ball, a mirror match, brawls
let fights=0;const go=(L,dr)=>{fights++;try{mkS(L);run(dr);if(!sim.over)bad.push('unfinished '+L.map(l=>l[1].id));for(const f of sim.ALL)if(!isFinite(f.hp+f.x+f.r+f.ang))bad.push('NaN '+L.map(l=>l[1].id))}catch(e){bad.push('crash '+L.map(l=>l[1].id)+' '+String(e.stack).slice(0,300))}};
for(const r of R){const L=sbPaths(r.id);go([K(),[r,L[Math.random()*L.length|0]]],1)}for(const r of R){const L=sbPaths(r.id);go([K(AA),[r,L[Math.random()*L.length|0]]],1)}for(const r of R){const L=sbPaths(r.id);go([K(DD),[r,L[Math.random()*L.length|0]]],1)}go([K(DD),K(DD)],1);go([K(DD),K(AA)],1);go([K(),K(DD)],1);go([rnd(),K(DD),rnd(),K(DD),rnd()],1);go([K(AA),K(AA)],1);go([K(AA),K()],1);go([rnd(),K(AA),rnd(),K()],1);go([K(),K()],1);go([K(),rnd(),rnd(),rnd()],1);go([rnd(),K(),rnd(),K(),rnd()],1);
// Adventure
{AD.ball='sword';AD.p=adFresh();AD.lv=null;AD.nem=null;let n=0,N=600;const seen=new Set;for(let i=0;i<N;i++){AD.run={};AD.wins=4;const c=adCards();if(c[0].d.boss){n++;seen.add(c[0].d.id);ok('comes alone',c.length===1&&c[0].boss);for(let j=0;j<4;j++){const c2=adCards();ok('reroll keeps him',c2.length===1&&c2[0].d===c[0].d)}}else ok('normal round stays normal',c.length===2&&!adCards()[0].d.boss)}
  ok('every boss shows up',seen.size===BOSS.length);ok('1 in 3 '+n,n>N*.25&&n<N*.42);AD.run={};AD.wins=5;ok('only boss rounds',!adCards().some(c=>c.d.boss));
  AD.nem={id:'bow',w:3};let q=0;for(let i=0;i<60;i++){AD.run={};AD.wins=4;if(adCards()[0].d.boss)q=1}ok('Nemesis goes first',!q);AD.nem=null;
  AD.run={bR:4,bK:true};AD.wins=4;const c=adCards()[0],c0=c;ok('no perks',c.m.list.length===0&&c.m.budget>=12);AD.wins=14;AD.run={bR:14,bK:true};const l=adCards()[0];ok('grows with the run',l.m.hp>c.m.hp&&l.m.dmg>c.m.dmg);
  const b=adCardIn(JSON.parse(JSON.stringify(adCardOut(c))));ok('survives a reload',b.d===KG&&b.boss&&b.m.hp===c.m.hp&&b.m.dmg===c.m.dmg);
  AD.run={bR:4,bK:true,bI:'archangel'};AD.wins=4;const ca=adCards()[0],ba=adCardIn(JSON.parse(JSON.stringify(adCardOut(ca))));ok('Archangel card',ca.d===AA&&ca.say==='Be not afraid.'&&ba.d===AA&&ba.m.hp===ca.m.hp);
  AD.run={bR:4,bK:true,bI:'archdemon'};const cd=adCards()[0],bd=adCardIn(JSON.parse(JSON.stringify(adCardOut(cd))));ok('Archdemon card',cd.d===DD&&cd.say==='Abandon all hope.'&&bd.d===DD&&bd.m.hp===cd.m.hp);
  AD.wins=4;for(const c of[ca,cd,c0])for(let i=0;i<3;i++){AD.card=c;sim=adSim();ok('card HP',sim.F[1].max===c.m.hp);sim.F[1].hp=sim.F[1].max*.45;for(let j=0;j<30;j++)step(H);ok('no Phase Two',!sim.F[1].ph2);run(1);ok('adventure fight ends',sim.over)}}
return 'fights '+fights+'\\n'+[...new Set(bad)].join('\\n')+'\\nfailures '+bad.length})()`, ctx);
console.log(out); process.exit(/failures [1-9]/.test(out) ? 1 : 0);
