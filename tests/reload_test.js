// No take-backs: reloading the page during an Adventure fight. The first time brings back the same opponent, the second time
// in the same fight is a loss. Needs Playwright. node reload_test.js   (BD_HTML overrides the game file, SHOTS=<dir> writes screenshots)
const { chromium } = require('playwright');
const path = require('path');
const HTML = process.env.BD_HTML || path.join(__dirname, '..', 'index.html'), DIR = process.env.SHOTS;
let fails = 0;
const ok = (n, c, x) => { if (!c) fails++; console.log((c ? 'ok   ' : 'FAIL ') + n + (x === undefined ? '' : ' ' + JSON.stringify(x))) };
(async () => {
  const b = await chromium.launch(), errs = [];
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 }), p = await ctx.newPage();
  p.on('pageerror', e => errs.push(String(e).slice(0, 240)));
  const ev = (f, a) => p.evaluate(f, a), saved = () => ev(() => JSON.parse(localStorage.getItem('bd_adv_run_v1') || 'null')), shot = n => DIR ? p.screenshot({ path: DIR + '/' + n + '.png' }) : 0;
  const reload = async () => { await p.reload(); await p.click('#advBtn') }, cont = async () => { await p.click('text=Continue run'); await p.waitForTimeout(400) };
  const cards = () => ev(() => AD.cards.map(c => JSON.stringify(adCardOut(c)))), body = () => p.textContent('#advBody');
  // open a run on the opponent cards after w wins, and tap card i
  const run = async w => { await ev(w => { localStorage.removeItem('bd_adv_run_v1'); $('menu').hidden = true; $('adv').hidden = false; adStartRun('sword'); adPick(AD.perks[0]); AD.first = false; AD.wins = w; AD.score = 100; AD.phase = 'cards'; AD.cards = adCards(); adRunSave(); renderAdv() }, w || 0); await p.waitForTimeout(400) };
  const tap = async i => { await p.click('#advBody .menu .mbtn >> nth=' + (i || 0), { position: { x: 12, y: 12 } }); await p.waitForTimeout(100) };
  // end the fight: 1 win, 0 loss, -1 draw
  const end = async r => { await ev(r => { for (const f of sim.F) f.hp = r < 0 || (f.team === 0) !== !!r ? 0 : 900 }, r); await p.waitForSelector('#wcard', { state: 'visible', timeout: 20000 }) };
  await p.goto('file://' + HTML);

  // every kind of card survives the save, perks and mutations included
  const rt = await ev(() => {
    const same = (a, b) => a === b || a && b && typeof a === 'object' && typeof b === 'object' && !a.a && !a.tick && !a.init && Object.keys(a).filter(k => a[k] !== undefined).length === Object.keys(b).length && Object.keys(a).every(k => a[k] === undefined || k === 'd' ? a[k] === b[k] : same(a[k], b[k]));
    let n = 0; const bad = [], seen = {};
    const go = c => { n++; seen[c.team || (c.rival ? 'rival' : c.fate ? 'fate' : c.boss ? 'boss' : 'solo')] = 1; try { if (!same(c, adCardIn(JSON.parse(JSON.stringify(adCardOut(c)))))) bad.push(c.d.id) } catch (e) { bad.push(c.d.id + ' ' + e) } };
    for (const id of ADROSTER) for (const w of [0, 3, 4, 7, 14, 30, 60]) for (let i = 0; i < 4; i++) { AD.ball = id; AD.wins = w; AD.p = adFresh(); adCards().forEach(go) }
    AD.nem = { id: 'bow', w: 2 }; AD.ball = 'sword'; AD.wins = 4; adCards().forEach(go); AD.nem = null;
    for (const k of ['akuma', 'ww']) { AD.ball = 'sf'; AD.p = adFresh(); AD.p.fate = { k, pts: 20 }; adCards().forEach(go) }
    return { n, bad: bad.slice(0, 5), seen: Object.keys(seen).sort().join() } });
  ok('cards round trip', !rt.bad.length && rt.seen === 'boss,duo,fate,pair,rival,solo', rt);
  await p.reload();

  // the first reload keeps the opponent, and only a real leave counts
  await run(); await tap(2); let s = await saved(); const c0 = JSON.stringify(s.live.c);
  ok('a started fight is saved', s.live.n === 0 && s.live.on === 1, s.live.c.d);
  await reload(); await shot('select'); await cont(); let c = await cards();
  ok('first reload: same opponent, perks and mutations', c.length === 1 && c[0] === c0);
  ok('it says so, no opponent reroll', (await body()).includes('Same opponent, one more chance') && !(await body()).includes('Reroll opponents')); await shot('locked');
  for (let i = 0; i < 3; i++) await reload(); await cont(); c = await cards();
  ok('reloading outside the fight costs nothing', c.length === 1 && c[0] === c0);
  await tap(); await end(1); s = await saved();
  ok('a win clears it at the KO', s.live === null && s.phase === 'perk' && s.wins === 1);
  await reload(); await cont(); ok('reload after the win lands on the reward', await ev(() => AD.phase === 'perk' && AD.wins === 1 && AD.lv === null));

  // the second reload in the same fight is a loss: score, relic wear, no Nemesis (same as a forfeit)
  await ev(() => { AD.inv.rev = 1; AD.coins = 50; AD.nem = null; AD.relics = [{ u: 1, id: RLC[0].id, age: 0, rf: 5, bk: 0 }]; AD.rid = 2; AD.load = { all: { [RLC[0].s]: 1 } }; adSave() });
  await run(6); await ev(() => { AD.run.bossN = 1; adRunSave() }); await tap(1); await reload(); await cont(); await tap();
  ok('second try is live', await ev(() => AD.lv.n === 1 && AD.lv.on === 1)); await reload();
  const L = () => ev(() => ({ ph: AD.phase, coins: AD.coins, age: AD.relics[0].age, nem: AD.nem, run: localStorage.getItem('bd_adv_run_v1'), best: AD.best }));
  let l = await L(); ok('second reload is a loss', l.ph === 'over' && l.coins === 150 && l.age === 1 && l.nem === null && l.run === null && l.best === 6, l);
  ok('it says why', (await body()).includes('You left the same fight twice')); await shot('loss');
  await p.waitForTimeout(400); await p.click('text=Second chance'); await p.waitForTimeout(400); l = await L();
  ok('Second chance refunds and draws new cards', l.ph === 'cards' && l.coins === 50 && l.age === 0 && (await cards()).length >= 2 && !(await body()).includes('one more chance'));
  await tap(); await reload(); await cont(); ok('the next fight has its own free reload', (await cards()).length === 1 && await ev(() => AD.wins === 6 && AD.run.revUsed === 1));
  await tap(); await reload(); l = await L(); ok('and its own loss', l.ph === 'over' && l.coins === 150 && !(await body()).includes('Second chance'));
  await reload(); l = await L(); ok('a loss is paid once', l.ph === 'select' && l.coins === 150 && l.age === 1);

  // draw, loss and forfeit
  await run(); await tap(1); await reload(); await cont(); await tap(); const d0 = (await cards())[0]; await end(-1); s = await saved();
  ok('a draw gives the replay a fresh reload', s.live.n === 0 && JSON.stringify(s.live.c) === d0);
  await p.waitForSelector('#wcard', { state: 'hidden', timeout: 5000 }); await reload(); await cont(); ok('leaving the replay keeps the opponent', (await cards())[0] === d0);
  await tap(); await end(0); ok('a loss clears it', await saved() === null && await ev(() => AD.lv === null && AD.nem !== null)); await p.click('#wgo');
  ok('a real loss does not blame a reload', !(await body()).includes('fight twice'));
  await run(); await tap(); await p.click('#back'); await p.click('#back'); ok('a forfeit clears it', await saved() === null && await ev(() => AD.lv === null && AD.phase === 'over'));

  // old and broken saves
  await run(); await tap(2); const good = await saved(), put = async o => { await ev(t => localStorage.setItem('bd_adv_run_v1', t), typeof o === 'string' ? o : JSON.stringify(o)); await reload() };
  const old = { ...good }; delete old.live; await put(old); await cont(); ok('old save loads', (await cards()).length === 3 && await ev(() => AD.lv === null));
  await put({ ...old, phase: 'perk' }); await cont(); ok('old reward save loads', await ev(() => AD.phase === 'perk'));
  for (const t of ['{oops', '5', '[]', '{}']) { await put(t); ok('broken save ' + t, await ev(() => AD.phase === 'select') && !(await body()).includes('Continue run')) }
  const g = good.live, C = x => ({ ...g, c: { ...g.c, ...x } }), M = x => C({ m: { ...g.c.m, ...x } });
  const broken = { number: 5, text: 'x', list: [], noCard: { n: 1, on: 1 }, emptyCard: { n: 1, on: 1, c: {} }, unknownBall: C({ d: 'nobody' }), noStats: C({ m: null }), noHp: M({ hp: null }), textDamage: M({ dmg: 'big' }), badPerks: M({ list: 7 }), badMutation: C({ mut: 5 }), badTier: C({ tier: 'z' }), noMult: C({ mult: null }), pairWithout: C({ team: 'pair' }) };
  for (const k in broken) { await put({ ...good, live: broken[k] }); await cont(); const n = (await cards()).length; await tap(); ok('broken live data: ' + k, n === 3 && await ev(() => AD.live && sim.F.length > 1)) }
  await put({ ...good, live: { ...M({ list: ['nope'], crit: null, spd: 'x' }), n: 'x', on: 'x' } }); await cont(); const n1 = (await cards()).length; await tap();
  ok('half broken live data keeps the opponent', n1 === 1 && await ev(() => AD.live && AD.card.m.list.length === 0 && AD.card.m.spd === 1));

  // the other modes never touch it
  await ev(() => localStorage.removeItem('bd_adv_run_v1')); await p.reload(); await p.click('#surp'); await p.waitForTimeout(100); await p.reload();
  ok('Fight mode saves nothing', await saved() === null);
  console.log('errs', errs.length ? errs.join(' | ') : 'none'); console.log('failures', fails + errs.length);
  await b.close(); process.exit(fails || errs.length ? 1 : 0);
})().catch(e => { console.log('CRASH', String(e).slice(0, 600)); process.exit(1) });
