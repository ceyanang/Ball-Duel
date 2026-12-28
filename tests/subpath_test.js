// Subpath Battle: every subpath of every ball fights random others through sbSim(), with draw(). Expect "failures 0".
// node subpath_test.js            rules, one pass over all subpaths, brawls and team fights
// BALL=<id> limits the tested subpaths to one ball (opponents stay random)
// RUNS=<n> SEED=<n> node subpath_test.js   also prints win rates: n fights per subpath against random subpaths
const vm = require('vm'), h = require('./harness.js'), ctx = h.makeContext(+process.env.SEED || 5);
const RUNS = +process.env.RUNS || 0;
const out = JSON.parse(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const BALL=${JSON.stringify(process.env.BALL||'')},bad=[],ok=(n,c)=>{if(!c)bad.push(n)},all=[];for(const r of R)for(const x of sbPaths(r.id))all.push([r,x]);
SB.on=true;let draws=0,fights=0;
const run=(L,dr)=>{pick=L.map(l=>l[0]);SB.p=L.map(l=>l[1]);const nm=L.map(l=>l[1].id).join('/');fights++;
  try{sim=sbSim();let n=0;while(!sim.over&&n++<120*150){step(H);if(dr&&n%150===0)draw()}
    if(!sim.over)bad.push('unfinished '+nm);for(const f of sim.ALL)if(!isFinite(f.hp)||!isFinite(f.x)||!isFinite(f.r))bad.push('NaN '+nm);
    if(!sim.win)draws++;return sim.win?sim.win.team:-1}catch(e){bad.push('crash '+nm+' '+String(e.stack).slice(0,200));return -1}};
const rnd=()=>all[Math.random()*all.length|0];
for(const r of R)ok('no subpaths for '+r.id,sbPaths(r.id).length>=2);
for(const [r,x] of all){ok('text '+x.id,sbTxt(x)&&!/Unlocks|Worth/.test(sbTxt(x)));pick=[r,r];SB.p=[x,x];sim=sbSim();
  const P=sim.F[0],pl=newSim(r,r).F[0],K=Object.keys(P).filter(k=>!(k in pl)&&!['sbp','sbn','adx'].includes(k));ok('path does nothing '+x.id,K.length||P.dmg!==pl.dmg||P.len!==pl.len);
  ok('name '+x.id,fName(P)===r.name+' ('+x.n+')')}
const E=id=>all.find(a=>a[1].id===id),mates=(id,n)=>{pick=[E(id)[0],E('icy')[0]];SB.p=[E(id)[1],E('icy')[1]];const s=sbSim();ok('partners '+id,s.ALL.length===2+n&&s.ALL.slice(2).every(k=>k.team===0&&k.sbOwn===s.F[0])&&!s.teams)};
mates('cmd',2);mates('ryu',1);mates('ken',1);mates('pcrn',1);mates('akuma',0);
pick=[ALL.find(r=>r.id==='bow'),ALL.find(r=>r.id==='sword')];SB.p=[E('icy')[1],E('icy')[1]];ok('wrong ball gets a new subpath',sbOf(0).b==='bow'&&sbOf(1).id==='icy');
const W=sbPaths('wizard');ok('wizard has 6 spell pairs',W.length===6&&new Set(W.map(x=>x.id)).size===6);
for(const x of W){const g=sbSet(x);ok('two spells '+x.id,g.spells.length===2&&x.w2.every(q=>g[q.id]===1)&&!/can only learn/.test(sbTxt(x)))}
{pick=['wizard','sword'].map(i=>ALL.find(r=>r.id===i));SB.p=[W.find(x=>x.id==='arm+tpt'),sbPaths('sword')[0]];sim=sbSim();const [w,e]=sim.F,g0=JSON.stringify([e.dmg,e.len,e.cs,e.crit]);
ok('small ward in this mode',w.maB===WZSB.a&&w.maM===WZSB.a&&w.maG===1);ok('spells nerfed',w.spD===WZSB.d&&w.spC===WZSB.c);
hit(e,w,1);ok('ward soaks the hit',w.hp===w.max&&w.maB<WZSB.a);ok('enemy grows on the ward',JSON.stringify([e.dmg,e.len,e.cs,e.crit])!==g0);
const t=sbTxt(SB.p[0]);ok('ward text',t.includes('first '+WZSB.a+' damage you take, then')&&t.includes('after 8 seconds')&&t.includes('Recharges in 5.2 seconds'));
const P=mk(pick[0],100,100,0),g=adFresh();ADP.find(x=>x.id==='arm').a(g);adBallApply(P,g,'wizard');ok('Adventure ward untouched',P.maM===9&&!P.maG&&P.spD===1&&P.spC===1)}
const res={};
if(!${RUNS}){for(const a of all)if(!BALL||a[0].id===BALL)run([a,rnd()],1);
  for(let i=0;i<12;i++)run([E(['cmd','ryu','ken','pcrn'][i%4]),...Array.from({length:i%5+1},rnd)],1)}
else for(const a of all){if(BALL&&a[0].id!==BALL)continue;let w=0,n=0;for(let i=0;i<${RUNS};i++){const b=rnd(),f=i%2,t=run(f?[b,a]:[a,b]);if(t>=0){n++;if(t===f)w++}}res[a[0].id+':'+a[1].id]=[w,n]}
return JSON.stringify({n:all.length,fights,draws,bad:bad.slice(0,12),nbad:bad.length,res})})()`, ctx));
if (RUNS) console.log(JSON.stringify(out.res));
console.log('subpaths', out.n, 'fights', out.fights, 'draws', out.draws, out.bad.join('\n')); console.log('failures', out.nbad);
process.exit(out.nbad ? 1 : 0);
