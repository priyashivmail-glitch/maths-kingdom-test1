# Starter content

Syllabus and mental maths tricks as JSON (for code) and CSV (opens in Excel or Google Sheets). Each JSON file holds a list with one entry per row.

The app doesn't read these files yet. Use them in two ways:

1. **Now (weeks 2 to 5):** paste them into Claude when you check the app against the syllabus and write new questions (week 2, day 3).
2. **From week 6:** as the first entries in the AI hint tutor's syllabus store (RAG), one small entry per skill or trick, tagged with class, skill ID, language and board, as the agent-based plan describes.

| File | Rows | What's in it |
|---|---|---|
| `class3-syllabus` | 50 | Class 3 topics in 12 strands: id, topic, learning outcome, which boards and competitors teach it, what the app covers today, and the app's skill IDs where it has them |
| `class3-what-to-add` | 13 | Topics to add to the app, in priority order |
| `class3-maths-mela-chapters` | 14 | The 14 chapters of NCERT Maths Mela Class 3 (CBSE), what maths each has, and the app skill that covers it |
| `mental-maths-tricks` | 183 | Tricks for Classes 1 to 5: method, worked example, what a child needs first, a game format, whether it helps in Olympiad speed rounds (★) and whether the app plays it today (7 do) |

Class 3 tricks are the 48 checked ones from the Class 3 syllabus work (C3-01 to C3-48, with their check notes), plus 4 Class 4 tricks worth teaching in Class 3. The other classes come from "Mental maths tricks for Classes 1 to 5". Both source documents are in the kit's `plans` folder.

## Codes used

- Boards: MM = NCERT Maths Mela (CBSE), MMg = NCERT Math-Magic (older book), ICSE, DL = Delhi Directorate of Education, KA = Karnataka state board, IMO = SOF International Mathematics Olympiad.
- Competitors: CJ = Curious Junior, SL = SplashLearn, CM = Cuemath, VE = Vedantu, BH = Bhanzu, EX = Extramarks, BY = BYJU'S.

## Still to write (week 6, for the syllabus store)

The agent-based plan also puts these in the store, and they aren't written yet: worked examples and common mistakes for each skill, Hindi versions, and your own short summaries of each Maths Mela chapter. Write them with Claude and have an educator check them.

## Keep out

- Full NCERT textbook pages: they're copyrighted, unless you get permission.
- Any child's data.

## Open questions from the research (18 Dec 2026)

- Maths Mela chapter 10: sources disagree (length or division); the files use length. The NCERT book itself wasn't read.
- CISCE sets no Class 3 syllabus; ICSE rows come from school lists. The Karnataka copy is from 2019.
- Curious Junior's paid course pages weren't read.
