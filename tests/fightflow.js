// Click-through of the fight flow in a real browser: skip to KO, winner card, random fights, tournament autoplay,
// Adventure auto-advance, forfeit confirm, run it back. Needs Playwright. Expect "failures 0" and "errs none".
// node fightflow.js   (BD_HTML overrides the game file, SHOTS=<dir> also writes screenshots, VP=desk|phone runs one size)
const { chromium } = require('playwright');
const path = require('path');
const HTML = process.env.BD_HTML || path.join(__dirname, '..', 'index.html'), DIR = process.env.SHOTS;
let fails = 0;
const ok = (n, c, x) => { if (!c) fails++; console.log((c ? 'ok   ' : 'FAIL ') + n + (x === undefined ? '' : ' ' + JSON.stringify(x))) };
(async () => {
  const b = await chromium.launch(), errs = [];
  for (const vp of [{ width: 1280, height: 800, n: 'desk' }, { width: 390, height: 844, n: 'phone' }]) {
    if (process.env.VP && process.env.VP !== vp.n) continue;
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, hasTouch: vp.n === 'phone' }), p = await ctx.newPage();
    p.on('pageerror', e => errs.push(vp.n + ' ' + String(e).slice(0, 240)));
    const shot = n => DIR ? p.screenshot({ path: DIR + '/' + vp.n + '_' + n + '.png' }) : 0;
    const seen = (sel, ms = 20000) => p.waitForSelector(sel, { state: 'visible', timeout: ms });
    const vis = s => p.isVisible(s), txt = s => p.textContent(s);
    const inView = s => p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight && r.width > 0 }, s);
    const N = n => vp.n + ' ' + n;
    await p.goto('file://' + HTML); await p.waitForTimeout(300); await shot('menu');
    // surprise me, speed, skip, winner card
    await p.click('#surp'); ok(N('surprise starts a 1v1'), await vis('#fight') && await p.evaluate(() => sim.F.length === 2 && pick[0] !== pick[1]));
    for (let i = 0; i < 3; i++) await p.click('#spd');
    ok(N('speed 8x'), (await txt('#spd')).includes('8×'), await p.evaluate(() => speed)); await shot('fight');
    const t0 = Date.now(), st = await p.evaluate(() => sim.t); await p.click('#skip'); await seen('#wcard');
    ok(N('skip to KO'), true, { ms: Date.now() - t0, fightSecondsSkipped: +(await p.evaluate(() => sim.t) - st).toFixed(1) });
    ok(N('sound switch restored'), await p.evaluate(() => MUTE === false));
    ok(N('card and button on screen'), await inView('#wcard') && await inView('#wgo'), await txt('#res')); await p.waitForTimeout(450); await shot('card');
    ok(N('skip hidden after KO, another one shown'), !(await vis('#skip')) && await vis('#anoth'));
    const pr = await p.evaluate(() => pick.map(x => x.id).join()); await p.click('#wgo');
    ok(N('card button rematches'), !(await vis('#wcard')) && await p.evaluate(() => !sim.over && sim.t < 3) && pr === await p.evaluate(() => pick.map(x => x.id).join()));
    await p.click('#anoth'); ok(N('another one'), await p.evaluate(() => sim.t < 3 && pick.length === 2), await p.evaluate(() => pick.map(x => x.id)));
    await p.click('#again'); await p.click('#back'); ok(N('back to pick shows the current pair'), await vis('#pick') && await p.evaluate(() => $('slots').textContent.includes(pick[0].name)));
    await p.reload(); ok(N('speed remembered'), await p.evaluate(() => speed) === 8, await txt('#spd'));
    // tournament: manual next, then autoplay through the podium
    await p.click('#tourBtn'); await p.click('#tSizes button >> nth=0'); await p.click('#tRand'); await p.click('#tStart'); await p.waitForTimeout(100); await shot('tour');
    const noDraw = async sel => { for (let i = 0; i < 6; i++) { await p.click('#skip').catch(() => {}); await seen('#wcard'); if (await vis(sel)) return; await p.waitForSelector('#wcard', { state: 'hidden', timeout: 5000 }) } };
    await p.click('#tWatch'); ok(N('no random button in tournament'), !(await vis('#anoth'))); await noDraw('#wgo');
    ok(N('manual: Next match, no timer'), await txt('#wgo') === 'Next match' && await p.evaluate(() => FL.tm === 0), await txt('#wnote')); await p.waitForTimeout(400); await shot('tour_card');
    await p.click('#wgo'); await noDraw('#wgo'); await p.click('#back'); ok(N('back to bracket'), await vis('#tourRun')); await p.waitForTimeout(100);
    await p.check('#tAuto'); await p.click('#tWatch'); await noDraw('#wgo'); ok(N('autoplay armed'), await p.evaluate(() => FL.tm !== 0), await txt('#wgo'));
    await p.waitForTimeout(400); await shot('tour_auto'); await p.click('#back'); await p.waitForTimeout(3600);
    ok(N('backing out cancels the timer'), await vis('#tour') && !(await vis('#fight')) && await p.evaluate(() => sim === null && FL.tm === 0));
    if (await vis('#tNew')) { await shot('podium0'); ok(N('podium after the final'), true); await p.click('#tNew') } else { await p.click('#tQuit'); await p.click('#tQuit') }
    if (vp.n === 'phone') await p.check('#tBo3'); // phone also covers best of 3
    await p.click('#tStart'); await p.click('#tWatch');
    for (const end = Date.now() + 100000; Date.now() < end && !(await vis('#tourDone'));) { if (await vis('#skip')) { await p.evaluate(() => { if (sim && !sim.skip && !sim.over) $('skip').onclick() }) } await p.waitForTimeout(150) }
    ok(N('autoplay runs to the podium with no clicks'), await vis('#tourDone') && await vis('#tPodium')); await shot('podium');
    await p.uncheck('#tAuto', { force: true }).catch(() => p.evaluate(() => { $('tAuto').checked = false; $('tAuto').onchange() }));
    await p.click('#tNew'); await p.click('#tourBack');
    // adventure: win, late tap guard, loss, run it back, forfeit confirm
    await p.evaluate(() => { AD.inv.head = 1; AD.inv.luck = 1 }); await p.click('#advBtn'); await p.evaluate(() => { AD.sel = 'sword'; adStartRun('sword') }); await p.waitForTimeout(400);
    const toCards = async () => { await p.waitForTimeout(400); await p.click('#advBody .menu .mbtn >> nth=0'); await p.waitForTimeout(400) };
    const fight = async win => { await p.click('#advBody .menu .mbtn >> nth=0', { position: { x: 12, y: 12 } }); await p.evaluate(win => { for (const f of sim.F) if ((f.team === 0) !== win) f.hp = .01; for (const f of sim.F) if ((f.team === 0) === win) f.hp = 900 }, win) };
    await toCards(); await fight(true); ok(N('no random button in adventure'), !(await vis('#anoth'))); await noDraw('#wgo');
    ok(N('win card'), await txt('#wgo') === 'Choose reward', await txt('#res')); await p.waitForTimeout(350); await shot('adv_win');
    await p.waitForFunction(() => AD.phase === 'perk' && !$('adv').hidden, null, { timeout: 5000 });
    const c = await p.evaluate(() => { const r = document.querySelector('#advBody .menu .mbtn').getBoundingClientRect(); return [r.left + 30, r.top + 20] });
    await p.evaluate(() => { FL.guard = performance.now() + 350 }); await p.mouse.click(...c); ok(N('late tap ignored on fresh rewards'), await p.evaluate(() => AD.phase === 'perk'));
    await toCards(); ok(N('reward pick works after the guard'), await p.evaluate(() => AD.phase === 'cards'));
    await p.click('#advBody .menu .mbtn >> nth=0', { position: { x: 12, y: 12 } }); await p.waitForTimeout(200);
    await p.click('#back'); ok(N('forfeit needs a second tap'), await vis('#fight') && await p.evaluate(() => AD.live && !AD.done), await txt('#back')); await shot('forfeit');
    await p.evaluate(() => { for (const f of sim.F) f.hp = f.team ? .01 : 900 }); await noDraw('#wgo');
    ok(N('armed forfeit cleared by the win'), await txt('#back') === 'Choose reward'); await p.click('#wgo'); await p.waitForTimeout(3300);
    ok(N('label stays clean, one reward screen'), await p.evaluate(() => AD.phase === 'perk' && AD.wins === 2) && await p.evaluate(() => $('back').textContent) === 'Change fighters');
    await toCards(); await fight(false); await noDraw('#wgo'); ok(N('loss waits for a tap'), await txt('#wgo') === 'Run results' && await p.evaluate(() => FL.tm === 0), await txt('#res'));
    await p.waitForTimeout(350); await shot('adv_loss'); await p.evaluate(() => { AD.inv.luck = 1; AD.inv.head = 1 }); await p.click('#wgo'); await p.waitForTimeout(450); await shot('adv_over');
    const rb = p.locator('#advBody .mbtn', { hasText: 'Run it back' }); ok(N('run it back lists items'), true, await rb.textContent());
    await rb.click(); ok(N('run it back starts a run'), await p.evaluate(() => AD.phase === 'perk' && AD.first && AD.wins === 0 && AD.ball === 'sword' && AD.inv.luck === 0 && AD.perks.length === 5));
    await toCards(); await p.click('#advBody .menu .mbtn >> nth=0', { position: { x: 12, y: 12 } }); await p.waitForTimeout(150); await p.click('#back'); await p.click('#back');
    ok(N('two taps forfeit'), await p.evaluate(() => AD.phase === 'over' && !$('adv').hidden && sim === null));
    // a draw replays by itself, and leaving during the wait cancels the replay
    await p.click('#advBack'); await p.click('#tourBtn'); await p.click('#tStart'); await p.click('#tWatch'); await p.evaluate(() => { for (const f of sim.F) f.hp = 0; });
    await seen('#wcard'); ok(N('draw card has no button'), !(await vis('#wgo')), await txt('#res')); await p.waitForSelector('#wcard', { state: 'hidden', timeout: 5000 }); ok(N('draw replays'), await p.evaluate(() => !sim.over));
    await p.evaluate(() => { for (const f of sim.F) f.hp = 0; }); await seen('#wcard'); await p.click('#back'); await p.waitForTimeout(1900); ok(N('leaving a draw cancels the replay'), await p.evaluate(() => sim === null && !$('tour').hidden));
    await ctx.close();
  }
  console.log('errs', errs.length ? errs.join(' | ') : 'none'); console.log('failures', fails);
  await b.close(); process.exit(fails || errs.length ? 1 : 0);
})().catch(e => { console.log('CRASH', String(e).slice(0, 600)); process.exit(1) });
