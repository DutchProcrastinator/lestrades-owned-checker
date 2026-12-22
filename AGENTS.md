# lestrades-owned-checker

Adds owned / not-owned badges to Steam items on lestrades.com, using Steam's `dynamicstore/userdata` with the browser's Steam login. Single-file Tampermonkey userscript (`lestrades-owned-checker.user.js`), no build step, no dependencies.

## Cold start
- Read `HANDOFF.md`, `TASKS.md` and `DECISIONS.md` before exploring or editing.

## Commands
- Syntax check: `node --check lestrades-owned-checker.user.js`
- There is no test suite.

## Rules
- Bump `@version` on every script change. Pushing to `main` publishes it: `@updateURL`/`@downloadURL` point there.
- Keep `@name` and `@namespace` unchanged: Tampermonkey treats a change as a new script.
- License: GPL-3.0-or-later.
