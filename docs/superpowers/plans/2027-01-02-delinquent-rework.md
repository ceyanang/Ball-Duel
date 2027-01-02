# Delinquent Rework Implementation Plan

**Goal:** Rework three Delinquent epics: Judge (beatdown), Niche Abilities (breath and swipe), Next Generation (Jailbird ally).
**Architecture:** Everything lives in `index.html`. Knobs in `DLP` and a new `JBP`; steps hang off `dlTick`, drawing off `dlDraw`; the partner is built in `adSim` and `sbSim` like the Paladin's King.
**Spec:** `docs/superpowers/specs/2027-01-02-delinquent-rework-design.md`. Built in this session, task by task.

## Global constraints
Exact-match edits, no apostrophes in single-quoted strings, vector drawing only, no new packages, ids `dlor` `dljg` `dlsf` kept, 72-77% in the Adventure sim. Star Player and plain Delinquent give the same fights as before.

## Review focus
Time stop starting in the middle of a beatdown, breath or rope; either partner dying during a rope attack; enemies that cannot be moved (bosses, grabbed, frozen); old saved runs holding `dlox` / `dloh`; Delinquent on the enemy side and on both sides.

## Tasks
- [x] 1. `tests/delinquent_test.js` with Judge and Niche checks; rework `dlJudge`, `tsStep`, `dlTick`; remove the finger beam; perks, outfits. Tune, screenshots, full tests, push to `main`.
- [x] 2. Jailbird checks in the same test; partner (`jbMate`), rope attacks (`jbStep`), rage, perks, drawing. Tune, screenshots, full tests, push to `main`.
- [x] 3. Notes, test README, Jester (`JDYN`).
