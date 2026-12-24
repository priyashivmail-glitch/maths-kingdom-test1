# Switching on the GitHub agents (week 3, day 1)

The kit already has three workflow files in `.github/workflows/`:

| File | What it does | Costs |
|---|---|---|
| `tests.yml` | Runs `npm test` on every pull request and every change to `main` | GitHub Actions minutes only |
| `claude.yml` | When you write `@claude` in an issue or pull request comment, Claude works on it, usually by opening a pull request | Your Claude plan (or API key) plus Actions minutes |
| `claude-code-review.yml` | Claude reviews every pull request against CLAUDE.md and comments on problems | Your Claude plan (or API key) plus Actions minutes |

Each Claude run has a turn limit (`--max-turns`) and a time limit (`timeout-minutes`), so a confused agent can't run for long. Claude can't merge anything.

`tests.yml` works as soon as the files are on GitHub. The two Claude workflows do nothing until you do the steps below. You do every step yourself: installing the app, choosing the credential and approving the changes are yours.

## Steps

1. Push the project to your private GitHub repository with Claude Code (week 2). Check on GitHub that the `.github` and `.claude` folders are there and that no key or password file is.
2. In Claude Code, inside the project, type `/install-github-app` and follow it. It installs the Claude GitHub App on your repository (you approve its permissions in your browser) and saves a secret.
   - When it asks for a credential, choose the long-lived token from your Claude subscription. It's saved as the secret `CLAUDE_CODE_OAUTH_TOKEN`, which the kit's workflows already use. If you choose an API key instead, the secret is `ANTHROPIC_API_KEY`: in both Claude workflow files, swap the `claude_code_oauth_token` line for the `anthropic_api_key` line shown in the comment above it.
   - Because the kit already has `claude.yml`, it offers to update the workflows. Choose **Skip workflow update (configure secrets only)** so the kit's versions, with their limits, stay.
3. Test it: open an issue with the "Change to the app" form, then comment `@claude explain what this issue asks for. Don't change anything.` Claude should reply on the issue.

If step 2 doesn't work, the manual way is in Anthropic's [Claude Code GitHub Actions guide](https://code.claude.com/docs/en/github-actions): install the [Claude GitHub App](https://github.com/apps/claude), then add the secret in your repository's Settings, under Secrets and variables, Actions.

## Protecting main

The agent-based plan says to protect `main` so nothing merges unless the tests pass and you approve. GitHub's help page says protected branches in **private** repositories need a paid plan such as GitHub Pro; on the free plan they work only in public repositories. Check GitHub's [About protected branches](https://docs.github.com/repositories/configuring-branches-and-merges-in-your-repository/defining-the-mergeability-of-pull-requests/about-protected-branches) page and its prices before you decide.

- **With GitHub Pro:** Settings, Branches, add a rule for `main`: require a pull request before merging, and require the `tests` status check to pass.
- **Without it:** the same habits keep you safe. Claude never merges (it's in CLAUDE.md and the workflows can't merge), and you merge only when the Tests tick on the pull request is green and you've tested on your phone.

## Costs

From the agent-based plan (estimates, not quotes): runs on your Claude subscription come out of your plan's usage; on an API key, expect about US$50 to 150 a month at a solo builder's pace, plus GitHub Actions minutes beyond your plan's free allowance. Check GitHub's and Anthropic's pricing pages before relying on these.
