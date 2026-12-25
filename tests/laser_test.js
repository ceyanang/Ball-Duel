// Laser checks: each Adventure build does what its card says, Jester gets the plain beam only,
// and stacked fights and brawls run with draw(). Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)},near=(a,b)=>Math.abs(a-b)<.02;
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id);
const mk=(perks,foeId)=>{AD.ball='laser';AD.wins=1;AD.relics=[];AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=9000;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();return sim.F};
const run=(t,cb)=>{const n=Math.round(t/H);for(let i=0;i<n&&!sim.over;i++){step(H);if(cb)cb()}};
// hold both balls still so only the beam works
const park=(a,e,ax,ay,ex,ey,ang)=>{for(const f of[a,e]){f.vx=f.vy=0;f.spin=0;f.d=Object.assign({},f.d,{spd:0})}a.x=ax;a.y=ay;e.x=ex;e.y=ey;a.ang=ang||0;e.ang=0;a.regen=e.regen=0};
const lost=(e,t)=>{const h0=e.hp;run(t);return h0-e.hp};
ok('in the roster, the shop and the Jester pool',ADROSTER.includes('laser')&&DSHOP.some(x=>x.id==='laser')&&R.some(r=>r.id==='laser'));
{const[a,e]=mk([]);park(a,e,100,300,400,300);a.ft=0;run(.05);ok('plain: a beam comes out and grows once',sim.LB.length===1&&near(a.lh,.2));run(.8);ok('and only once per beam',near(a.lh,.2));run(.3);ok('then it stops to recharge',sim.LB.length===0)}
{const[a,e]=mk(['lzin']);park(a,e,100,300,400,300);a.lh=4;a.ft=0;const q=[lost(e,1),lost(e,1),lost(e,1)],r1=q[1]/q[0],r2=q[2]/q[1];ok('Inferno: damage per second climbs ('+q.map(v=>v.toFixed(1)).join(', ')+')',r1>2&&r2>1.4);run(1.5);ok('and tops out at x'+a.lzIm,lzMul(a,e)===a.lzIm);
  a.ang=Math.PI/2;const h0=lzHeat(a).get(e);run(.5);ok('off target it cools',lzHeat(a).get(e)<h0-.9);run(4);ok('all the way',!lzHeat(a).get(e))}
{const[a,e]=mk(['lzte']);park(a,e,100,300,300,300);let off=0,lo=9,hi=-9;run(8,()=>{const q=sim.LB.find(q=>q.o===a);if(!q)off++;else{lo=Math.min(lo,q.dv);hi=Math.max(hi,q.dv)}});ok('Tesla: the beam never turns off',off<=Math.ceil(a.fcd/H));ok('it strays both ways, never past its limit',lo<-.1&&hi>.1&&hi<=a.lzTa&&lo>=-a.lzTa);ok('it grows about once per second of contact (got '+a.lh.toFixed(1)+')',a.lh>.7&&a.lh<2);
  a.x=a.y=60;a.ang=Math.PI/4;e.x=e.y=520;ok('out of reach is safe',lost(e,1)===0)}
{const[a,e]=mk(['lzsh']);ok('Hero: no gun, a body that hits',!seg(a)&&a.d.body===1&&a.lzSh===1&&a.d.id==='laser');sim.grav=true;a.x=300;a.y=100;a.vx=300;a.vy=0;e.x=300;e.y=5000;const sp=a.mvk*a.d.spd*SP;run(.2);ok('gravity does not touch him',a.lzSh===1&&sp>D('laser').spd*SP*1.4)}
{const[a,e]=mk(['lzsh']);sim.grav=true;e.d=Object.assign({},e.d,{spd:0});let up=0,m0=a.dmgMax,fz=0,sl=0,frz=0;run(25,()=>{e.vx=e.vy=0;e.x=300;e.y=70;if(a.y<300)up++;if(sim.LB.some(q=>q.fz))fz++;if(e.slw>0&&e.slwK<.6)sl++;if(e.frz>0)frz++});ok('he flies up to a target on the ceiling',up*H>8);ok('punches raise his max damage ('+a.dmgMax.toFixed(1)+')',a.dmgMax>m0+1);ok('the frost ray slows but never freezes',fz>0&&sl>0&&frz===0);ok('eye lasers still grow',a.lh>0)}
{const[a,e]=mk(['lzpr']);park(a,e,60,300,450,500);a.lh=3;a.ft=0;sim.PRZ=[{o:a,x:300,y:300,t:1,l:9,p:0,lit:0}];step(H);const q=sim.LB[0];ok('Prism: a crystal splits the beam into 3',q.sg.length===4);ok('and a split beam reaches the enemy',q.cat);
  sim.PRZ=[{o:a,x:300,y:300,t:1,l:9,p:0,lit:0},{o:a,x:0,y:0,t:1,l:9,p:0,lit:0}];step(H);const g=sim.LB[0].sg[1];sim.PRZ[1].x=(g.x+g.ex)/2;sim.PRZ[1].y=(g.y+g.ey)/2;step(H);e.x=60;e.y=60;step(H);ok('a crystal alone slows the aim like an enemy does',sim.LB[0].cat&&a.sl===.1);e.x=450;e.y=500;step(H);ok('split beams split again on the other crystal',sim.LB[0].sg.length===7);
  sim.PRZ=[];a.lzCt=0;step(H);ok('2 crystals appear',sim.PRZ.length===2);run(LZP.prL+.1);ok('and fade',sim.PRZ.length===0)}
{const[a,e]=mk([],'shield');park(a,e,100,300,400,300);e.ang=Math.PI;a.lh=2;a.ft=0;ok('a Shield still blocks the beam',lost(e,1)===0)}
{const[a,e]=mk([]);park(a,e,100,300,400,300);e.refl=1;a.lh=3;a.ft=0;const h0=a.hp;run(1);ok('thorns answer once per beam, not every tick',near(h0-a.hp,1)&&e.refl===1)}
{sim=newSim(D('jester'),D('sword'));const j=sim.F[0];morph(j,D('laser'),4);ok('Jester gets the plain beam with full growth',near(j.lh,.8)&&!j.lz);sim.F[1].hp=sim.F[1].max=900;j.ft=0;j.jT=9;run(2,()=>draw());ok('and it fires',j.lh>=.8);morph(j,D('jester'),0);ok('and morphs out clean',j.lh===undefined)}
const all=ADP.filter(x=>x.b==='laser'),cores=all.filter(x=>x.core);ok('four paths',cores.length===4);
let err='';for(const c of cores)for(const foe of['luchador','delinquent','shinobi','laser','shield','photographer'])try{AD.ball='laser';AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:adOppPerks(14,true,null,foe),mult:1};AD.card.m.hp=400;sim=adSim();let n=0;while(!sim.over&&n++<120*40){step(H);if(n%6===0){draw();for(const f of sim.F)f.adx&&f.adx(f)}for(const f of sim.F)if(!isFinite(f.x+f.y+f.hp+f.ang+f.dmg+f.vx))throw new Error('NaN')}for(let i=0;i<40;i++){sim.ko+=H*4;fx(H);draw()}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}
ok('stacked fights run and draw '+err,!err);
err='';try{sim=newSimN(['laser','laser','jester','laser','laser','shinobi'].map(D),[0,0,0,1,1,1]);['lzin','lzte',0,'lzsh','lzpr'].forEach((c,i)=>{if(c){const p=adFresh();p[c]=1;sim.F[i].d=adDefFor(sim.F[i].d,p);lzApply(sim.F[i],p)}});let n=0;while(!sim.over&&n++<120*40){step(H);if(n%8===0)draw()}}catch(e){err=String(e.stack).slice(0,200)}ok('six fighters in teams '+err,!err);
return out.join('\\n')+'\\nfailures '+fails})()`,ctx));
