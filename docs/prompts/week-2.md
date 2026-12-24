## Week 2: from demo to your own app

Trust level: **AI builds almost all of it.** Your job is to check the maths, watch a child use it and decide what stays.
**Day 1: set up the real project**
```text
Create a CLAUDE.md file for this project. Include: what Maths Kingdom is (a self-paced maths app for Class 1 to 5 in India, CBSE first, English and Hindi), how to rebuild it (python3 src/build.py), which folders never to touch or upload (android-app/keystore), and these rules: one small change at a time, always show a plan first, never add tracking or ads, never collect a child's name, phone or photo. Also create NEXT.md with today's progress.
```
**Kit note:** the kit already has a `CLAUDE.md` with these rules and a few more from the agent-based plan, and a `NEXT.md` to fill in. So paste this instead:
```text
Read CLAUDE.md and NEXT.md. Explain each rule in CLAUDE.md to me in one simple line, and tell me which ones I might want to change. Don't change any files yet. Then help me write this week's three changes in NEXT.md.
```
Then, from the agent-based plan, read the five helper agents in `.claude/agents/` the same way: "Explain what each agent in .claude/agents does and what it may not do. Don't change anything." Cut anything you don't agree with.
- **Check after:** read CLAUDE.md line by line. Remove anything you don’t agree with. It’s your rulebook.
**Day 2: trim to the self-paced app**
```text
Hide the tutor, teacher and safety screens for now, but keep their code so I can bring them back later. Use a single on/off switch in one place. Show me the plan first and list every screen a child or parent will still see.
```
- **Check after:** the plan uses a switch, not deleting files.
- **Test on your phone:** tap every button on every screen. Nothing should lead to a hidden screen or a blank page.
- **If it breaks:** ask “which button still points to a hidden screen?”
**Day 3: check the maths against the syllabus**
In Claude chat, with the NCERT Class 3 maths book contents open in front of you:
```text
Here are the chapters of the NCERT Class 3 maths book: [type or paste the chapter list]. Here are the skills in my app: [paste the skill list from the app]. Make a table: chapter, matching skill in my app, or "missing". Don't guess chapter names; use only what I gave you.
```
**Kit note:** the app's Class 3 syllabus check is already done: `content/class3-syllabus.csv` lists all 50 topics with what the app covers today, and `content/class3-what-to-add.csv` lists the gaps in priority order. Paste those into the table prompt instead of typing.
Then in Claude Code:
```text
For the skill [name], add 10 new questions at Class 3 level that match the style of the existing ones. Use Indian names, rupees and everyday things. For each question, show me the answer and how you worked it out before adding them.
```
**Kit note (agent-based plan):** before you solve them yourself, ask: "Use the maths-checker agent to re-solve the 10 new questions and report any problem." Keep solving them yourself too.
- **Check after:** solve all 10 yourself on paper. AI does make maths mistakes, especially with word problems, money and place value.
- **Test on your phone:** answer each new question right once and wrong once.
**Day 4: watch a child use it**
No prompts while the child plays. Just watch and write down where they get stuck. Afterwards, in Claude chat:
```text
Here are my notes from watching a [age]-year-old use my maths app: [paste notes, no names]. Group the problems into: confusing words, buttons too small, too hard, too easy, bugs. Suggest the 5 fixes that would help most, smallest first.
```
**Day 5: fix what you saw**
One fix per request, each in Plan Mode:
```text
Fix this one problem: [e.g. "the Next button is too small for a 6-year-old's finger"]. Change only what's needed. Tell me exactly what to tap on my phone to check it.
```
- **Check after:** commit after each fix that works, before starting the next.
**Day 6: let tests catch mistakes for you**
```text
Write automatic tests for the answer checker (the function same) and for 20 questions across all lands. Each test should check that the right answer is marked right and a common wrong answer is marked wrong, including answers typed with spaces or Hindi numerals if the app allows them. Explain how I run the tests with one command.
```
**Kit note:** `npm test` already runs four checks (see `tests/README.md`). Add: "Use the test-writer agent for this, and add the new tests to tests/run-all.js so npm test runs them."
- **Check after:** break something on purpose (change one answer), run the tests and see that they fail. Then undo it.
**Day 7: review and share**
```text
Review everything we changed this week. List anything risky, anything unfinished, and anything a parent might find confusing. Then update NEXT.md and write a short note I can send to 3 friends asking them to try the app.
```
- **Check after:** you send the note yourself, and only the Netlify link, never the code.


---
From [Build Maths Kingdom with AI: prompts and checks for weeks 1 to 5](https://claude.ai/artifact/Jxn48TJ2tune94pV4Rrp9A) (a Word copy is in the kit's plans folder). Lines marked **Kit note** were added for this starter kit.
