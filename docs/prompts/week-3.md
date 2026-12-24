## Week 3: sign-in, saved progress and payments

Trust level: **AI builds it, you check carefully.** These parts touch parents’ phone numbers, children’s progress and money. Ask for a plan every time, make one small change at a time, and run the checks below after every change, not just once. You open the Firebase, Razorpay and 100ms accounts yourself; Claude never does.

**Kit note (agent-based plan):** week 3, day 1 is also when you switch on the GitHub agents. Follow `docs/setup/github-agents.md`. On days 2 to 4, after each change, also ask: "Use the security-checker agent on this change."
**Day 1: plan your data**
```text
Write DATA.md: a list of every piece of information Maths Kingdom will store once parents can sign in. For each one say why we need it, where it's stored, who can see it and when it's deleted. Rule: store the least possible. No child's full name, photo, school or location. Use a nickname and class only. Ask me about anything you're unsure of instead of guessing.
```
- **Check after:** for each line ask yourself “would I be comfortable explaining this to a parent?” If not, cut it.
**Day 2: parent sign-in**
```text
Add phone sign-in for parents using Firebase Authentication, only for the parent, never the child. Use Firebase's test phone numbers so no real SMS is sent and nothing is charged. Show me the plan first, tell me exactly which settings I need to click in the Firebase console myself, and keep all Firebase settings in one file.
```
- **Check after:** the plan uses test numbers. Nothing asks you to upgrade the Firebase plan this week. No password or private key is pasted into the code.
- **Test on your phone:** sign in with a test number, sign out, sign in again. Close the app fully and reopen: you should still be signed in.
- **If it breaks:** open the browser console (the Explain prompt can teach you how), copy the red error and use the Stuck prompt.
**Day 3: saved progress**
```text
Save each child's progress in Firestore under the parent's account. Then write Firestore security rules so that a parent can read and write only their own children's data, and nobody can read anyone else's. Show me the rules in plain English first, line by line, before writing them.
```
Then ask:
```text
Write a test using the Firebase emulator that signs in as Parent A, saves progress, then signs in as Parent B and tries to read Parent A's data. The test must fail to read it. Run it and show me the result.
```
- **Check after:** the two-family test passes (Parent B is blocked). Never accept rules that say “allow read, write: if true”, even “just for testing”.
- **Test on your phone:** use two test numbers on two phones (or phone and laptop). Each should see only their own child.
**Day 4: payments in test mode**
```text
Add a Razorpay checkout for the monthly plan in test mode only. Explain first where the Razorpay secret key has to live so it is never in the app's code or on GitHub, and what extra piece (a small server function) we need for that. Show me the plan before changing anything. Use test keys only.
```
- **Check after:** search the project for the word “secret” and for the key itself; neither should appear in any file the app sends to phones. The payment amount is set on the server, not in the app.
- **Test on your phone:** pay with Razorpay’s test card, then try a failed payment. The app should only unlock the plan after a successful payment, and should say something kind if it fails.
- **Remember:** an app sold through Google Play may have to use Play Billing for subscriptions. Check this before going live (see week 4 in the plan doc).
**Day 5: live video (optional)**
```text
Move the live class demo onto a 100ms room. Keep it to one tutor and one child, with the parent able to join. Don't record anything. Show the plan first and list what I need to set up in the 100ms dashboard myself.
```
If you’re not adding tutors now, use this instead:
```text
Help me test how the app behaves on a slow or broken internet connection. Tell me how to simulate a slow connection in the browser, then list what should happen on each screen when the internet drops.
```
**Day 6: test the whole journey**
```text
Write a step-by-step test script I can follow by hand on my phone: a new parent signs in, adds a child, the child plays 3 levels, the parent sees the dashboard, pays in test mode, signs out and back in. For each step say what I should see.
```
- **Test on your phone:** follow the script on two different phones. Note every step that fails and fix one at a time.
**Day 7: write down costs and limits**
```text
Write COSTS.md: every service we use, its free limit, what happens when we pass it, and the price after. Mark each number "to check" and give me the official pricing page to confirm it. Don't state any price as certain.
```
- **Check after:** open each pricing page yourself and correct the numbers. AI pricing facts go out of date fast.


---
From [Build Maths Kingdom with AI: prompts and checks for weeks 1 to 5](https://claude.ai/artifact/Jxn48TJ2tune94pV4Rrp9A) (a Word copy is in the kit's plans folder). Lines marked **Kit note** were added for this starter kit.
