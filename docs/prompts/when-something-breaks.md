## When something breaks

Things will break. That’s normal, and you saved a version before every change, so nothing is lost. Go through these in order and stop as soon as it’s fixed.
- **Don’t panic and don’t ask for five fixes at once.** Write down what you did just before it broke.
- **Read the message.** On a laptop, open the browser console (right-click the page, Inspect, Console) and copy the red text. On Claude Code, copy the error from the terminal.
- **Ask Claude with the Stuck prompt** from “Prompts you’ll use every day”, with the exact error pasted in.
- **Ask for the one most likely cause and the smallest fix,** not a rewrite. Approve one fix, then test on your phone.
- **If two fixes haven’t worked, go back.** Use the Undo prompt to return to your last commit, then ask again with a smaller change.
- **If the app works on the laptop but not the phone,** ask: “What’s different on a phone? Check screen size, touch, the service worker cache and the Android WebView.” Clearing the app’s cache on the phone often helps after an update.
- **If Claude keeps going in circles,** start a new Claude Code chat. Say “read CLAUDE.md and NEXT.md, then help me with this one problem: ...”. A fresh start often helps.
- **Ask a person** if you’ve spent more than an hour: a developer friend, a beginner forum, or the community around the tool you’re using. Share the error and a small piece of code, never keys or family data.
**Problems that need you to stop and get help, not keep trying:**
- One family can see another family’s data.
- A payment went through but the plan didn’t unlock, or the other way round.
- Anything that looks like a key, password or family data ended up on GitHub. Remove it, then change that key or password straight away; deleting the file isn’t enough because GitHub keeps history.

## Where AI must not be trusted alone

AI is a fast, tireless helper, but it can sound sure and still be wrong. For these, always add a check of your own or an expert’s.
| Area | Why | Your check |
| **Maths answers** | AI makes slips in word problems, money, place value and Hindi numbers | Solve every new question yourself; keep the answer tests passing |
| **Security rules** | One wrong line can show a family’s data to everyone | Two-family test after every change; security tester before launch |
| **Payments** | A bug can take money without unlocking, or unlock without payment | Test success and failure every time; keep the secret key off the app and GitHub |
| **Privacy policy, consent and legal text** | AI may miss Indian law details or use out-of-date rules | Privacy lawyer reviews and approves it |
| **Play Store forms and declarations** | You are the one stating these are true to Google | Fill them in yourself, based on what the app really does |
| **Children’s safety and tutors** | Real risk to real children | Background-check company and your written tutor policy |
| **Prices, limits and dates** | They change often and AI can be out of date | Check the official page before relying on any number |
| **Anything Claude says it “tested”** | It may have tested on a laptop, not a phone | Test on your own phone before you accept it |

**Never paste into any AI chat:** passwords, API keys, the Razorpay secret key, your upload key or `android-app/keystore`, or any family’s real names, phone numbers or answers.
See also: [Your one-week plan to start building Maths Kingdom yourself](https://claude.ai/artifact/BSyq7h3WfBuLMYr2onHPKd) and [Weeks 2 to 5: from demo to your first families](https://claude.ai/artifact/BFcPTqD7nhacSbiGoKuq31) for the reasons, costs and sources behind each step.


---
From [Build Maths Kingdom with AI: prompts and checks for weeks 1 to 5](https://claude.ai/artifact/Jxn48TJ2tune94pV4Rrp9A) (a Word copy is in the kit's plans folder). Lines marked **Kit note** were added for this starter kit.
