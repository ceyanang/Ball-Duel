// Adventure start: every ball gets all of its subpaths as chips, the choice sticks, and Lucky start is paid back (Playwright).
// SHOTS=<dir> writes screenshots. Expect "failures 0".
const { chromium } = require('playwright'), path = require('path');
const HTML = process.env.BD_HTML || path.join(__dirname, '..', 'index.html'), DIR = process.env.SHOTS;
let fails = 0; const ok = (n, c, x) => { if (!c) fails++; console.log((c ? 'ok   ' : 'FAIL ') + n + (x === undefined ? '' : ' ' + JSON.stringify(x))) };
(async () => {
  const b = await chromium.launch(), errs = [];
  for (const [n, w, h] of [['desk', 900, 1000], ['phone', 390, 844]]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage(); p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
    const shot = k => DIR ? p.screenshot({ path: `${DIR}/${n}_${k}.png` }) : 0, chips = () => p.locator('#advBody .sbp .chip');
    await p.addInitScript(() => { if (!localStorage.getItem('bd_adv_v1')) localStorage.setItem('bd_adv_v1', JSON.stringify({ coins: 100, inv: { luck: 2, head: 1 } })) });
    await p.goto('file://' + HTML); await p.waitForTimeout(300);
    ok(n + ' Lucky start paid back', await p.evaluate(() => AD.coins === 240 && AD.inv.luck === 0 && AD.inv.head === 1 && !SHOP.some(x => x.k === 'luck')));
    await p.evaluate(() => adSave()); await p.reload(); await p.waitForTimeout(300); ok(n + ' not paid twice', await p.evaluate(() => AD.coins === 240));
    await p.click('#advBtn');
    const bad = await p.evaluate(() => ADROSTER.filter(id => { adStartRun(id); const want = ADP.filter(x => x.b === id && x.r === 'e' && (x.core || id === 'wizard') && !['akuma', 'denjin'].includes(x.id)); return want.length < 4 || want.length !== document.querySelectorAll('#advBody .sbp .chip').length || want.some(x => !AD.perks.includes(x)) }));
    ok(n + ' every ball offers all its subpaths', !bad.length, bad);
    for (const id of ['sf', 'wizard']) { await p.evaluate(id => adStartRun(id), id); await p.waitForTimeout(400); await shot(id) }
    await p.click('#advBody .menu .mbtn'); ok(n + ' wizard starts with one spell', await p.evaluate(() => AD.p.spells.length === 1 && AD.phase === 'cards'));
    await p.evaluate(() => adStartRun('sword')); await p.waitForTimeout(400); await chips().filter({ hasText: 'Frozen Throne' }).click(); await shot('sword');
    ok(n + ' the chip shows its text', /Frozen Throne.*blade turns to ice/s.test(await p.textContent('#advBody .advbar:has(.sbp) .adrow')));
    await p.reload(); await p.waitForTimeout(300); await p.click('#advBtn'); await p.evaluate(() => adRunResume(JSON.parse(localStorage.getItem('bd_adv_run_v1')))); await p.waitForTimeout(400);
    ok(n + ' a reload comes back to the choice', await chips().count() === 5);
    await chips().filter({ hasText: 'Frozen Throne' }).click(); await p.click('#advBody .menu .mbtn');
    ok(n + ' the run has that subpath', await p.evaluate(() => AD.p.core === 'icy' && AD.p.taken.icy === 1 && !AD.first && AD.phase === 'cards'));
    await p.evaluate(() => adStartRun('sword')); ok(n + ' the next run has it lit', await p.textContent('#advBody .sbp .chip.on') === 'Frozen Throne');
    await p.close();
  }
  ok('no page errors', !errs.length, errs); console.log('failures ' + fails); await b.close();
})();
