// Lag guard for the ball pickers (Playwright + Chromium): tapping a card must not redraw the other cards' pictures,
// and no card may lose its picture when switching between Fight and Adventure. Expect "picker ok".
const assert=require('assert'),path=require('path'),{chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:400,height:850}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+(process.env.BD_HTML||path.join(__dirname,'..','index.html')));
const r=await p.evaluate(()=>{MUTE=true;const out=[];
  const bare=sel=>[...document.querySelectorAll(sel+' .card')].filter(c=>!c.querySelector('canvas')).length;
  const run=(name,sel)=>{const n=document.querySelectorAll(sel+' .card').length;let drawn=0;const o=icon;icon=(...a)=>{drawn++;return o(...a)};
    for(let i=0;i<n;i++)document.querySelectorAll(sel+' .card')[i].click();icon=o;out.push([name,n>20,drawn/n<8,bare(sel)])};
  $('fightBtn').onclick();run('fight','#roster');
  AD.phase='select';renderAdv();run('adventure','.advroster');
  $('fightBtn').onclick();run('fight again','#roster');
  return out});
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
await b.close();assert.deepStrictEqual(r,['fight','adventure','fight again'].map(n=>[n,true,true,0]));assert.deepStrictEqual(errs,[]);console.log('picker ok')})().catch(e=>{console.error(e);process.exit(1)});
