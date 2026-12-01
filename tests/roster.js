// Prints balls that are NOT in ADROSTER (not playable in Adventure yet), and how many are in.
const vm=require('vm');const h=require('./harness.js');const ctx=h.makeContext(1);
console.log(vm.runInContext(`ALL.filter(r=>!ADROSTER.includes(r.id)).map(r=>r.id+'='+r.n+(r.sp?'(sp)':'')).join(', ')+' || IN: '+ADROSTER.length`,ctx))
