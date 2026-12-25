// Grudge ledger: the head to head record on the winner card and the select screen. Needs Playwright. Expect "failures 0" and "errs none".
// node ledger_test.js   (BD_HTML overrides the game file, SHOTS=<dir> also writes screenshots)
const { chromium } = require('playwright');
const path = require('path');
const HTML = process.env.BD_HTML || path.join(__dirname, '..', 'index.html'), DIR = process.env.SHOTS;
let fails = 0;
const ok = (n, c, x) => { if (!c) fails++; console.log((c ? 'ok   ' : 'FAIL ') + n + (x === undefined ? '' : ' ' + JSON.stringify(x))) };
(async () => {
  const b = await chromium.launch(), errs = [];
  const open = async (vp, init) => {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(String(e).slice(0, 240)));
    if (init) await p.addInitScript(init);
    await p.goto('file://' + HTML); await p.waitForTimeout(200);
    p.shot = n => DIR ? p.screenshot({ path: DIR + '/' + n + '.png' }) : 0;
    p.raw = () => p.evaluate(() => { try { return localStorage.getItem('bd_ledger') } catch (e) { return 'blocked' } });
    p.rec = () => p.evaluate(() => { const v = document.querySelector('#slots .vs'); return v && v.dataset.r || '' });
    // pick a pair on the select screen, start with the Fight button
    p.duel = async (x, y) => { await p.evaluate(([x, y]) => { $('fight').hidden = true; $('menu').hidden = true; $('pick').hidden = false; pick = [x, y].map(i => ALL.find(r => r.id === i)); renderPick() }, [x, y]); await p.click('#go') };
    // decide the running fight for side w (0, 1, or 2 for a draw) and wait for the card
    p.end = async w => { await p.evaluate(w => { sim.hs = 0; sim.F.forEach((f, i) => { f.hp = i === w ? 50 : 0 }) }, w); return p.card() };
    // (every fight but the first cuts the K.O. show short, to keep the test quick)
    p.card = async () => { if (p.cut) { await p.waitForFunction(() => sim && sim.over, null, { timeout: 25000 }); await p.evaluate(() => { sim.ko = 99 }) } p.cut = 1; await p.waitForSelector('#wcard', { state: 'visible', timeout: 25000 }); return (await p.textContent('#wnote')) || '' };
    return p;
  };
  const desk = { width: 1280, height: 800 }, phone = { width: 390, height: 844 };
  const is = (n, got, want) => ok(n, got === want, got);

  let p = await open(desk);
  await p.click('#fightBtn'); is('no record before the first meeting', await p.rec(), '');
  await p.duel('sword', 'axe'); is('first meeting', await p.end(0), 'First blood: Sword 1, Axe 0'); await p.waitForTimeout(400); await p.shot('desk_first');
  await p.click('#wgo'); is('tie after a rematch', await p.end(1), 'Sword and Axe are tied 1 to 1');
  await p.click('#again'); is('lead', await p.end(1), 'Axe leads Sword 2 to 1');
  await p.click('#again'); is('streak of three', await p.end(1), '3 in a row for Axe');
  await p.click('#again'); is('streak goes on', await p.end(1), '4 in a row for Axe'); await p.waitForTimeout(400); await p.shot('desk_streak');
  await p.click('#again'); is('streak ends', await p.end(0), 'Sword stops Axe at 4 in a row');
  await p.click('#again'); is('loser leads the record', await p.end(0), 'Axe leads Sword 4 to 3');
  is('stored once per fight', await p.raw(), '{"axe|sword":[4,3,-2]}');
  await p.click('#back'); is('select screen shows it without a redraw', await p.rec(), '3–4'); await p.waitForTimeout(200); await p.shot('desk_pick');
  await p.duel('axe', 'sword'); await p.click('#back'); is('swapped sides, abandoned fight not counted', await p.rec() + await p.raw(), '4–3{"axe|sword":[4,3,-2]}');
  await p.duel('axe', 'sword'); is('draw not counted', await p.end(2) + await p.raw(), '{"axe|sword":[4,3,-2]}');
  await p.duel('sword', 'sword'); is('mirror match not counted', await p.end(0) + await p.raw(), '{"axe|sword":[4,3,-2]}');
  await p.click('#back'); is('mirror match has no record', await p.rec(), '');
  // leaving during the K.O. text: the fight was decided, so it counts, once
  await p.duel('sword', 'axe'); await p.evaluate(() => { sim.F[1].hp = 0 }); await p.waitForFunction(() => sim.over && sim.ldg !== undefined); await p.click('#again');
  is('rematch during the K.O. still counts once', await p.raw(), '{"axe|sword":[4,4,-3]}');
  // Skip to K.O. and Another one, with a real fight
  await p.click('#skip'); const l = await p.card(), sum = await p.evaluate(() => { const e = JSON.parse(localStorage.getItem('bd_ledger'))['axe|sword']; return e[0] + e[1] });
  is('skip counts once', sum, await p.evaluate(() => sim.win ? 9 : 8)); ok('skip shows a line', !!l, l);
  await p.evaluate(() => localStorage.clear()); await p.click('#anoth'); const n1 = await p.end(0);
  ok('another one counts', /^First blood: /.test(n1) && Object.keys(JSON.parse(await p.raw())).length === 1, n1);
  // Jester finishing in another shape still books Jester
  await p.duel('jester', 'bow'); await p.evaluate(() => morph(sim.F[0], ALL.find(r => r.id === 'hammer'), 1)); is('Jester keeps his own name', await p.end(0), 'First blood: Jester 1, Bow 0');
  // three fighters, team fights, tournament, Adventure: nothing is booked
  await p.evaluate(() => localStorage.clear());
  await p.evaluate(() => { $('fight').hidden = true; $('pick').hidden = false; pick = ['sword', 'axe', 'bow'].map(i => ALL.find(r => r.id === i)); pteam = [0, 1, 2]; renderPick() }); await p.click('#go');
  is('brawl not counted', await p.end(0) + await p.raw() + await p.rec(), 'null'); await p.click('#back');
  await p.evaluate(() => { $('teamOn').checked = true; pick.push(ALL.find(r => r.id === 'spear')); pteam = [0, 1, 0, 1]; renderPick() }); await p.click('#go');
  is('2v2 not counted', await p.end(0) + await p.raw(), 'null'); await p.click('#back'); await p.evaluate(() => { $('teamOn').checked = false; pick.length = 2; renderPick() });
  await p.click('#pickBack'); await p.click('#tourBtn'); await p.click('#tSizes button >> nth=0'); await p.click('#tRand'); await p.click('#tStart'); await p.click('#tWatch');
  const tn = await p.end(0); ok('tournament card keeps its own note', /^Next: /.test(tn), tn); await p.click('#back'); await p.click('#tSim1'); await p.waitForTimeout(1500);
  is('tournament not counted', '' + await p.raw(), 'null');
  await p.reload(); await p.click('#advBtn'); await p.evaluate(() => { AD.sel = 'sword'; adStartRun('sword') }); await p.waitForTimeout(400); await p.click('#advBody .menu .mbtn >> nth=0'); await p.waitForTimeout(400);
  await p.click('#advBody .menu .mbtn >> nth=0', { position: { x: 12, y: 12 } }); await p.waitForFunction(() => AD.live && sim); await p.evaluate(() => { for (const f of sim.F) f.hp = f.team ? 0 : 50 });
  is('Adventure not counted', await p.card() + await p.raw(), 'null');

  // broken data: junk text, junk entries, wrong types
  for (const [n, v, want] of [['not JSON', '{oops', 'First blood: Sword 1, Axe 0'], ['null', 'null', 'First blood: Sword 1, Axe 0'], ['a list', '[1,2]', 'First blood: Sword 1, Axe 0'],
    ['bad entries', '{"axe|sword":"x","a|b":[1],"c|d":[-1,2,0],"e|f":[null,1,0],"bow|sword":[1,2,99]}', 'First blood: Sword 1, Axe 0'], ['bad streak', '{"axe|sword":[1,2,"x"]}', 'Sword leads Axe 3 to 1']]) {
    await p.evaluate(v => localStorage.setItem('bd_ledger', v), v); await p.reload(); await p.duel('sword', 'axe'); is('broken storage, ' + n, await p.end(0), want);
    if (n === 'bad entries') is('junk dropped, good pair kept', await p.raw(), '{"bow|sword":[1,2,0],"axe|sword":[0,1,-1]}');
  }
  await p.evaluate(() => { const o = {}; for (let i = 0; i < 1500; i++) o['a' + i + '|b'] = [1, 0, 1]; localStorage.setItem('bd_ledger', JSON.stringify(o)) }); await p.reload(); await p.duel('sword', 'axe'); await p.end(0);
  ok('size is capped, newest kept', await p.evaluate(() => { const K = Object.keys(JSON.parse(localStorage.getItem('bd_ledger'))); return K.length === 1000 && K[999] === 'axe|sword' }), (await p.raw()).length + ' characters');
  await p.context().close();

  // storage blocked, and storage that reads but does not save: same game, the ledger lives until the page closes
  for (const [n, init] of [['blocked', () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked') } })], ['full', () => { Storage.prototype.setItem = () => { throw new Error('full') } }]]) {
    p = await open(phone, init); await p.duel('sword', 'axe'); is('storage ' + n + ': first', await p.end(0), 'First blood: Sword 1, Axe 0');
    await p.click('#wgo'); await p.end(0); await p.click('#wgo'); is('storage ' + n + ': streak', await p.end(0), '3 in a row for Sword');
    await p.click('#back'); is('storage ' + n + ': select screen', await p.rec(), '3–0'); await p.context().close();
  }

  // phone: longest names stay on screen, and the record under the VS does not move anything
  p = await open(phone); await p.click('#fightBtn');
  const box = () => p.evaluate(() => ['slots', 'addF', 'detail', 'roster'].map(i => { const r = $(i).getBoundingClientRect(); return [r.left, r.top, r.width].map(Math.round).join() }).join(' '));
  const sf = async () => { await p.evaluate(() => { $('fight').hidden = true; $('pick').hidden = false; pick = ['sf', 'sixpaths'].map(i => ALL.find(r => r.id === i)); insp = pick[0]; renderPick() }); return box() };
  const before = await sf(); await p.evaluate(() => localStorage.setItem('bd_ledger', '{"sf|sixpaths":[12,14,-5]}')); is('phone: no layout shift', await sf(), before); is('phone: record', await p.rec(), '12–14'); await p.shot('phone_pick'); await p.evaluate(() => { localStorage.setItem('bd_ledger', '{"axe|sword":[104,117,2]}'); pick = ['sword', 'axe'].map(i => ALL.find(r => r.id === i)); renderPick() }); is('phone: three digit record', await p.rec(), '117–104'); await p.shot('phone_pick2'); await p.evaluate(() => localStorage.setItem('bd_ledger', '{"sf|sixpaths":[12,14,-5]}')); await sf();
  await p.click('#go'); is('phone: long line', await p.end(0), 'Street Fighter stops Six Paths Shinobi at 5 in a row');
  ok('phone: card on screen', await p.evaluate(() => { const r = $('wcard').getBoundingClientRect(), n = $('wnote'); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && n.scrollWidth <= n.clientWidth + 1 })); await p.waitForTimeout(400); await p.shot('phone_card');
  await p.duel('sword', 'axe'); await p.end(0); await p.waitForTimeout(400); await p.shot('phone_first');
  await p.context().close();
  console.log('errs', errs.length ? errs.join(' | ') : 'none'); console.log('failures', fails);
  await b.close(); process.exit(fails || errs.length ? 1 : 0);
})().catch(e => { console.log('CRASH', String(e).slice(0, 600)); process.exit(1) });
