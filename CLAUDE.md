# Maths Kingdom: project rules for Claude

Claude reads this file at the start of every session. Max owns this project and decides what goes into the app. Max is new to coding, so explain in plain words and keep every change small.

## What this project is

- A self-paced maths app for children in Classes 1 to 5 in India. CBSE first, then other boards.
- Every screen works in English and Hindi.
- Children play; parents see progress and reports. Children never sign in themselves; only parents do.
- Today it is demo build 3.0: one web page with no server. It also has tutor, teacher and safety-desk screens that stay in the code but will be hidden behind one on/off switch (week 2, day 2). APP-NOTES.txt describes everything the demo does and what is simulated.

## How the code fits together

- `src/` holds the source: `content*.js` (skills and question generators), `engine*.js` (learning engine and storage), `ui.js`, `views2.js`, `kidplus.js` (child screens), `parent*.js` (parent screens), `i18n*.js` (Hindi text), `tutor2.js` (safety filter and maths checker), `shell.html` (page and CSS).
- `python3 src/build.py` joins them into `index.html` and `web/index.html`. On Windows, use `python` if `python3` isn't found. Never edit `index.html` or `web/index.html` by hand; edit `src/` and rebuild.
- `web/` is the installable app that goes on Netlify (index.html, manifest, service worker, icons). Change the cache name in `web/sw.js` for every release, or phones may keep showing the old app.
- `npm test` builds a test copy (`test.html`) and runs the checks in `tests/`. Run `npm install` once first.
- `content/` holds the syllabus and mental maths tricks as JSON and CSV. It is reference material for writing questions and, from week 6, for the AI hint tutor's syllabus store. The app does not read it yet.
- Notes files: `NEXT.md` (what's next), and later `DATA.md` (what we store) and `COSTS.md` (services and prices).

## Commands (Windows)

- First time only: `npm.cmd install`
- Build: `python src/build.py`
- Test: `npm.cmd test`

## Git workflow

local → `test1` → `main`

1. Work and test on the computer, on the `test1` branch.
2. When Max says so, commit and push to `test1`.
3. Max opens and merges the pull request from `test1` to `main`.

## How we work

1. One small change at a time, in plain words, saying who it's for.
2. Always show a plan before editing, even for a small fix (use Plan Mode for bigger changes). List the files you will change and how Max can test it on a phone. Change nothing until Max approves.
3. After a change: rebuild, run `npm test`, explain every file you changed, and say exactly what to tap on the phone to check it.
4. Always run the tests before committing. If any fail, don't commit. Commit only when Max says so, with a one-line message. Never push to `main` directly and never merge a pull request. Max merges.
5. If something breaks, find the one most likely cause and the smallest fix. Offer to undo to the last commit rather than piling on fixes.
6. Don't state prices, limits, dates or laws as certain. Mark them "to check" and name the official page.

## Rules that never bend

**Maths**
- Code checks the maths, the AI only explains. Every answer is marked by code (the `same()` checker in `content.js` and the question generators), never by an AI.
- Any number an AI writes in a hint or explanation must be re-computed by the maths checker (`checkMath` in `tutor2.js`, later SymPy on the server). If they disagree, show a pre-written hint instead.
- Every new or changed question needs its answer worked out and shown to Max before it is added. Max solves new questions himself before they ship.

**Children's data and safety**
- Collect the least possible. A child is a nickname and a class, never a real name, school, phone number, address, location or any photo.
- No child's data goes to an AI model or any outside service without the parent's verified consent. The model sees a random child ID, the class and the skill only.
- Never paste or commit real families' names, phone numbers or answers. Use made-up test families.
- No ads, no advertising IDs, no tracking tools, no precise location (Google Play Families policy).
- No guilt or pressure to keep playing; parents set the time limits.

**Secrets**
- Never read, print, copy or commit keys or passwords: `android-app/keystore/`, any `*.p12`, `*.jks`, `*.keystore` or upload key, `password*.txt`, `.env` files, the Razorpay secret key, Firebase service-account files, Claude API keys.
- Secret keys live on the server or in GitHub Secrets, never in the app's code. The payment amount is set on the server, not in the app.

**Sign-in, saved data and payments (from week 3)**
- A family can only ever read and write its own data. Never write Firestore rules like `allow read, write: if true`, not even for testing.
- After any change to sign-in, saved progress, Firestore rules or payments, run the two-family test: Parent B must not be able to read Parent A's data.
- Use Firebase test phone numbers and Razorpay test mode only, until Max says the launch checklist is done.
- Don't touch the keystore, secrets, Firestore rules or payments code unless Max asks for that exact change.

**AI tutor (from week 6, not before)**
- Every AI request goes through our own server (the AI tutor gateway), never straight from a phone, so the API key never reaches a phone.
- The tutor talks only about maths and Maths Kingdom, says it is an AI helper, never asks for or repeats personal details, and every exchange is logged for the parent.

## Helper agents

Five helper agents live in `.claude/agents/`: `builder`, `test-writer`, `maths-checker`, `reviewer` and `security-checker`. Use the maths checker on every new question, the test writer for every new question, screen or rule, and the security checker after any change to sign-in, saved data or payments. The reviewer and security checker only report; they never edit, approve or merge.
