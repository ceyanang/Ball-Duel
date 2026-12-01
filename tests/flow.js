// Click-through of the relic flow in a real browser: select a ball, relic screen appears, equip, start run.
// Needs Playwright. node flow.js   (BD_HTML overrides the game file)
const { chromium } = require('playwright');
const path = require('path');
const HTML = process.env.BD_HTML || path.join(__dirname, '..', 'index.html');
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const vp of [{ width: 900, height: 1100, n: 'desk' }, { width: 390, height: 844, n: 'phone' }]) {
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(vp.n + ' ' + String(e).slice(0, 240)));
    const seed = { best: 7, bestScore: 300, coins: 700, dia: 5, rr: 1, err: 0, unl: [], inv: { rev: 0, head: 0, luck: 0, charm: 0 },
      rel: [{ u: 1, id: 'wr1', age: 1, rf: 0, bk: 0 }, { u: 2, id: 'sic_a', age: 0, rf: 0, bk: 0 }, { u: 3, id: 'sic_h', age: 0, rf: 1, bk: 0 }, { u: 4, id: 'ae1', age: 2, rf: 0, bk: 1 }, { u: 5, id: 'tc1', age: 2, rf: 0, bk: 0 }, { u: 6, id: 'hl1', age: 0, rf: 0, bk: 0 }, { u: 7, id: 'sic_w', age: 0, rf: 0, bk: 0 }, { u: 8, id: 'tl1', age: 0, rf: 0, bk: 0 }, { u: 9, id: 'sic_t', age: 3, rf: 0, bk: 0 }, { u: 10, id: 'wc1', age: 0, rf: 0, bk: 0 }],
      load: { sword: { w: 7 } }, dust: 9, rid: 11 };
    await p.addInitScript(s => { try { localStorage.setItem('bd_adv_v1', JSON.stringify(s)) } catch (e) {} }, seed);
    await p.goto('file://' + HTML); await p.waitForTimeout(400);
    await p.click('#advBtn'); await p.waitForTimeout(200);
    await p.click('text=Choose relics and start as Sword'); await p.waitForTimeout(200);
    const phase1 = await p.evaluate(() => AD.phase);
    await p.screenshot({ path: `/tmp/flow_${vp.n}_1.png`, fullPage: true });
    // tap the Duelist Blade tile (title attribute), then equip it
    await p.click('button.rlt[title="Duelist Blade"]'); await p.waitForTimeout(100);
    await p.click('.rldet button:text-is("Equip")'); await p.waitForTimeout(100);
    // tap an armor tile and equip, tap a locked relic to see the not found text
    await p.click('button.rlt[title="Ironclad Plate"]'); await p.click('.rldet button:text-is("Equip")'); await p.waitForTimeout(100);
    await p.click('button.rlt.lock'); await p.waitForTimeout(100);
    const lockText = await p.evaluate(() => document.querySelector('.rldet').textContent);
    await p.screenshot({ path: `/tmp/flow_${vp.n}_2.png`, fullPage: true });
    const eq = await p.evaluate(() => JSON.stringify(AD.load.sword));
    await p.click('text=Start run as Sword'); await p.waitForTimeout(300);
    const after = await p.evaluate(() => JSON.stringify({ phase: AD.phase, relics: AD.run.relics, rp: AD.p.rp, dmg: +AD.p.dmg.toFixed(3) }));
    await p.screenshot({ path: `/tmp/flow_${vp.n}_3.png`, fullPage: true });
    console.log(vp.n, 'phase after pick:', phase1, '| loadout:', eq, '| locked tile text:', lockText.slice(0, 90), '| after start:', after);
    await ctx.close();
  }
  console.log('errs', errs.length ? errs.join(' | ') : 'none');
  await b.close();
})();
