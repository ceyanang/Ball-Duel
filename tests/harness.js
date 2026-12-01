// Headless Ball Duel: loads the game's own script into a node vm with a stubbed DOM and runs the real step() function.
// BD_HTML defaults to ../index.html so tests run from a fresh checkout.
const vm = require('vm'), fs = require('fs'), path = require('path');

const HTML = process.env.BD_HTML || path.join(__dirname, '..', 'index.html');
function extractScript() {
  const lines = fs.readFileSync(HTML, 'utf8').split('\n');
  const s = lines.findIndex(l => l.startsWith('<script>')), e = lines.findIndex((l, i) => i > s && l.startsWith('</script>'));
  return lines.slice(s + 1, e).join('\n');
}

function mkProxy(name, ov) {
  const f = function () {};
  return new Proxy(f, {
    get(t, k) {
      if (ov && k in ov) return ov[k];
      if (k === Symbol.toPrimitive) return () => 0;
      if (k === Symbol.iterator) return function* () {};
      if (k === 'then') return undefined;
      if (k === 'length') return 0;
      if (k === 'toString') return () => '';
      return mkProxy(name + '.' + String(k));
    },
    set() { return true },
    apply() { return mkProxy(name + '()') },
    construct() { return mkProxy(name + 'new') },
  });
}

function makeContext(seed, store) {
  const doc = {
    getElementById: id => mkProxy('el#' + id, { checked: id === 'sdOn', value: '' }),
    createElement: tag => mkProxy('el<' + tag + '>'), createTextNode: t => mkProxy('text'),
    querySelectorAll: () => [], querySelector: () => mkProxy('qs'),
    addEventListener() {}, body: mkProxy('body'), documentElement: mkProxy('html'),
  };
  const win = { devicePixelRatio: 1, addEventListener() {}, innerWidth: 400, innerHeight: 800 };
  const st = store || {};
  const sandbox = {
    document: doc, window: win, console, setTimeout, clearTimeout, setInterval, clearInterval,
    performance: { now: () => 0 }, requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    localStorage: { getItem: k => (k in st ? st[k] : null), setItem(k, v) { st[k] = String(v) }, removeItem(k) { delete st[k] } },
    Audio: function () { return mkProxy('Audio') }, AudioContext: function () { return mkProxy('AC') }, webkitAudioContext: function () { return mkProxy('AC') },
    navigator: { userAgent: 'node' }, matchMedia: () => ({ matches: false, addEventListener() {} }),
    fetch: () => Promise.reject(new Error('no net')), atob: s => Buffer.from(s, 'base64').toString('binary'),
    Image: function () { return mkProxy('Image') }, ResizeObserver: function () { return mkProxy('RO') },
    addEventListener() {}, removeEventListener() {},
  };
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);
  vm.runInContext(`(function(){let a=${seed}>>>0;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})()`, ctx);
  vm.runInContext(extractScript(), ctx, { filename: 'game.js' });
  vm.runInContext(`
function __fight(ai,bi){
  const A=ALL.find(r=>r.id===ai),B=ALL.find(r=>r.id===bi);
  sim=newSim(A,B);MUTE=true;
  const F=sim.F,o=F.map(()=>({dmg:0,heal:0,clash:0,ev:0,first:40,spd:0,sn:0,peak:0,q:3,buf:new Array(120).fill(0),bi:0,sum:0}));let n=0;
  while(!sim.over&&n++<120*150){
    const hp0=F.map(f=>Math.max(f.hp,0));
    step(H);
    const live=sim.t<=40;
    const lost=F.map((f,i)=>Math.max(0,hp0[i]-Math.max(f.hp,0)));
    F.forEach((f,i)=>{
      if(f.pc>0.215)o[i].clash++;
      if(!live)return;
      const d=Math.max(f.hp,0)-hp0[i],w=o[i];
      if(d<0)w.dmg-=d;else w.heal+=d;
      // this fighter's offense = hp the other ball lost this step; peak = most damage dealt inside any 1s window
      const dealt=lost[1-i];
      w.sum+=dealt-w.buf[w.bi];w.buf[w.bi]=dealt;w.bi=(w.bi+1)%120;if(w.sum>w.peak)w.peak=w.sum;
      if(dealt>0){if(w.q>=3)w.ev++;w.q=0;if(sim.t<w.first)w.first=sim.t}else w.q++;
      if(f.hp>0){w.spd+=Math.hypot(f.vx,f.vy);w.sn++}
    });
  }
  return{t:sim.t,win:sim.win?F.indexOf(sim.win):-1,o:o.map(w=>({dmg:w.dmg,heal:w.heal,clash:w.clash,peak:w.peak,ev:w.ev,first:w.first,spd:w.sn?w.spd/w.sn:0})),hp:F.map(f=>Math.max(0,f.hp))};
}
function __ids(){return R.map(r=>r.id)}
`, ctx);
  return ctx;
}

module.exports = { makeContext };

if (require.main === module && process.argv[2] === 'run') {
  // node harness.js run <shard> <nshards> <reps> <outfile>
  const shard = +process.argv[3], nsh = +process.argv[4], reps = +process.argv[5], out = process.argv[6];
  const ctx = makeContext(1000 + shard);
  const ids = vm.runInContext('__ids()', ctx);
  const pairs = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) pairs.push([ids[i], ids[j]]);
  fs.writeFileSync(out, '');
  let k = 0;
  for (const [a, b] of pairs) {
    if ((k++ % nsh) !== shard) continue;
    const rows = [];
    for (let r = 0; r < reps; r++) {
      const [x, y] = r % 2 ? [b, a] : [a, b]; // alternate which side each fighter starts on
      const f = JSON.parse(vm.runInContext(`JSON.stringify(__fight('${x}','${y}'))`, ctx));
      const [oa, ob] = r % 2 ? [f.o[1], f.o[0]] : [f.o[0], f.o[1]];
      const wa = f.win < 0 ? -1 : (r % 2 ? (f.win === 1 ? 0 : 1) : f.win); // 0 = a won, 1 = b won
      // peak/ev/first/spd are each fighter's own offense and movement; peak = most damage dealt in any 1s window
      rows.push([a, b, +f.t.toFixed(2), wa, +oa.dmg.toFixed(1), +oa.heal.toFixed(1), oa.clash, +ob.dmg.toFixed(1), +ob.heal.toFixed(1), ob.clash,
        +oa.peak.toFixed(1), oa.ev, +oa.first.toFixed(2), +oa.spd.toFixed(1), +ob.peak.toFixed(1), ob.ev, +ob.first.toFixed(2), +ob.spd.toFixed(1)]);
    }
    fs.appendFileSync(out, rows.map(r => JSON.stringify(r)).join('\n') + '\n');
  }
  console.log('shard', shard, 'done');
}

if (require.main === module && process.argv[2] === 'test') {
  const [, , cmd, a, b] = process.argv;
  if (cmd === 'test') {
    const ctx = makeContext(1);
    console.log('roster', vm.runInContext('__ids().length', ctx));
    const t0 = Date.now();
    const r = vm.runInContext(`JSON.stringify(__fight('${a}','${b}'))`, ctx);
    console.log(r, (Date.now() - t0) + 'ms');
  }
}
