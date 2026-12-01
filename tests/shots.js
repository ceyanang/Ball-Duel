// Screenshot + page-error check of the relic screens. Needs Playwright. node shots.js   (BD_HTML overrides the game file)
const { chromium } = require('playwright');
const path = require('path');
const HTML = process.env.BD_HTML || path.join(__dirname, '..', 'index.html');
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 900, height: 1100 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 240)));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)) });
  const seed = {
    best: 7, bestScore: 300, coins: 700, dia: 5, rr: 1, err: 0, unl: [], inv: { rev: 0, head: 0, luck: 0, charm: 0 },
    rel: [
      { u: 1, id: 'wr1', age: 1, rf: 0, bk: 0 }, { u: 2, id: 'sic_a', age: 0, rf: 0, bk: 0 }, { u: 3, id: 'sic_h', age: 0, rf: 1, bk: 0 },
      { u: 4, id: 'ae1', age: 2, rf: 0, bk: 1 }, { u: 5, id: 'tc1', age: 2, rf: 0, bk: 0 }, { u: 6, id: 'hl1', age: 0, rf: 0, bk: 0 },
      { u: 7, id: 'sic_w', age: 0, rf: 0, bk: 0 }, { u: 8, id: 'tl1', age: 0, rf: 0, bk: 0 }, { u: 9, id: 'sic_t', age: 3, rf: 0, bk: 0 }, { u: 10, id: 'wc1', age: 0, rf: 0, bk: 0 }
    ],
    load: { sword: { w: 7, a: 2, h: 3, t: 9 } }, dust: 9, rid: 11
  };
  await p.addInitScript(s => { try { localStorage.setItem('bd_adv_v1', JSON.stringify(s)) } catch (e) {} }, seed);
  await p.goto('file://' + HTML);
  await p.waitForTimeout(500);
  const shot = async (name) => { await p.waitForTimeout(150); await p.screenshot({ path: '/tmp/shot_' + name + '.png', fullPage: true }) };
  await p.evaluate(() => { $('menu').hidden = true; $('adv').hidden = false; AD.phase = 'select'; AD.sel = 'sword'; renderAdv() });
  await shot('1_select');
  await p.evaluate(() => { AD.phase = 'relics'; AD.rslot = 'w'; renderAdv() });
  await shot('2_relics_weapon');
  await p.evaluate(() => { AD.rslot = 't'; renderAdv() });
  await shot('3_relics_trinket');
  await p.evaluate(() => { AD.phase = 'shop'; AD.from = 'select'; AD.shopMsg = 'You got: ⚔️ Duelist Blade (Rare)'; renderAdv() });
  await shot('4_shop');
  // a real run: start, take the first epic, then fake a boss win to see the drop banner
  await p.evaluate(() => { AD.phase = 'select'; AD.sel = 'sword'; adStartRun('sword'); });
  await shot('5_first_pick');
  await p.evaluate(() => { adPick(AD.perks[0]); AD.first = false; AD.phase = 'cards'; AD.cards = adCards(); renderAdv() });
  await shot('6_cards');
  await p.evaluate(() => { AD.wins = 4; AD.card = adCards()[0]; AD.card.boss = true; sim = null; AD.done = false; adResolve({ team: 0 }); AD.phase = 'perk'; AD.perks = adOffer(); adRunSave(); renderAdv() });
  await shot('7_boss_drop');
  await p.evaluate(() => { AD.dust = 12; renderAdv() });
  await p.click('text=Reroll relic').catch(() => {});
  await shot('8_after_reroll');
  await p.evaluate(() => { AD.card = { boss: true, d: ALL[0], tier: 'r', mult: 3, m: {} }; sim = { over: true, win: { team: 1 } }; AD.done = false; adResolve({ team: 1 }); sim = null; AD.phase = 'over'; renderAdv() });
  await shot('9_over');
  console.log('errs', errs.length ? errs.join(' | ') : 'none');
  await b.close();
})();
