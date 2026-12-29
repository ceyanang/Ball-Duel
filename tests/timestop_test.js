// Time stops never freeze the game: Adventure fights with every time stop perk, both sides, on a REAL browser canvas (Playwright). The Node tests use a fake canvas that accepts a circle with a negative
// size, a real one throws and that kills the game loop for good. Also checks that no stop outlasts its clock. Expect "failures 0". N=<fights per build> (default 4).
const {chromium}=require('playwright'),path=require('path');const N=+process.env.N||4,HTML=process.env.BD_HTML||path.join(__dirname,'..','index.html');
const B=[['vampire','world'],['vampire','world+zawa'],['vampire','world+zawa+zawa+zawa+zawa'],['vampire','world+zawa+vrush+vskip+muda+vstake'],['delinquent','none'],
  ...['dlor','dljg','dlsf','dlsp'].flatMap(c=>[['delinquent',c],['delinquent',c+'+ALL']]),['sorcerer','sclk'],['sorcerer','sclk+ALL'],['jester','none']];
(async()=>{const b=await chromium.launch();let fails=0;
await Promise.all([0,1,2,3].map(async w=>{const p=await b.newPage();const pe=[];p.on('pageerror',e=>pe.push(String(e).slice(0,200)));await p.goto('file://'+path.resolve(HTML));await p.waitForTimeout(300);
  for(let i=w;i<B.length;i+=4){const r=await p.evaluate(async([id,ps,N,seed])=>{
    MUTE=true;let a=seed;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
    const L=ps.split('+').filter(x=>x!=='none'),out={stops:0,errs:0,stuck:0,first:''},R=ADROSTER;
    for(let m=0;m<N;m++){let k=0;try{AD.ball=id;AD.wins=3;AD.relics=[];AD.p=adFresh();for(const q of L)if(q!=='ALL')adPick(ADP.find(x=>x.id===q));
      if(L.includes('ALL'))for(let g=0;g<3;g++)for(const x of ADP)if(x.b===id&&!x.core&&(!x.ok||x.ok(AD.p)))adPick(x);
      const fo=m%2?adOppPerks(6,true,null,m%4===1?'delinquent':'vampire'):null;AD.card=adCards()[m%3];if(fo){AD.card.d=ALL.find(q=>q.id===(m%4===1?'delinquent':'vampire'));AD.card.m=fo}
      sim=adSim();cancelAnimationFrame(raf);buildHud();for(const f of sim.F)f.hp=f.max=Math.max(f.max,250);let was=0,run=0,n=0;
      while(!sim.over&&n++<120*45){step(H);const on=sim.ts>0||!!sim.cs;if(on&&!was)out.stops++;run=on?run+H:0;if(run>12){out.stuck++;break}if(on?k++%6===0||!was:n%40===0)draw();was=on}
    }catch(e){out.errs++;out.first=out.first||String(e.stack).slice(0,260)}}
    sim=null;return out},[B[i][0],B[i][1],N,i*97+5]);
    const bad=r.errs||r.stuck;if(bad)fails++;console.log((bad?'FAIL ':'ok   ')+B[i].join(' '),JSON.stringify(r))}
  if(pe.length){fails++;console.log('FAIL page errors',pe.slice(0,3))}}));
console.log('failures '+fails);await b.close()})();
