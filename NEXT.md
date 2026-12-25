# NEXT
Claude reads this at the start of each day and updates it at the end. Keep it under 15 lines.
## Where we are (checked 25 Dec 2026)
- Verified: project tour (week 1, day 6); laddoo question with pictures, Hindi and tests (day 7), commit 7b6bed8, merged to main; staff screens hidden by STAFF_SCREENS in src/features.js (week 2, day 2) and the Pip blocked-message privacy fix with tests (tests/pip.js), both not committed yet; all tests pass.
- Not verified: week 1 days 1 to 5 lessons, Netlify link, laddoo and hidden-screens tests on a real phone, whether the GitHub workflows are switched on (the kit says not yet).
## This week's three changes (week 2)
1. Hide the tutor, teacher and safety screens behind one on/off switch (day 2): built, waiting for Max's phone test.
2. Add 10 Class 3 questions for one skill; Max solves each one first (day 3).
3. Add tests for the answer checker and 20 questions (day 6).
## Security: still open, fix before real families use the app
- Wellbeing alerts and safety notes stay on the device: nobody is told, so parents must open the dashboard; claude.ai version: Ask Pip's AI is on by default without verified parent consent (fix first), and deleting a child offline can leave a cloud copy.
- Pip's privacy filter looks for patterns, so an unusual name or place can still pass; it also wrongly blocks 4-digit sums like 1234 + 5678 as a phone number. Parent PIN is saved as readable text; the page loads fonts from Google; the test tool (jsdom) has 2 high warnings, not in the app.
## First step next
- Max tests day 2 on a phone, then says commit. Next: week 2, day 3 (10 Class 3 questions).
