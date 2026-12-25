// Lag guard for golden Jester forms and photo prints (Playwright + Chromium): tinted colors must match what ctx.filter gives,
// and draw() must never leave a live ctx.filter on the game canvas (it costs hundreds of ms a frame). Expect "tint ok".
const assert=require('assert'),path=require('path'),{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+(process.env.BD_HTML||path.join(__dirname,'..','index.html')));
const r=await p.evaluate(()=>{MUTE=true;$('fight').hidden=false;
  const c=document.createElement('canvas').getContext('2d'),off=[];
  const px=()=>[...c.getImageData(0,0,1,1).data].join();
  for(const F of[GOLDF,'grayscale(1)','grayscale(1) brightness(1.60) contrast(0.75)'])for(const v of['#ff3b3b','#fff','rgb(20,120,200)','rgba(255,90,20,1)','hsl(200,50%,50%)']){
    c.clearRect(0,0,1,1);c.filter=F;c.fillStyle=v;c.fillRect(0,0,1,1);const want=px();
    tint(F);const t=tintCol(v);tint('none');c.clearRect(0,0,1,1);c.filter='none';c.fillStyle=t;c.fillRect(0,0,1,1);if(px()!==want)off.push(F+' '+v+': '+px()+' vs '+want)}
  let live=0;const P=CanvasRenderingContext2D.prototype;
  for(const k of['fill','stroke','fillRect','fillText','drawImage']){const o=P[k];P[k]=function(...a){if(this===ctx&&this.filter!=='none')live++;return o.apply(this,a)}}
  for(const d of ALL)for(const flag of['jgldT','pgPrint']){pick=[d,ALL.find(x=>x.id==='sword')];start();cancelAnimationFrame(raf);
    for(let i=0;i<60;i++){step(H);step(H);sim.F[0][flag]=1;draw()}}
  return{off,live,left:tintF}});
await b.close();assert.deepStrictEqual(r,{off:[],live:0,left:'none'});assert.deepStrictEqual(errs,[]);console.log('tint ok')})().catch(e=>{console.error(e);process.exit(1)});
