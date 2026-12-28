// Click-through of Subpath Battle in a real browser (Playwright). SHOTS=<dir> writes screenshots. Expect "failures 0".
const { chromium } = require('playwright'), path = require('path');
const HTML = process.env.BD_HTML || path.join(__dirname, '..', 'index.html'), DIR = process.env.SHOTS;
let fails = 0; const ok = (n, c, x) => { if (!c) fails++; console.log((c ? 'ok   ' : 'FAIL ') + n + (x === undefined ? '' : ' ' + JSON.stringify(x))) };
(async () => {
  const b = await chromium.launch(), errs = [];
  for (const [n, w, h] of [['desk', 1100, 900], ['phone', 390, 844]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    const shot = k => DIR ? p.screenshot({ path: `${DIR}/${n}_${k}.png` }) : 0, card = t => p.click(`#roster .card:has(.nmz:text-is("${t}"))`), chip = t => p.click(`.sbp .chip:text-is("${t}")`);
    await p.goto('file://' + HTML); await p.waitForTimeout(300); await shot('menu');
    await p.click('#subBtn'); await card('Samurai'); await chip('Commander Samurai'); await p.click('#slots .slot >> nth=1'); await card('Street Fighter'); await chip('Akuma'); await p.waitForTimeout(500); await shot('pick');
    ok(n + ' slots show the subpaths', await p.evaluate(() => [...document.querySelectorAll('#slots .sbn')].map(e => e.textContent).join() === 'Commander Samurai,Akuma'));
    await p.click('#go'); await p.waitForTimeout(1500); await shot('fight');
    ok(n + ' fight uses them', await p.evaluate(() => sim.sb === 1 && sim.ALL.length === 4 && sim.F.some(f => f.akm)));
    await p.click('#skip'); await p.waitForSelector('#wcard', { state: 'visible', timeout: 30000 }); await p.waitForTimeout(400); await shot('result');
    ok(n + ' result names the subpath', /\((Commander Samurai|Akuma)\)/.test(await p.textContent('#res')) || /Draw/.test(await p.textContent('#res')), await p.textContent('#res'));
    ok(n + ' grudge ledger untouched', await p.evaluate(() => !localStorage.getItem('bd_ledger')));
    await p.click('#wgo'); ok(n + ' rematch keeps subpaths', await p.evaluate(() => SB.p.map(x => x.id).join() === 'cmd,akuma'));
    await p.click('#anoth'); ok(n + ' another one', await p.evaluate(() => sim.sb === 1 && SB.p.every((x, i) => x.b === pick[i].id)));
    await p.click('#back'); for (let i = 0; i < 4; i++) await p.click('#addF'); await p.click('#slots .slot .x >> nth=0');
    await p.evaluate(() => { SB.p[2] = null; pick[2] = ALL.find(r => r.id === 'paladin'); SB.p[2] = sbPaths('paladin').find(x => x.id === 'pcrn'); renderPick() });
    const wz = () => p.evaluate(() => [...document.querySelectorAll('.sbp .chip.on')].map(e => e.textContent).join());
    await p.click('#slots .slot >> nth=0'); await card('Wizard'); ok(n + ' wizard starts with 2 spells', (await wz()).split(',').length === 2);
    await chip('Magic Missile'); await chip('Teleport'); ok(n + ' wizard picks 2 spells', await wz() === 'Magic Missile,Teleport');
    await chip('Fireball'); ok(n + ' a third spell replaces the older one', await wz() === 'Fireball,Teleport'); await chip('Fireball'); ok(n + ' tapping a known spell keeps both', await wz() === 'Fireball,Teleport'); await p.waitForTimeout(500); await shot('wizard');
    await p.click('#go'); await p.waitForTimeout(700); ok(n + ' wizard fights with both', await p.evaluate(() => sim.F[0].sbp === 'Fireball + Teleport')); await shot('brawl'); ok(n + ' five fighters plus partners', await p.evaluate(() => sim.ALL.length >= 6));
    await p.click('#back'); await p.click('#pickBack'); await p.click('#fightBtn'); ok(n + ' plain Fight is back to normal', await p.evaluate(() => !SB.on && !document.querySelector('.sbp,.sbn') && $('pickH').textContent === 'Fight'));
    await p.click('#go'); ok(n + ' plain fight has no subpaths', await p.evaluate(() => !sim.sb && sim.F.every(f => !f.adx)));
    await p.close();
  }
  console.log('errs', errs.join(' | ') || 'none'); console.log('failures', fails + errs.length); await b.close(); process.exit(fails + errs.length ? 1 : 0);
})().catch(e => { console.log('CRASH', String(e).slice(0, 600)); process.exit(1) });
