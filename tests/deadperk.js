// Dead-perk alarm. Four checks, all driven by ALL / ADROSTER / ADP, so new balls and perks are covered without edits here:
//   1. every perk, on every ball it can be offered to and under every core it can be stacked on, changes the fight state (each stack too);
//   2. universal perks keep working on Jester after he morphs (stats survive, per-hit perks still count);
//   3. morphing into the same fighter twice gives the same numbers as the first time (a missing JDYN entry stacks up).
//   4. every stat adBallApply puts on a fighter is read by something other than the stat panel (catches half-wired perks).
// Expect "failures 0". VERBOSE=1 prints the allowlisted perks that were skipped.
const vm=require('vm'),fs=require('fs'),path=require('path');const h=require('./harness.js');const ctx=h.makeContext(3);
// Perks that are meant to leave the fighter alone. key = a perk-set field that must be read somewhere outside the perk cards.
const ALLOW={
  resist:{why:'a deliberate skip: it only moves the Satsui score',key:'sat'},
  nobl:{why:'changes the perk offers, not the fighter',key:'nobl'},
  gild:{why:'raises the value of mystery cards in the offers',key:'mysB'},
  patron:{why:'gives perk rerolls after a win',key:'pat'},
  court:{why:'adds a second mystery card to the offers',key:'mysN'},
};
// Cards that are never offered: the game hands them out itself.
const GIVEN={akuma:'given by adFate at +4 Satsui',denjin:'given by adFate at -4 Satsui'};
// Stats adBallApply sets that nothing reads, known and harmless.
const UNREAD={hitG:'old samurai hit gap, no perk depends on it'};
// the game without its perk cards (ball definitions stay) and without the base64 audio
const src=fs.readFileSync(process.env.BD_HTML||path.join(__dirname,'..','index.html'),'utf8').split('\n').filter(l=>!/^\s*\{id:'[^']*',r:'/.test(l)&&l.length<20000).join('\n');
const out=JSON.parse(vm.runInContext(`(function(ALLOW,GIVEN){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const fail=[],skip={},O={combos:0,stacks:0,balls:ADROSTER.length,forms:0};const byId=id=>ALL.find(r=>r.id===id),SW=byId('sword'),JE=byId('jester'),RND=Math.random;
const seeded=fn=>{let q=5;Math.random=()=>{q=(q*16807)%2147483647;return q/2147483647};try{return fn()}finally{Math.random=RND}};
const take=(p,x)=>{x.a(p);if(x.core)p.core=x.id;p.taken[x.id]=(p.taken[x.id]||0)+1;return p};
const fresh=()=>{const p=adFresh();p.taken=p.taken||{};return p};
const mine=(x,b)=>(!x.b||adPM(x,b))&&!(x.nb&&!byId(b).spin);
// everything a fighter holds, without functions; other fighters become their index
const ser=(o,d=0)=>{if(o===null||typeof o!=='object')return typeof o==='function'?undefined:typeof o==='number'&&!isFinite(o)?String(o):o;
  if(sim&&d>0){const i=sim.F.indexOf(o);if(i>=0)return'F'+i}if(d>4)return'..';if(o instanceof Map||o instanceof Set)return'size'+o.size;
  if(Array.isArray(o))return o.map(v=>ser(v,d+1));const r={};for(const k in o)if(k!=='adx'&&!(k==='o'&&d>0)){const v=ser(o[k],d+1);if(v!==undefined)r[k]=v}return r};
const S=()=>JSON.stringify(sim.F.map(f=>ser(f)));
const card=()=>{const m=fresh();m.hp=HP0;m.list=[];m.budget=0;return{d:SW,m,tier:'y',boss:false,mut:[],cond:[],extra:0,mult:1}};
// builds the real Adventure fight, then pokes the hooks that perks hide behind: hits, parries, slams and morphs
const shot=(ball,p)=>seeded(()=>{AD.ball=ball;AD.p=p;AD.card=card();sim=adSim();const P=sim.F[0],E=sim.F[1];let t=S();
  P.hp=P.max*.5;for(let i=0;i<3;i++){P.d.up(P);if(P.d.pr)P.d.pr(P)}t+=S();
  if(P.onSlam){E.x=P.x+60;E.y=P.y;P.onSlam(P,E,10);t+=S()}
  if(P.onMorph){let g=0;for(let i=0;i<40;i++){Math.random=()=>i/40;P.jT=5;P.jinv=E.jinv=0;E.stn=0;E.x=P.x+60;E.y=P.y;P.onMorph(P,SW);g+=(P.jgldOn?1:0)+(P.jT||0)/1000;if(i===0)t+=S()}t+=S()+g.toFixed(4)}
  return t});
// 1. every perk does something
for(const ball of ADROSTER){const pool=ADP.filter(x=>mine(x,ball)),starts=[['',()=>fresh()]];
  for(const c of pool)if(c.core&&!GIVEN[c.id])starts.push([c.id,()=>take(fresh(),c)]);
  if(ball==='sf')for(const k in GIVEN)starts.push([k,()=>{const p=fresh();p.pend=k;adFate(p);return p}]);
  const can=(x,p)=>(!x.ok||x.ok(p))&&!(x.core&&p.core);
  const test=(x,name,mk)=>{let p=mk();if(!can(x,p))return false;O.combos++;let prev;try{prev=shot(ball,p)}catch(e){fail.push(ball+' '+name+': '+String(e.stack).slice(0,160));return true}
    for(let k=1;k<=(x.core?1:12);k++){p=mk();for(let i=0;i<k;i++){if(!can(x,p)){p=null;break}take(p,x)}if(!p)break;O.stacks++;
      let now;try{now=shot(ball,p)}catch(e){fail.push(ball+' '+x.id+' stack '+k+' under '+(name||'no core')+': '+String(e.stack).slice(0,160));break}
      if(now===prev){if(ALLOW[x.id])skip[x.id]=ALLOW[x.id].why;else fail.push('DEAD '+ball+': '+x.id+' ('+x.n+') stack '+k+' changes nothing under '+(name||'no core'));break}prev=now}
    return true};
  for(const x of pool){if(GIVEN[x.id]){skip[x.id]=GIVEN[x.id];continue}
    let n=0;for(const[nm,mk]of(x.b||ball==='sword'||ball==='jester')?starts:starts.slice(0,1))if(test(x,nm,mk))n++;
    // some perks need a second step (a spell, or another perk) before they are offered
    if(!n)for(const[nm,mk]of starts){for(const y of pool){if(y===x||GIVEN[y.id])continue;const p=mk();if(!can(y,p))continue;take(p,y);if(!can(x,p))continue;test(x,nm+'+'+y.id,()=>take(mk(),y));n++;break}if(n)break}
    // duo perks need two ingredients at once
    if(!n)duo:for(const y of pool)for(const z of pool){if(y===x||z===x||GIVEN[y.id]||GIVEN[z.id])continue;const mk2=()=>{const p=fresh();for(const q of[y,z]){if(!can(q,p))return null;take(p,q)}return p},p=mk2();if(!p||!can(x,p))continue;test(x,y.id+'+'+z.id,mk2);n++;break duo}
    if(!n)fail.push('UNREACHABLE '+ball+': '+x.id+' ('+x.n+') is never offered')}}
// 2. universal perks through a Jester morph
const num=f=>{const o={};for(const k in f)if(k!=='d'&&typeof f[k]!=='function'&&typeof f[k]!=='object')o[k]=f[k];return o};
const diff=(a,b)=>new Set([...Object.keys(a),...Object.keys(b)].filter(k=>a[k]!==b[k]));
const jes=(x,go)=>seeded(()=>{const p=fresh();if(x)take(p,x);AD.ball='jester';AD.p=p;AD.card=card();sim=adSim();const f=sim.F[0];go(f);return num(f)});
const pair=(x,go)=>diff(jes(null,go),jes(x,go)),born=new Set(Object.keys(mk(SW,0,0,0)));
const TIMER=new Set(['ft']);// a fresh form always starts its shot timer over
for(const x of ADP){if(x.b||x.core||x.nb&&!JE.spin)continue;const p0=fresh();if(x.ok&&!x.ok(p0))continue;
  const d0=pair(x,()=>{}),d1=pair(x,f=>{for(let i=0;i<3;i++)f.d.up(f)}),m0=pair(x,f=>morph(f,SW,0));
  for(const k of d0)if(born.has(k)&&!JKEEP.has(k)&&!TIMER.has(k)&&!m0.has(k))fail.push('LOST jester: '+x.id+' ('+x.n+') no longer changes '+k+' after a morph');
  const per=[...d1].filter(k=>!d0.has(k));if(!per.length)continue;
  const m1=pair(x,f=>{morph(f,SW,0);f.jT=99;for(let i=0;i<3;i++)hit(f,sim.F[1],1)}),m2=pair(x,f=>{morph(f,SW,0);morph(f,JE,0);f.jT=0;hit(f,sim.F[1],1)});
  for(const k of per){if(!m1.has(k))fail.push('LOST jester: '+x.id+' ('+x.n+') stops counting hits ('+k+') inside a form');if(!m2.has(k))fail.push('LOST jester: '+x.id+' ('+x.n+') stops counting hits ('+k+') once he is Jester again')}}
// 3. the same form twice
for(const d of ALL){if(d===JE)continue;O.forms++;const other=d===SW?byId('bow'):SW;
  const [a,b]=seeded(()=>{sim=newSim(JE,SW);const f=sim.F[0];const go=()=>seeded2(()=>{morph(f,d,3);const o=ser(f);for(const k of JKEEP)delete o[k];delete o.d;return o});const a=go();morph(f,other,3);return[a,go()]});
  for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const p=JSON.stringify(a[k]),q=JSON.stringify(b[k]);if(k in a&&p!==q)fail.push('LEAK jester as '+d.id+': '+k+' '+String(p).slice(0,40)+' becomes '+String(q).slice(0,40)+' on the second visit (add it to JDYN)')}}
function seeded2(fn){const R1=Math.random;let q=11;Math.random=()=>{q=(q*16807)%2147483647;return q/2147483647};try{return fn()}finally{Math.random=R1}}
return JSON.stringify({O,fail,skip})})(${JSON.stringify(ALLOW)},${JSON.stringify(GIVEN)})`,ctx));
for(const[id,a]of Object.entries(ALLOW))if(!new RegExp('\\b(?:p|g|P|AD\\.p)\\.'+a.key+'\\b').test(src))out.fail.push('ALLOWLIST '+id+': nothing outside the perk cards reads '+a.key);
// 4. stats nobody reads
{const cut=n=>{const a=src.indexOf('function '+n+'(');const b=src.indexOf('\nfunction ',a+9);return[a,b]},[a,b]=cut('adBallApply'),[c,d]=cut('adStat');
  if(a<0||b<0||c<0||d<0)out.fail.push('CHECK 4 cannot find adBallApply or adStat');
  else{const body=src.slice(a,b),rest=src.slice(0,c)+src.slice(d,a)+src.slice(b),keys=new Set([...body.matchAll(/\bP\.([A-Za-z0-9_]+)\s*[*+\-\/]?=(?!=)/g)].map(m=>m[1]));out.O.stats=keys.size;
    for(const k of keys){const read=new RegExp('\\.'+k+'\\b(?!\\s*=(?!=))').test(rest);if(!read&&!UNREAD[k])out.fail.push('UNREAD '+k+': adBallApply sets it but nothing uses it');if(read&&UNREAD[k])out.fail.push('UNREAD list is stale: '+k+' is used now')}}}
for(const f of out.fail)console.log(f);
if(process.env.VERBOSE)for(const k in out.skip)console.log('allowed '+k+': '+out.skip[k]);
console.log(JSON.stringify(out.O));console.log('failures '+out.fail.length);
process.exitCode=out.fail.length?1:0;
