# Ball Duel: working rules for Claude Code

Ball Duel is a single-file HTML canvas game (`index.html`) where weapon-balls fight 1v1 automatically. Modes: Fight, Tournament, Adventure (a one-life roguelike) and Hall of Fame. `docs/DESIGN_NOTES.md` explains how everything works; `tests/README.md` lists the headless balance and crash tests. Read the design notes before touching anything big.

## How to talk to the owner
- Hype voice: all caps, lots of emojis, obnoxiously excited (for example "YO MAN ALRIGHT THATS FIRE 🔥🔥🔥", "BRO HE WAS TOOO OP LETS NERF HIM").
- After each change, say what changed in a few sentences.
- The owner's "1" key is broken, so they write "one" ("one.2" means 1.2, "one hundred" means 100). They make typos. If a request is ambiguous, flag it briefly and say which reading you took, instead of guessing silently.
- If they seem to have misread something, say so plainly. Flag balance problems you notice (for example "this is 95% in the sim") instead of just doing it.

## Standing rules
- Whenever a new ball is released or added, update **Jester** so it works with that ball (Jester morphs into roster fighters; see DESIGN_NOTES, `morph` and `JDYN`).
- **Pixel art is exclusive to Street Fighter and Road Rager.** Every other ball (for example Wizard) uses smooth vector canvas effects, never pixel sprites, pixel rings or square particles.
- Temptation, Resist, Akuma, World Warrior and the Satsui score are **Street Fighter only**. Do not tie them to other balls.
- Gravity mode is a gimmick; do not balance around it unless asked.
- Adventure balance target: a balanced epic build should win roughly 70-78% in the Adventure sim (Sword + a build-defining epic + 8 points is the control, about 65%). Always run the sim after changing numbers and report the win rate.

## How to work on the code
- The game is one HTML file. Make edits with exact string replacement (assert each target occurs exactly once) and never rewrite the whole file.
- **Never put an apostrophe inside a single-quoted JS string** (perk text, labels). It silently breaks the entire script and the page loads blank. Rephrase ("does not", "your enemy").
- After every change run the tests (see `tests/README.md`): `node tests/compat2.js`, `node tests/allperk.js`, a win-rate sim, and a draw/screenshot check for anything visual. Then commit.
- Keep a backup of the file before big features (`backups/index_pre_<feature>.html`, git history also works; tag the commit).
- Adventure ball-picker, shop and roster each keep their own list of ball ids (`ADROSTER`, `DSHOP`, and the picker's `ids` array). A new ball has to be added to ALL of them, plus Jester's pool and the `RATE` star grades.
- Do not install packages unless the owner says so. The game and tests need only Node (and Playwright + Chromium for screenshot checks).
- GitHub Pages serves `index.html` from the repo root, so the game must stay a single self-contained file with no external requests.
- The Hall of Fame "add season" feature uses the Claude artifact database (`window.claude.use('db')`). On GitHub Pages that API does not exist and the code returns early, so only the static `HOF` list shows there. Do not break that guard.
- **Every change Claude makes must be pushed to `main`, which GitHub Pages serves.** After the tests pass, commit and push to `main` so the live game updates. Never leave finished work only on a side branch.
- When the owner says "make a handoff", write a summary of the current state, in-flight work and open questions that a fresh chat can continue from (put it in `docs/HANDOFF.md`).
