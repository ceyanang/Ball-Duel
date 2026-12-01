# Ball Duel

Weapon balls fight 1v1 automatically on a 600 x 600 arena. Pick fighters, watch the chaos.

**Play it:** https://ceyanang.github.io/ball-duel/ (once GitHub Pages is switched on, see below)

## Modes
- **Fight**: pick 2 to 6 fighters, optional teams, arenas, sudden death.
- **Tournament**: brackets of 4 to 32 fighters, optional best-of-3.
- **Adventure**: one-life roguelike with perks, relics, bosses, shops and per-ball epic builds.
- **Hall of Fame**: past champions.

Progress (Adventure runs, coins, diamonds, relics, tournaments) is saved in your browser with `localStorage`.

## Run it locally
It is one HTML file with no dependencies. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000   # then open http://localhost:8000
```

## Develop
- `index.html` is the whole game (HTML, CSS, JS and base64 audio).
- `docs/` has the design notes and per-feature notes. Start with `docs/DESIGN_NOTES.md`.
- `tests/` has headless tests that run the real game code under Node. Start with `tests/README.md`.
- `CLAUDE.md` has the working rules for Claude Code sessions.

```
node tests/compat2.js | tail -1   # expect "nbad":0
node tests/allperk.js | tail -1   # expect "errs":0
BALL=wizard RUNS=40 node tests/sword_test.js adv none   # Adventure win rate
```

## GitHub Pages
Repo Settings, then Pages, then Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`. The game goes live at the URL above within a minute or two.
