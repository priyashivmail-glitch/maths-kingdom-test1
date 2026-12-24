## Week 1: Claude as your tutor

This week you learn enough to read and check what AI writes. Use **Claude chat** as a patient tutor next to the free lessons in the week 1 doc. On days 6 and 7 you switch to Claude Code. You can ask any of these in Hindi too: add “Explain in simple Hindi” at the end.
**Days 1 to 3: HTML, CSS and JavaScript**
```text
I'm learning [HTML / CSS / JavaScript] from zero to build a maths app for Class 1 to 5 children. Teach me today's topic in 5 small steps. After each step, give me one tiny exercise and wait for my answer before going on.
```
```text
Here is a piece of my app's code: [paste 10 to 20 lines from web/index.html]. Explain each line in plain words. Then give me one safe change I can make to it and tell me what I should see in the browser.
```
- **Check after:** you can say in your own words what each line does. If not, ask “explain line 4 again with a different example”.
- **Test on your phone:** open the page from your laptop’s preview or a Netlify Drop link and check your change shows.
- **If it breaks:** paste the code you changed and say “what did I break?”
**Day 4: practice and GitHub**
```text
Give me 5 short JavaScript exercises using Maths Kingdom ideas (adding laddoos, counting stars, checking an answer). Don't show answers until I ask. Then check my answers and explain any mistakes.
```
**Kit note:** the kit already has a `.gitignore` that leaves out `android-app/keystore/`, key files, password files and `node_modules`. Ask Claude to explain it line by line instead of writing a new one.
```text
I'm about to put my project on GitHub for the first time. Give me a checklist of files that must never be uploaded, including passwords, keys and the android-app/keystore folder. Then explain what a .gitignore file is and write one for me.
```
- **Check after:** the `.gitignore` lists `android-app/keystore/`. Open GitHub after uploading and make sure that folder isn’t there.
**Day 5: put it online with Netlify Drop**
```text
Explain in 5 steps how Netlify Drop puts a folder online, what "password protected until claimed" means, and what I should check before sharing the link with anyone.
```
- **Test on your phone:** open the Netlify link, add it to the home screen, play one level with Wi-Fi off.
**Day 6: first steps in Claude Code**
Open the Maths Kingdom folder in Claude Code and paste:
```text
I'm new to coding. Look around this project without changing anything. Tell me in simple words: what each folder is for, which file is the app, how src/build.py makes index.html, and which files I should never touch or upload.
```
**Kit note:** open the `maths-kingdom` folder from the kit. The README there and `APP-NOTES.txt` are what to compare with.
- **Check after:** compare Claude’s answer with the README. If they disagree, trust the README and ask Claude why.
**Day 7: your first real change (the laddoo word problem)**
In Plan Mode:
```text
Add one new word problem to Number Valley for Class 1: "Riya has 3 laddoos and gets 2 more. How many laddoos now?" with the answer 5. Follow how the existing questions are written. Show me the plan first. Add the same question in Hindi where the app keeps Hindi text.
```
- **Check after:** the plan changes only the question files, not the screens. The answer is 5 and the Hindi reads naturally (ask a Hindi-speaking parent if unsure).
- **Test on your phone:** find the question, answer 5 (should be right), answer 6 (should be wrong), switch to Hindi and look again.
- **If it breaks:** use the Undo prompt, then try again with a smaller ask.


---
From [Build Maths Kingdom with AI: prompts and checks for weeks 1 to 5](https://claude.ai/artifact/Jxn48TJ2tune94pV4Rrp9A) (a Word copy is in the kit's plans folder). Lines marked **Kit note** were added for this starter kit.
