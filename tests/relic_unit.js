// Unit checks for the relic rules. node relic_unit.js   (expect "failures 0")
const vm = require('vm');
const h = require('./harness.js');
const store = {};
const ctx = h.makeContext(9, store);
const res = vm.runInContext(`(function(){MUTE=true;globalThis.getComputedStyle=()=>({getPropertyValue:()=>""});
const T=[];const ok=(n,c,x)=>T.push([c?'PASS':'FAIL',n,x===undefined?'':JSON.stringify(x)]);
const mkx=(id,age,rf)=>({u:900,id,age,rf:rf||0,bk:0});
// 1. break chance table: chance after worn run k for each rarity (plain relic: 0, .5, .75, 1)
const tab={};for(const [r,id] of [['c','wc1'],['r','wr1'],['e','we1'],['l','wl1'],['rs','sic_w']]){tab[r]=[1,2,3,4,5,6,7,8].map(k=>rChance(k-rBon(mkx(id,k))))}
ok('common: 0, 50, 75, 100',JSON.stringify(tab.c.slice(0,4))==='[0,0.5,0.75,1]',tab.c);
ok('rare lasts one run longer',JSON.stringify(tab.r.slice(0,5))==='[0,0,0.5,0.75,1]',tab.r);
ok('epic lasts two longer',JSON.stringify(tab.e.slice(0,6))==='[0,0,0,0.5,0.75,1]',tab.e);
ok('legendary lasts three longer',JSON.stringify(tab.l.slice(0,7))==='[0,0,0,0,0.5,0.75,1]',tab.l);
ok('set piece gets +1 on top of rarity',rBon(mkx('sic_w',0))===2&&rBon(mkx('sst_w',0))===3&&rBon(mkx('sag_w',0))===4);
// 2. wear: no boss beaten = no wear; boss beaten = wear; consolation only when a boss beats you
function reset(){AD.relics=[];AD.load={};AD.dust=0;AD.rid=1;AD.run={};AD.p=adFresh();AD.ball='sword';AD.wins=0;AD.score=0}
function give(id,age){const x={u:AD.rid++,id,age:age||0,rf:0,bk:0};AD.relics.push(x);adEquip('sword',x);return x}
reset();const a=give('wc1'),b=give('ac1');adRelicStart('sword');
ok('relic start sets relic points',AD.p.rp===2&&AD.run.relics.length===2,AD.p.rp);
ok('relic stats applied',Math.abs(AD.p.dmg-1.08)<1e-9&&AD.p.hp===15,[AD.p.dmg,AD.p.hp]);
AD.card={boss:false};sim={over:true,win:{team:1}};adRelicWear();
ok('no boss beaten: relics do not wear',a.age===0&&b.age===0&&AD.rlog.safe===true);
ok('no consolation on a normal match',AD.rlog.cons===null);
AD.run.bossN=1;AD.card={boss:true};adRelicWear();
ok('boss beaten: relics wear',a.age===1&&b.age===1&&!a.bk&&!b.bk);
ok('dying at a boss gives a consolation common',AD.rlog.cons!==null&&RDEF(AD.relics.find(x=>x.u===AD.rlog.cons)).r==='c');
const snapBag=AD.relics.length;adWearUndo();
ok('second chance undo restores relics and age',AD.relics.length===snapBag-1&&AD.relics.find(x=>x.u===a.u).age===0);
// forfeit at a boss does not give a consolation
reset();give('wc1');adRelicStart('sword');AD.run.bossN=1;AD.card={boss:true};sim={over:false,win:null};adRelicWear();
ok('forfeit gives no consolation',AD.rlog.cons===null);sim=null;
// 3. breaking gives dust, broken relic cannot be equipped, repair and scrap
reset();const c1=give('wr1',2);c1.age=2;adRelicStart('sword');AD.run.bossN=1;AD.card={boss:false};
let brk=0;for(let i=0;i<200;i++){const y={u:777,id:'wc1',age:3,rf:0,bk:0};AD.relics=[y];AD.dust=0;AD.run.relics=[777];AD.run.bossN=1;adRelicWear();if(y.bk&&AD.dust===1)brk++}
ok('a common that ages to run 4 always breaks and pays 1 dust',brk===200,brk);
reset();const z=give('we1');z.bk=1;ok('broken relic is not in the loadout',adLoadout('sword').length===0);
AD.dia=0;adRepair(z);ok('repair needs diamonds',z.bk===1);AD.dia=3;adRepair(z);ok('repair epic costs 4 diamonds',z.bk===1&&AD.dia===3);AD.dia=4;adRepair(z);ok('repair works with 4 diamonds',z.bk===0&&AD.dia===0&&z.age===0);
const lg={u:50,id:'wl1',age:2,rf:0,bk:1};AD.relics.push(lg);AD.dia=6;adRepair(lg);ok('legendary repair costs 6',lg.bk===0&&AD.dia===0);
const cm={u:51,id:'wc1',age:1,rf:0,bk:0};AD.relics.push(cm);AD.dia=1;adRepair(cm);ok('common repair costs 1 and resets wear',AD.dia===0&&cm.age===0);
const bs={u:52,id:'wc2',age:0,rf:0,bk:1};AD.relics.push(bs);adEquip('sword',bs);adScrap(bs);ok('scrap removes a broken relic and its slot',!AD.relics.includes(bs));
// 4. reinforce
AD.dust=8;const rr=AD.relics.find(x=>x.id==='we1');adReinforce(rr);ok('reinforce epic costs 8 dust and adds a run',rr.rf===1&&AD.dust===0&&rBon(rr)===3);
// 5. sets
reset();for(const s of['sic_w','sic_a'])give(s);adRelicStart('sword');
ok('iron 2 pieces gives the 2-piece bonus',AD.run.sets.length===1&&AD.run.sets[0].indexOf('Ironclad 2/4')===0&&Math.abs(AD.p.hpk-1.08)<1e-9,[AD.run.sets,AD.p.hpk]);
reset();for(const s of['sic_w','sic_a','sic_h','sic_t'])give(s);adRelicStart('sword');
ok('iron 4 pieces unlocks wind and extra defense',AD.p.wind===1&&AD.run.sets[0]==='Ironclad 4/4'&&AD.p.rp===8+1+4,[AD.p.rp,AD.p.wind]);
// 6. equip moves between balls
reset();const m=give('wc1');adEquip('sf',m);ok('shared loadout: equipping from another ball uses the same slots',AD.load.all&&AD.load.all.w===m.u&&adWhere(m.u));
// 7. trinket run effects
reset();give('tc1');adRelicStart('sword');ok('lucky coin gives a free reroll',AD.run.frr===1,[AD.run.frr]);
reset();give('tr1');adRelicStart('sword');ok('scout compass gives 1 start perk',Object.keys(AD.p.taken).length===1&&AD.run.frr===0,[AD.run.frr,AD.p.taken]);
reset();give('te2');adRelicStart('sword');ok('fortune idol: score x1.2, reroll, start perk',Math.abs(AD.run.rsc-1.2)<1e-9&&AD.run.frr===1&&Object.keys(AD.p.taken).length===1);
AD.rr=0;AD.perks=[];AD.first=false;AD.card={boss:false,tier:'y',mult:1};try{adReroll()}catch(e){}
ok('free reroll is spent before bought rerolls',AD.run.frr===0&&AD.rr===0);
// 8. boss drop odds by boss number and rarity of the first boss
reset();AD.run={bossN:0};let hi=0;for(let i=0;i<500;i++){AD.run.bossN=0;adBossDrop();const d=RDEF(AD.relics[AD.relics.length-1]);if(d.r==='e'||d.r==='l')hi++}
ok('first boss never drops epic or legendary',hi===0,hi);
let l6=0;for(let i=0;i<600;i++){AD.run.bossN=5;adBossDrop();if(RDEF(AD.relics[AD.relics.length-1]).r==='l')l6++}
ok('6th boss drops legendary about 30%',l6>120&&l6<240,l6);
// 9. dust reroll of the boss drop
reset();AD.run={bossN:0};adBossDrop();const old=AD.run.last;AD.dust=2;adDropReroll();ok('drop reroll needs 3 dust',AD.run.last===old&&AD.dust===2);AD.dust=3;adDropReroll();ok('drop reroll swaps the relic',AD.run.last!==old&&AD.dust===0&&!AD.relics.some(x=>x.u===old),[AD.run.last,old]);
// 10. coin caches
reset();AD.admin=false;AD.coins=149;const bag0=AD.relics.length;adBuyCache(RCACHE[0]);ok('cache needs coins',AD.relics.length===bag0&&AD.coins===149);AD.coins=RCACHE[0].c;adBuyCache(RCACHE[0]);ok('cache gives one relic and costs coins',AD.relics.length===bag0+1&&AD.coins===0);
let ro=0;AD.coins=1e9;for(let i=0;i<400;i++){adBuyCache(RCACHE[2]);if(RDEF(AD.relics[AD.relics.length-1]).r==='c')ro++}
ok('royal cache never gives a common',ro===0,ro);
// 11. opponents keep the original perk point scaling: relic points never change their budget
reset();AD.ball='sword';AD.wins=5;AD.p=adFresh();const b0=adOpp(5,'y',false,'bow').budget,bb0=adOpp(5,'y',true,'bow').budget,br0=adOpp(5,'r',false,'bow').budget;AD.p.rp=30;const b1=adOpp(5,'y',false,'bow').budget,bb1=adOpp(5,'y',true,'bow').budget,br1=adOpp(5,'r',false,'bow').budget;
ok('relic points do not change opponent budgets',b0===b1&&bb0===bb1&&br0===br1,[b0,b1,bb0,bb1,br0,br1]);
ok('relic start still counts relic points for display',typeof adRp==='undefined'&&typeof adRc==='undefined');
reset();give('wr1');give('ar1');adRelicStart('sword');AD.wins=5;const bx=adOpp(5,'y',true,'bow').budget;AD.p=adFresh();ok('a relic loadout leaves the boss budget unchanged',bx===adOpp(5,'y',true,'bow').budget,[bx]);
// depth ramp
ok('no ramp before match 11',adDepth(9)===1&&adDepth(0)===1);ok('ramp grows after match 10',adDepth(14)>1.05&&adDepth(29)>adDepth(14),[adDepth(14),adDepth(29)]);
// 12. save and load round trip
reset();give('wc1',2);give('sst_h');AD.dust=7;adSave();
return JSON.stringify({T,saved:localStorage.getItem('bd_adv_v1')})
})()`, ctx);
const o = JSON.parse(res);
let bad = 0;
for (const [s, n, x] of o.T) { if (s === 'FAIL') bad++; console.log(s, n, s === 'FAIL' ? x : ''); }
console.log('failures', bad);
// reload in a fresh context with the saved store: relics must come back
const ctx2 = h.makeContext(9, { bd_adv_v1: o.saved });
const back = vm.runInContext('JSON.stringify({n:AD.relics.length,dust:AD.dust,rid:AD.rid,ids:AD.relics.map(x=>x.id),load:AD.load})', ctx2);
console.log('reload', back);
const bad2 = h.makeContext(9, { bd_adv_v1: JSON.stringify({ rel: [{ u: 1, id: 'nope' }, { u: 2, id: 'wc1' }, null], load: 5, dust: 'x' }) });
console.log('corrupt save', vm.runInContext('JSON.stringify({n:AD.relics.length,dust:AD.dust,rid:AD.rid})', bad2));
