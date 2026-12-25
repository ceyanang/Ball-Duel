// Wall Splat and the four Duo epics: each effect must fire, stay gated behind both ingredients, reach opponents, and survive
// Jester morphs, 2v2 cards and draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(31);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const bad=[],ok=(c,m)=>{if(!c)bad.push(m)},P=id=>ADP.find(x=>x.id===id),near=(a,b)=>Math.abs(a-b)<1e-6;
// a clean duel: both sides get perk lists, nobody acts on their own
const duel=(mine,his,ball)=>{AD.ball=ball||'sword';AD.wins=3;AD.p=adFresh();for(const i of mine||[])adPick(P(i));const o=adFresh();for(const i of his||[])P(i).a(o);o.list=[];o.hp=100;o.budget=1;
  AD.card={d:ALL.find(r=>r.id==='sword'),tier:'r',boss:false,mult:2,m:o};sim=adSim();const[a,b]=sim.F;a.hp=a.max=b.hp=b.max=100;return[a,b]};
const wall=b=>{b.x=W-b.r+3;b.y=300;b.vx=300;b.vy=0};
const lone=(a,b)=>{a.x=60;a.y=60;a.vx=a.vy=0;a.cd=b.cd=9;a.spin=b.spin=0};
// ---- Wall splat ----
{let[a,b]=duel(['wspl']);ok(near(a.wspl,.3),'wspl stat');lone(a,b);hit(a,b,1,0,1,10);ok(near(b.hp,90),'plain hit '+b.hp);wall(b);step(H);ok(near(b.hp,87),'splat 30% '+b.hp);ok(sim.WK.length===1&&sim.T.some(t=>/SPLAT/.test(t.v)),'splat show');
 hit(a,b,1,0,1,10);wall(b);step(H);ok(near(b.hp,77),'cooldown blocks the 2nd splat '+b.hp);
 sim.t+=1;hit(a,b,1,0,1,10);sim.t+=.6;wall(b);step(H);ok(near(b.hp,67),'too late to splat '+b.hp);
 b.wsO=null;hit(a,b,1,1,1,10);wall(b);step(H);ok(near(b.hp,57),'no-growth hits do not splat '+b.hp);
 hit(a,b,1,0,1,10);morph(b,b.d,0);ok(!b.wsO,'morph clears the mark');
 b.hp=b.max=100;sim.t+=1;hit(a,b,1,0,1,4);sim.t+=.2;hit(a,b,1,0,1,6);wall(b);step(H);ok(near(b.hp,87),'quick hits add up '+b.hp)}
{let[a,b]=duel(['wspl','wspl']);ok(near(a.wspl,.6),'stack value '+a.wspl);ok(!P('wspl').ok({wspl:.6}),'capped at 2 stacks');lone(a,b);b.grb={o:a,t:9,ph:0,y0:0};hit(a,b,1,0,1,10);wall(b);duoBounce(b,sim);ok(near(b.hp,90),'grabbed ball ignored')}
{let[a,b]=duel([],['wspl']);lone(b,a);hit(b,a,1,0,1,10);wall(a);step(H);ok(near(a.hp,87),'opponent splat '+a.hp)}
// ---- gates: only with both ingredients, also for a perk set without a taken list ----
for(const[d,x,y]of[['dbriar','thorn','vamp'],['dopen','salvo','lucky'],['dcorn','adr','lstand'],['daval','bone','fleet']]){const g=(...l)=>{const o=adFresh();delete o.taken;for(const i of l)P(i).a(o);return!!P(d).ok(o)};
  ok(P(d).duo&&P(d).r==='e'&&!P(d).core,d+' is a duo epic');ok(!g()&&!g(x)&&!g(y),d+' offered without both');ok(g(x,y),d+' missing with both');ok(!g(x,y,d),d+' offered twice')}
// ---- Blood Briar ----
{let[a,b]=duel(['thorn','vamp','dbriar']);a.hp=50;hit(b,a,1,0,1,5);ok(near(a.hp,46)&&near(b.hp,99),'briar heals '+a.hp+' '+b.hp);[a,b]=duel(['thorn','vamp']);a.hp=50;hit(b,a,1,0,1,5);ok(near(a.hp,45),'no briar');
 [a,b]=duel([],['thorn','vamp','dbriar']);b.hp=50;hit(a,b,1,0,1,5);ok(near(b.hp,46),'opponent briar '+b.hp);b.hp=2;hit(a,b,1,0,1,5);ok(b.hp<=0,'briar does not raise the dead')}
