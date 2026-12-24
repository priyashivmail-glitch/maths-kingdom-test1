# Using the five helper agents

From the agent-based plan, approach 1 ("coding agents build the app"). The agents live in `.claude/agents/`. Claude Code hands work to the right one by itself, and you can also name one in your prompt. You stay the product owner: you write what you want, read every plan and review, test on your phone and merge.

| Agent | Job | It may not |
|---|---|---|
| builder | Turns one issue or change into one small change on its own branch | Touch keys, secrets, Firestore rules or payments code unless you ask; merge |
| test-writer | Adds tests for every new question, screen and rule | Change app code to make a test pass |
| maths-checker | Re-solves new or changed questions with code; flags wrong answers, unclear wording and Hindi that doesn't match | Edit anything |
| reviewer | Reads each change for bugs, security slips and CLAUDE.md rule breaks | Edit, approve or merge |
| security-checker | Re-runs the two-family test and checks Firestore rules and secrets | Edit anything |

## When to use each, alongside weeks 2 to 5

**Week 2, day 1: read the agents**
```text
Explain what each agent in .claude/agents does, which tools it gets and what it may not do. Don't change anything.
```
Cut anything you don't agree with. They're your rules.

**Week 2, day 3: check new questions**
```text
Use the maths-checker agent to re-solve these 10 new questions with code and report any wrong answer, unclear wording or Hindi that doesn't match. Don't change anything.
```
Keep solving them yourself too. The checker is a second pair of eyes, not the final word.

**Week 2, day 6: tests**
```text
Use the test-writer agent to add tests for the answer checker and my 10 new questions, add them to tests/run-all.js and run npm test. Then break one answer on purpose and show me that both the tests and the maths-checker agent catch it. Put it back afterwards.
```

**After any change: review**
```text
Use the reviewer agent on the change we just made and list anything that must be fixed. Don't fix yet.
```

**Week 3, days 2 to 4: every sign-in, saved-progress and payment change**
```text
Use the security-checker agent on this change. Run the two-family test, check the Firestore rules and search for any secret key in the files that go to phones. Report only.
```
Do your own two-family test on two phones as well.

**Week 3, day 1: switch on the GitHub agents.** Follow `docs/setup/github-agents.md`.

**Week 4 onward: work from issues**
1. On GitHub, open a new issue with the "Change to the app" form: what should happen, who it's for and how you'll test it on your phone.
2. Comment `@claude please make this change`. The builder works on it and opens a pull request.
3. Read Claude's automatic review on the pull request and check the Tests tick is green.
4. Test the change on your phone (the pull request says how).
5. Merge it yourself. Claude never merges.

**Month 2 onward:** run two or three builders at once on separate branches for unrelated features, and switch on the nightly test run (`docs/setup/later/nightly-tests.yml`).

## What you still do yourself
Write the issues, read every plan and review, test on a real phone, merge, and own the GitHub, Firebase and Play accounts. Week 5's security tester still checks the result; an AI reviewer can miss things.

---
From [Maths Kingdom: agent-based build and operations plan](https://claude.ai/artifact/2puV7AMVzq5qkYS8m6WYEi), approach 1. The agents for content, reports, support and operations (approach 2) and the tutor agent (approach 3) start in week 6 and later, after the AI tutor gateway exists, so they aren't in this kit.
