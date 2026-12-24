## Week 5: get ready for the experts

Trust level: **get people for this.** Claude helps you understand the rules, prepare good questions and compare quotes. A privacy lawyer, a security tester and, if you add tutors, a background-check company do the real work and sign off. Treat every legal or security answer from AI as a first draft for them, never as the answer.
**Day 1: learn the rules and write your questions**
In Claude chat:
```text
Explain India's DPDP Act and DPDP Rules as they apply to a maths app for children aged 5 to 11, in plain words: what verifiable parental consent means, what a parent can ask us to do with their data, and what happens if data leaks. For every point, name the section or rule it comes from so my lawyer can check it. Then turn my DATA.md into 10 questions to ask a privacy lawyer.
```
- **Check after:** open the official DPDP Rules text and check the dates and duties yourself. Don’t rely on AI dates.
**Day 2: find a privacy lawyer**
```text
Write a short brief I can send to 3 privacy lawyers to get quotes: what the app does, what data it keeps (from DATA.md), what I need from them (consent method, privacy policy review, Play Data safety review), and my timeline. Then give me a simple table to compare their replies.
```
- **Check after:** the brief holds no family’s real details. You send it and choose the lawyer.
**Day 3: your own security check**
In Claude Code, Plan Mode:
```text
Do a security review of this project using the OWASP Top 10 as a checklist. Look especially at: Firestore security rules, anything a signed-in parent could change that they shouldn't, payment checks, secrets or keys in the code, and data sent to third parties. List each problem with how serious it is and the smallest fix. Don't change anything yet.
```
- **Check after:** fix one problem at a time, rerun the two-family test from week 3 after each fix.
- **Remember:** AI’s own review is useful but it can miss things. That’s why day 4 exists.
**Day 4: find a security tester**
```text
Write a scope document for a security tester: what to test (sign-in, saved progress, payments, the Android app), what is out of scope, test accounts they'll get, and what report I need back. Then give me 5 questions to ask before hiring one.
```
- **Check after:** give the tester test accounts only, never real family data.
**Day 5: tutor safety (optional) or the consent screen**
If you’re adding tutors:
```text
Draft a tutor safety policy for a maths app for young children: what checks every tutor must pass, rules during class (only inside the app, no sharing phone numbers, parent can always watch), and what happens if a parent reports a concern. Mark it "draft for legal review".
```
Otherwise:
```text
Design, but don't build yet, a parent consent screen: what the parent sees, in English and Hindi, before their child's data is saved. Leave a clear gap where the consent method my lawyer chooses will go.
```
- **Check after:** the background-check company and the lawyer decide what is enough, not AI.
**Day 6: protect your pilot families now**
```text
Write a plan for what I do if data leaks or something goes wrong: who I tell, how fast, what I switch off, and a short message to families in English and Hindi. Also list the 5 quickest things I can do today to reduce what data we hold about pilot families.
```
- **Check after:** do the quick steps yourself; delete any test data you no longer need.
**Day 7: decide and plan the launch**
```text
Read NEXT.md, DATA.md, COSTS.md and the security review. Make a launch checklist with three columns: done, waiting on an expert, still to do. Don't mark anything done unless it's in those files.
```
- **Check after:** don’t start charging until the lawyer and the security tester have both signed off.


---
From [Build Maths Kingdom with AI: prompts and checks for weeks 1 to 5](https://claude.ai/artifact/Jxn48TJ2tune94pV4Rrp9A) (a Word copy is in the kit's plans folder). Lines marked **Kit note** were added for this starter kit.