// ---- Opening Act ----
for(const side of[0,1]){const L=['salvo','lucky','dopen'],F=duel(side?[]:L,side?L:[]),a=F[side],b=F[1-side],D=[];a.crit=1e-9;b.max=b.hp=1e4;for(let i=0;i<5;i++){const h0=b.hp;sim.t+=1;hit(a,b,1,0,1,10);D.push(h0-b.hp)}
  ok(D.slice(0,4).every(v=>near(v,20*a.critM))&&near(D[4],10),'opening act '+side+' '+D);a.opC=0;a.opU=0;const h0=b.hp;for(let i=0;i<6;i++)hit(a,b,1,0,1,1);ok(near(h0-b.hp,12*a.critM)&&a.opC===1,'a volley counts as one hit '+(h0-b.hp)+' '+a.opC)}
{AD.ball='sword';AD.p=adFresh();for(const i of['proto','salvo','lucky','dopen'])adPick(P(i));const s=adSim();sim=s;const[a,b]=s.F;a.crit=1e-9;b.max=b.hp=1e4;const D=[];for(let i=0;i<6;i++){const h0=b.hp;sim.t+=1;hit(a,b,1,0,1,10);D.push(h0-b.hp)}ok(D[4]>30&&D[5]<15,'Protagonist gets 5 '+D)}
// ---- Cornered ----
{let[a,b]=duel(['adr','lstand','dcorn']);
 const deal=v=>{a.hp=v;b.hp=100;hit(a,b,1,0,1,10);return 100-b.hp},hurt=v=>{a.hp=v;hit(b,a,1,0,1,10);return v-a.hp};
 ok(near(deal(70),10)&&near(deal(60),12.5)&&near(deal(50),12.5)&&near(deal(30),12.5),'cornered damage');ok(near(hurt(70),10)&&near(hurt(60),5.5)&&near(hurt(50),5.5)&&near(hurt(30),5.5),'cornered guard '+hurt(50));
 [a,b]=duel(['adr','lstand']);ok(near(deal(50),10)&&near(hurt(50),10),'plain at 50%')}
// ---- Avalanche ----
for(const side of[0,1]){const L=['bone','fleet','daval'],F=duel(side?[]:L,side?L:[]),a=F[side],b=F[1-side];lone(b,a);b.x=300;b.y=300;for(let i=0;i<5;i++){wall(a);step(H)}ok(a.avN===3,'avalanche charges '+a.avN);
  b.hp=100;hit(a,b,1,1,1,10);ok(near(b.hp,90)&&a.avN===3,'no-growth hits keep the charges');b.hp=100;hit(a,b,1,0,1,10);ok(near(b.hp,85.5)&&!a.avN,'avalanche hit '+b.hp);b.hp=100;hit(a,b,1,0,1,10);ok(near(b.hp,85.5),'same volley');sim.t+=.3;b.hp=100;hit(a,b,1,0,1,10);ok(near(b.hp,90),'spent')}
// ---- opponents roll them, Jester keeps thorns through a morph ----
{let n=0,sp=0;for(let i=0;i<4000;i++){const o=adOppPerks(24,true,null,'sword');if(o.list.some(x=>x.duo))n++;if(o.wspl)sp++;for(const x of o.list)if(x.duo&&!['blbr','oact','crnr','avla'].some(k=>o[k]))bad.push('opp flag')}ok(n>20&&sp>200,'opponents roll duos '+n+' '+sp)}
{const[a,b]=duel(['thorn','vamp','dbriar'],[],'jester');morph(a,ALL.find(r=>r.id==='sword'),0);ok(near(a.refl,1)&&a.blbr&&a.steal>=.1,'jester keeps briar '+a.refl)}
// ---- stacked fights with draw() ----
let fights=0,un=0;const all=['wspl','wspl','thorn','vamp','dbriar','salvo','lucky','dopen','adr','lstand','dcorn','bone','fleet','daval'];
for(const id of ${process.env.FAST?'[]':'ADROSTER'}){for(let k=0;k<${+process.env.RUNS||1};k++)try{AD.ball=id;AD.p=adFresh();AD.wins=5;for(const x of all)adPick(P(x));const cs=adCards();AD.card=cs[(fights)%cs.length];for(const x of all)P(x).a(AD.card.m);sim=adSim();let n=0;while(!sim.over&&n++<120*90){step(H);if(n%9===0)draw()}
  for(const f of sim.F)if(!(f.hp===f.hp)||!(f.x===f.x))bad.push(id+' NaN');adStat(sim.F[0]);if(!sim.over)un++;fights++}catch(e){bad.push(id+' crash '+String(e.stack).slice(0,200))}}
return 'fights '+fights+' unfinished '+un+(bad.length?'\\n'+bad.slice(0,12).join('\\n'):'')+'\\nfailures '+bad.length})()`,ctx));
