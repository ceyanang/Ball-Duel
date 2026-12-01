// Design check: lists build-defining epics that have fewer than 2 supporting rares. Empty output is fine
// (Akuma, World Warrior and wizard spells are exempt).
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(1);
const res=vm.runInContext(`(function(){
const out=[];
for(const e of ADP.filter(x=>x.r==='e')){
  const keys=new Set([e.id]);
  const src=e.a.toString();for(const m of src.matchAll(/p\\.(\\w+)\\s*=/g))keys.add(m[1]);
  const blues=ADP.filter(x=>x.r==='r'&&x.ok&&(()=>{const s=x.ok.toString();return [...keys].some(k=>s.includes("core==='"+k+"'")||s.includes('p.'+k))})()).map(x=>x.id);
  out.push([e.id,e.n,e.b||'any',blues.length,blues.join(',')]);
}
return JSON.stringify(out)})()`,ctx);
for(const [id,n,b,c,l] of JSON.parse(res)){if(b==='any')continue;if(c<2)console.log(`${c} ${b} ${id} (${n}): ${l}`)}
