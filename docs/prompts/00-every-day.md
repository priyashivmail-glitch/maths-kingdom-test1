## Prompts you’ll use every day

Copy these as they are. They work for every week.

**Kit note:** in this kit, `npm test` runs all the tests and `npm run build` (or `python3 src/build.py`) rebuilds both `index.html` and `web/index.html`. On Windows, type `python` if `python3` isn't found.
**Start of the day: pick up where you left off**
```text
Read CLAUDE.md and NEXT.md. Tell me in 5 short lines where the project stands and what the next small step is. Don't change any files yet.
```
**Explain something you don’t understand**
```text
Explain [this file / this error / what this code does] to me as if I have never coded. Use an example from Maths Kingdom. Keep it under 10 lines.
```
**Plan before building (use Plan Mode)**
```text
I want to [describe the change in plain words]. Before changing anything, write a short plan: which files you will change, what each change does, and how I can test it on my phone. Keep it to the smallest change that works.
```
**Review your own change**
```text
Review the change you just made. List anything that could break other screens, anything a child could tap that would cause an error, and any maths answer that could be marked wrong when it is right. Don't fix yet, just list.
```
**Test it**
```text
Run the tests. If there are none for this part, write 5 simple tests for it first, then run them. Tell me in plain words what passed and what failed.
```
**Rebuild the app after editing src files**
```text
Run python3 src/build.py to rebuild index.html, then tell me if it worked.
```
**Undo**
```text
That change made things worse. Undo everything since my last commit and confirm the files are back to how they were.
```
**Save a version**
```text
Write a one-line commit message for what changed, then commit. Don't push to GitHub until I say so. Check that no password, key or keystore file is in the commit.
```
**When you’re stuck**
```text
I'm stuck. Here is what I wanted: [goal]. Here is what happens instead: [what you see]. Here is the exact error: [paste it]. Suggest the one most likely cause and the smallest fix.
```
**End of the day**
```text
Update NEXT.md with what we finished today, what is half done, and the first step for tomorrow. Keep it under 15 lines.
```


---
From [Build Maths Kingdom with AI: prompts and checks for weeks 1 to 5](https://claude.ai/artifact/Jxn48TJ2tune94pV4Rrp9A) (a Word copy is in the kit's plans folder). Lines marked **Kit note** were added for this starter kit.
