# Maths Kingdom

A self-paced maths app for children in Classes 1 to 5 in India, in English and Hindi. This is demo build 3.0, the starting point for the build plans.

## Try it

Double-click `web/index.html` to open the app in your browser. The demo parent PIN is 1234. `APP-NOTES.txt` lists everything the demo does and which parts are simulated (payments, phone sign-in, tutors, teacher class and more).

## What's in this folder

| Folder or file | What it is |
|---|---|
| `src/` | The app's source code. Edit these, never `index.html`. |
| `index.html` | The whole app as one page, built from `src/`. |
| `web/` | The installable version for Netlify and phones: `index.html`, manifest, offline service worker, icons. |
| `tests/` | Automatic checks. See `tests/README.md`. |
| `content/` | Class 3 syllabus and mental maths tricks for Classes 1 to 5, as JSON and CSV. See `content/README.md`. |
| `CLAUDE.md` | The project rules Claude Code reads at the start of every session. |
| `NEXT.md` | What's next. Claude updates it at the end of each day. |
| `.claude/agents/` | Five helper agents: builder, test-writer, maths-checker, reviewer, security-checker. |
| `.claude/settings.json` | Stops Claude Code from reading key and password files. |
| `.github/` | GitHub workflows (tests, @claude mentions, automatic review) and the issue form. |
| `docs/prompts/` | The daily prompts for weeks 1 to 5, and how to use the agents. |
| `docs/setup/` | How to switch on the GitHub agents; a nightly test run for month 2. |
| `.gitignore` | Files that must never go to GitHub (keys, passwords, build output). |

Folders whose names start with a dot are hidden on a Mac. In Finder, press Cmd+Shift+. (full stop) to show them. VS Code shows them anyway.

## Commands

Run these in the VS Code terminal (Terminal, then New Terminal), or ask Claude Code to run them.

| Command | What it does |
|---|---|
| `npm install` | Once, the first time: installs the test tool (jsdom). Needs Node.js. |
| `npm run build` | Rebuilds `index.html` and `web/index.html` from `src/`. Same as `python3 src/build.py`. |
| `npm test` | Builds a test copy and runs all checks. Takes about a minute. |

You need Python 3 for the build and Node.js for the tests. On Windows, type `python` where a step says `python3`.

## Safety rules (the full list is in CLAUDE.md)

- Never upload keys or passwords. The old `android-app/keystore` folder isn't in this kit on purpose; keep it out of this folder and off GitHub.
- Code checks the maths; AI only explains. Solve every new question yourself.
- A child is a nickname and a class. No full names, schools, phone numbers or photos, and no child data to an AI without the parent's consent.
- One small change at a time: plan, approve, test on your phone, commit.
