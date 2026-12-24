## Week 4: Play Store and your first families

Trust level: **AI guides you, but it’s your job.** Claude can package the app and draft text, but you open the Play account, pay the fee, fill in Google’s forms, make the declarations and talk to families. Read every form answer yourself before you submit it; you are the one making those statements to Google.
**Day 1: open your Play developer account**
In Claude chat:
```text
I'm about to open a Google Play developer account as an individual in India to publish a maths app for children. Give me a checklist of what to have ready (ID, contact details, payment) and what each step of identity verification will ask. Tell me which official Google help pages to read, and don't fill anything in for me.
```
- **Check after:** follow Google’s own pages, not the AI summary, where they differ.
**Day 2: package the app for Play**
```text
Use Bubblewrap to package web/ as an Android App Bundle (AAB) for Google Play. Explain each question Bubblewrap asks before I answer it. Create a new upload key, tell me where it is saved, and add it to .gitignore. Don't reuse the old android-app/keystore.
```
- **Check after:** the new key file and its password are in `.gitignore`. Copy them to a USB drive or password manager. If you lose the key, updating the app gets much harder.
- **Test on your phone:** install the test build, play two levels, close and reopen it.
**Day 3: store listing and policies**
```text
Draft a Play Store short description (80 characters) and full description for Maths Kingdom, honest and with no claims we can't prove (no "guaranteed better marks"). Then draft a plain-English privacy policy based only on DATA.md, and list each question in Play's Data safety form with the answer DATA.md suggests. Mark every legal or policy part "for my lawyer to review".
```
- **Check after:** every Data safety answer matches what the app really does. If you’re not sure, the answer is not “no”. This form is your declaration to Google, so you fill it in yourself.
- **Remember:** an app for children falls under Google’s Families policy. Read it yourself before you submit.
**Day 4: find your families**
```text
Write a short, friendly WhatsApp message in English and in Hindi inviting parents of Class 1 to 5 children to try a free maths app for 2 weeks. Say what we ask of them (play 10 minutes a day, answer 3 questions at the end), that it's free, and what data we keep. No pressure and no promises about marks.
```
- **Check after:** you send it yourself, to people you know. Keep a list of who agreed somewhere private, not in the project or any AI chat.
**Day 5: start the closed test**
```text
Walk me through setting up a closed test track in Play Console, step by step, and tell me which official Google help page each step comes from. I'll do the clicks myself.
```
**Day 6: help families get started**
```text
Write a one-page "getting started" guide for parents in English and Hindi: how to join the test from the Play link, install, sign in, add their child, and who to contact if stuck. Short sentences, big steps, no jargon.
```
- **Test on your phone:** follow the guide yourself on a phone that has never had the app.
**Day 7: first feedback round**
```text
Write 5 short feedback questions for parents and 3 for children (with smiley faces), in English and Hindi. Then, once I paste in the answers with no names, group them and suggest the top 5 fixes.
```
- **Check after:** remove names and phone numbers before pasting any feedback into a chat.


---
From [Build Maths Kingdom with AI: prompts and checks for weeks 1 to 5](https://claude.ai/artifact/Jxn48TJ2tune94pV4Rrp9A) (a Word copy is in the kit's plans folder). Lines marked **Kit note** were added for this starter kit.
