# Handoff (2026-12-22)

## Completed
- Wrote and published `lestrades-owned-checker.user.js` 1.0.0: ownership badges on Steam items, plus an "own X of Y" line on bundle pages.
- 1.0.1: Lestrade's logo as `icon.png`.
- Added `LICENSE`, `README.md`, `AGENTS.md`, `CLAUDE.md`, `TASKS.md`, `DECISIONS.md`.

## Current State
- Everything committed and pushed to `main`; the raw install URL serves the same file.
- Tested only in jsdom with bundle-page markup (logged in, cached, logged out, network error, bad response); that test was a throwaway and is not in the repo.
- Not yet checked in a real browser with Steam and Lestrade's logins, or on pages other than bundles.
- Badges are added once at page load, so items the site loads later are not marked.

## Next Step
- Install from the README link and open https://lestrades.com/bundle/9649/ while logged in: expect 11 badges, and Hot Brass and Wings of Prey green or blue. Fix any problem in `lestrades-owned-checker.user.js` and bump `@version`.
