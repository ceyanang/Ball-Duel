// Subclass swarm checks (Sword, Bow, Scallywag, Speedster, Forgemaster, One Breath): each build does what its card says, has an outfit, leaves Jester plain,
// and stacked fights and brawls run with draw(). Expect "failures 0". PART=<ball> limits the stacked fights.
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(9);
console.log(vm.runInContext(`(function(PART){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
let fails=0;const out=[],ok=(n,c)=>{if(!c)fails++;out.push((c?'ok   ':'FAIL ')+n)},near=(a,b,e)=>Math.abs(a-b)<(e||.03);
const D=id=>ALL.find(r=>r.id===id),X=id=>ADP.find(x=>x.id===id),IDS=['sword','bow','scallywag','unarmed','hammer','sniper'],DONE=['speed','wham','snls'],OLD=['spf','sbomb'];
const mk2=(id,perks,foeId)=>{AD.ball=id;AD.wins=1;AD.relics=[];AD.p=adFresh();for(const q of perks)adPick(X(q));const m=adFresh();m.hp=9000;m.list=[];AD.card={d:D(foeId||'sword'),tier:'y',m,mult:1};sim=adSim();sim.sd=0;return sim.F};
const run=(t,cb)=>{const n=Math.round(t/H);for(let i=0;i<n&&!sim.over;i++){if(cb)cb();step(H)}};
const park=(a,e,ax,ay,ex,ey)=>{for(const f of[a,e]){f.vx=f.vy=0;f.spin=0;f.d=Object.assign({},f.d,{spd:0});f.regen=0}a.x=ax;a.y=ay;e.x=ex;e.y=ey;e.len=0;e.ang=Math.PI/2};
for(const x of ADP)if(x.core&&(DONE.includes(x.id)||IDS.slice(0,3).includes(x.b)&&!OLD.includes(x.id))){const[a]=mk2(x.b,[x.id]);ok(x.n+' has an outfit',a.njHat&&!!DECO[a.njHat])}
// SWORD
{const[a,e]=mk2('sword',['icy']);park(a,e,80,80,450,450);for(let i=0;i<4;i++)hit(a,e,1);ok('Frozen Throne: a plate per hit',a.jzPl===4);const q=a.hp;hit(e,a,1,1,1,4);ok('a plate eats part of one hit',near(q-a.hp,4-JZP.icA)&&a.jzPl===3);const d=a.dmg;hit(a,e,1);ok('the 5th freezes and sends the plates',e.frz>0&&a.jzPl===0&&sim.JZS.length===4);const h0=e.hp,d1=a.dmg;run(1.3);ok('every shard lands, no growth',near(h0-e.hp,4*d1*JZP.icS,.2)&&a.dmg===d1&&!sim.JZS.length)}
{const[a,e]=mk2('sword',['crit']);park(a,e,80,80,450,450);a.crit=1e-9;const v=[];for(let i=0;i<8;i++){hit(a,e,1);v.push(a.jzR===20?1:0)}ok('Natural 20: a sure crit after 3 misses',v.join('')==='00010001')}
{const[a,e]=mk2('sword',['knight']);park(a,e,80,80,450,450);a.fkT=5;kParry(a,e,2,1);ok('Knight: a block charges the Focus Attack',near(a.fkT,5-JZP.knB))}
{const[a,e]=mk2('sword',['proto']);park(a,e,80,80,450,450);const d=a.dmg;a.hp=a.max*JZP.prH-1;step(H);step(H);ok('Protagonist: powers up once',near(a.dmg,d*JZP.prD)&&a.njHat==='jzhero2')}
// BOW
{const[a,e]=mk2('bow',['eagle']);park(a,e,80,80,450,450);a.ft=99;a.crit=0;a.jzAc=0;step(H);ok('Apple Shot: an apple',a.jzAt>0);const h0=e.hp;jzArrow({o:a},e,1);ok('split for extra damage and a stun',near(h0-e.hp,a.dmg*a.jzAp)&&e.stn>0&&a.jzAt===0)}
{const[a,e]=mk2('bow',['split']);a.volley=3;a.q=[];const n=[];for(let i=0;i<JZP.lfN;i++){a.q=[];fire(a);n.push(a.q.length)}ok('Elven Archer: the last volley is doubled '+n,n[JZP.lfN-1]===6&&n[0]===3)}
{const[a,e]=mk2('bow',['rico']);park(a,e,80,80,450,450);a.ft=99;const ks=[];for(let i=0;i<6;i++){a.q=[];fire(a);if(a.jzNx){ks.push(a.jzNx);a.jzNx=0}}ok('Trick Arrows: they take turns',ks.join('')==='123');for(const k of[1,2,3]){const h0=e.hp,v=a.volley;jzArrow({o:a,jk:k,x:e.x,y:e.y},e,1);ok('trick '+k+' hurts, no growth',e.hp<h0&&a.volley===v)}ok('netted and shocked',e.jzNt>0&&e.stn>0)}
{const[a,e]=mk2('bow',['pierce']);park(a,e,80,300,400,300);a.ft=99;a.jzDc=0;const h0=e.hp,v=a.volley;run(2.5);ok('Dragon Arrow: many bites, no growth',h0-e.hp>jzBow(a,JZP.drD,JZP.drG)*2.9&&a.volley===v&&!sim.JZD.length)}
{const[a,e]=mk2('bow',['homing']);park(a,e,80,80,450,450);a.ft=99;for(let i=0;i<JZP.cuN;i++)jzArrow({o:a},e,1);ok('Cupid: in love',e.jzLv>0);const d0=Math.hypot(a.x-e.x,a.y-e.y);run(.8);ok('drifts to him and cannot hurt',Math.hypot(a.x-e.x,a.y-e.y)<d0-40&&e.cd>0)}
{const[a,e]=mk2('bow',['defl']);park(a,e,80,80,450,450);a.ft=99;for(let i=0;i<JZP.skN;i++)jzParry(a);const v=a.volley,h0=e.hp;run(2.6);ok('Blot Out the Sun: arrows rain, no growth',e.hp<h0&&a.volley===v&&!sim.JZK.length)}
// SCALLYWAG
{const[a,e]=mk2('scallywag',['sxh']);park(a,e,80,80,450,450);for(let i=0;i<3;i++)jzGold(a);ok('Cursed Gold: third treasure',a.jzGt>0);const q=a.hp;hit(e,a,1,1,1,5);ok('takes less',near(q-a.hp,5*JZP.goA));const h0=e.hp;hit(a,e,1,1,1,5);ok('hits harder',near(h0-e.hp,5*JZP.goD))}
{const[a,e]=mk2('scallywag',['skrk']);park(a,e,100,100,450,300);a.xt=99;a.jzKc=0;const h0=e.hp;run(JZP.krW+.1);ok('Kraken: slam and grab',h0-e.hp>=a.dmg*a.jzKr*.99&&e.stn>0&&sim.JZT[0].g);let fl=0;run(JZP.krH+.1,()=>{if(e.vx<-300&&e.vy<0)fl=1});ok('then flings it at the pirate',fl);run(.6);ok('and sinks',!sim.JZT.length)}
// UNARMED, HAMMER
{const[a,e]=mk2('unarmed',['speed']);park(a,e,200,300,300,300);const g=a.dmgMax;for(let i=0;i<JZP.spN;i++)hit(a,e,1);ok('Speedster: the 6th hit starts a lap',!!a.jzLp&&e.stn>0);const h0=e.hp,m=a.dmgMax;let fl=0;run(JZP.spT+.2,()=>{if(Math.hypot(e.vx,e.vy)>400)fl=1});ok('one thunderclap, enemy thrown, no growth',near(h0-e.hp,m*JZP.spD,.1)&&fl&&!a.jzLp&&a.dmgMax===m&&!(e.stn>0))}
{const[a,e]=mk2('hammer',['wham']);park(a,e,80,80,400,400);for(let i=0;i<JZP.foN;i++)hit(a,e,1);ok('Forgemaster: white hot after 3',a.jzHt===3&&!e.jzBr);hit(a,e,1);ok('the 4th brands and erupts',!!e.jzBr&&a.jzHt===0&&sim.JZM.length===JZP.foS);const h0=e.hp,m=a.dmgMax;run(4.3);ok('it burns, no growth, and ends',h0-e.hp>m*JZP.foW&&a.dmgMax===m&&!e.jzBr&&!sim.JZM.length)}
for(const id of IDS){sim=newSim(D('jester'),D('axe'));const j=sim.F[0];morph(j,D(id),4);sim.F[1].hp=sim.F[1].max=900;j.jT=9;run(1.5,()=>draw());ok('Jester gets the plain '+id,!j.jz&&!j.njHat)}
let err='';for(const id of IDS){if(PART&&PART!==id)continue;const all=ADP.filter(x=>x.b===id);for(const c of all.filter(x=>x.core))for(const foe of['luchador','delinquent','bow','laser','shield','sixpaths','jester','dejavu'])try{AD.ball=id;AD.wins=3;AD.p=adFresh();adPick(c);for(let k=0;k<4;k++)for(const x of all)if(!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
  AD.card={d:D(foe),tier:'y',m:adOppPerks(14,true,null,foe),mult:1};AD.card.m.hp=400;sim=adSim();let n=0;while(!sim.over&&n++<120*30){step(H);if(n%8===0){draw();for(const f of sim.F)f.adx&&f.adx(f)}for(const f of[...sim.F,...sim.C])if(!isFinite(f.x+f.y+f.hp+f.ang+f.dmg+f.vx+f.r))throw new Error('NaN')}for(let i=0;i<40;i++){sim.ko+=H*4;fx(H);draw()}}catch(e){err+=c.id+' vs '+foe+' '+String(e.stack).slice(0,200)+' '}}
ok('stacked fights run and draw '+err,!err);
return out.join('\\n')+'\\nfailures '+fails})(${JSON.stringify(process.env.PART||'')})`,ctx));
