// Paladin oaths: rule checks plus crash runs with draw() for every oath with all its perks. Expect "failures 0".
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(21);
const r=JSON.parse(vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const bad=[],ok=(c,m)=>{if(!c)bad.push(m)},pk=id=>ADP.find(x=>x.id===id),opp=(id,m)=>({d:ALL.find(r=>r.id===id),tier:'r',boss:false,mult:2,m:Object.assign(adFresh(),{list:[],hp:300},m||{})});
const go=(perks,o)=>{AD.ball='paladin';AD.wins=4;AD.p=adFresh();for(const id of perks)adPick(pk(id));AD.card=o||opp('sword');return sim=adSim()};
// Vengeance: no innate heal, stronger and faster at low HP
{const s=go(['pvng']),P=s.F[0],O=s.F[1];ok(P.steal===0,'vengeance still heals');const hit1=()=>{const a=O.hp;hit(P,O,1,1,1,1);return a-O.hp};const a=hit1();P.hp=P.max*.1;ok(hit1()>a*2,'vengeance rage');step(H);ok(P.hsp>1.5,'vengeance speed');ok(!pk('pally').ok(AD.p),'lay on hands with vengeance')}
{const p=adFresh();p.palLy=1;ok(!pk('pvng').ok(p),'vengeance after lay on hands')}
// Devotion: pillar reaches the whole column, more than the explosion, and the hammer adds its own hit
{const s=go(['pdev']),P=s.F[0],O=s.F[1];P.dmg=10;O.x=300;O.y=60;let a=O.hp;holyBoom(P,300,560,1);const pil=a-O.hp;ok(pil>10,'pillar damage '+pil);ok(s.PL.length===1,'pillar listed');P.dmg=10;a=O.hp;holyHit(P,O,[{x:300,y:40},{x:300,y:60}],1);ok(a-O.hp>pil+1,'hammer damage on top')}
// Oathbreaker: explosions stay, aura slows, third smite maddens
{const s=go(['pbrk']),P=s.F[0],O=s.F[1];O.x=P.x+150;O.y=P.y;step(H);ok(O.palFrU>s.t-H,'aura');for(let i=0;i<3;i++){ok(!(O.wlFearU>s.t),'mad too early');const a=O.hp;P.dmg=3;holyBoom(P,O.x,O.y,1);ok(O.hp<a,'oathbreaker explosion')}ok(O.wlFearU>s.t,'third smite mad')}
// Crown: half share, soak feeds Intervene, King falls = Paladin falls, Second wind can still save him
{const s=go(['pcrn','vit','palkh']),P=s.F[0],O=s.F[1],K=P.palKing;ok(K&&K.team===0&&K.d.name==='The King','king exists');ok(K.max>95,'king gets universal perks and armor');const p0=P.hp,k0=K.hp;hit(O,K,1,1,1,20);ok(Math.abs(p0-P.hp-10)<.01&&Math.abs(k0-K.hp-10)<.01,'half share');ok(P.palSoak===10,'soak');
 P.palIv=0;O.x=K.x+K.r+O.r+20;O.y=K.y;const o0=O.hp;palGuard(s,P,H,1);ok(O.hp<o0-5&&P.palSoak===0&&P.palGdU>s.t,'intervene');
 K.hp=0;s.tick(H);ok(P.hp<=0,'king falls, paladin falls')}
{const s=go(['pcrn']),P=s.F[0],K=P.palKing;P.wind=1;K.hp=0;s.tick(H);ok(P.hp>0,'second wind saves the paladin')}
{const s=go(['pcrn']),P=s.F[0];P.hp=0;step(H);ok(!s.over&&s.F.some(f=>f.kingS),'king fights on alone')}
// opponents never bring a King, and Jester can still wear the Paladin
for(let i=0;i<300;i++)if(adOppPerks(20,true,null,'paladin').core==='pcrn')bad.push('opponent crown');
{const s=sim=newSim(ALL.find(r=>r.id==='jester'),ALL.find(r=>r.id==='sword')),J=s.F[0];J.palSmN=2;morph(J,ALL.find(r=>r.id==='paladin'),4);ok(J.d.id==='paladin'&&J.dmgMax>3&&J.palSmN===undefined,'jester morph');for(let i=0;i<1200&&!s.over;i++){step(H);if(i%9===0)draw()}}
// crash runs: every oath with everything it can hold, against a spread of balls
const foes=['sword','photographer','jester','luchador','sorcerer','delinquent','kunoichi','bow','paladin','shinobi','warlock','vampire'];let fights=0;
for(const c of ['pvng','pdev','pbrk','pcrn'])for(const f of foes){try{AD.ball='paladin';AD.p=adFresh();adPick(pk(c));for(const x of ADP)if(x.b==='paladin'&&!x.core)for(let i=0;i<2;i++)if(!x.ok||x.ok(AD.p))adPick(x);
 AD.wins=4;const m=adOppPerks(14,true,null,f);m.hp=160;AD.card={d:ALL.find(r=>r.id===f),tier:'r',boss:false,mult:2,m};sim=adSim();let n=0;while(!sim.over&&n++<4800){step(H);if(n%12===0)draw();for(const q of sim.F)if(!isFinite(q.x+q.y+q.hp))throw new Error('NaN '+q.d.id)}fights++;adStat(sim.F[0])}catch(e){bad.push('crash '+c+' vs '+f+': '+String(e.stack).slice(0,200))}}
return JSON.stringify({bad,fights})})()`,ctx));
for(const b of r.bad)console.log('FAIL',b);console.log('oath fights',r.fights);console.log('failures '+r.bad.length);process.exitCode=r.bad.length?1:0;
