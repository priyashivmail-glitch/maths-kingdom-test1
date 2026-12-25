# Tests

Run all checks with one command from the project folder:

    npm install    (once, the first time)
    npm test

`npm test` runs `tests/run-all.js`. It builds `test.html` (a copy of the app that lets tests look inside) and then checks that:

- the app builds from `src/`;
- every skill's question generator makes questions without crashing;
- every generated question has an answer, the answer is among the choices, and worked explanations pass the maths checker;
- the tutor, teacher and safety-desk screens still open when their switch is on;
- the laddoo question works;
- with a fake AI, blocked messages and private details are never sent to Pip's AI, now or later, and private details are not saved (`pip.js`);
- with the switch off (what families get), every button on all 20 screens works in English and Hindi, and alerts, consent, PIN, time limits and saved progress are kept (`screens.js`).

`h.js` is the helper every test uses: it opens `test.html` in a pretend browser (jsdom).

## Older exploration scripts

`t3.js`, `t4.js`, `t6.js`, `t7.js`, `t8.js` and `t9.js` were written while the demo was being built, to try many screens quickly. They are not part of `npm test`, because a few of their steps only fail inside this pretend browser (for example the Ask Pip panel and two helpers that tests can't reach). You can still run one with `node tests/t3.js` and read what it prints. Week 2, day 6 is when you and Claude write proper tests for the answer checker and your new questions; add them to `run-all.js`.
