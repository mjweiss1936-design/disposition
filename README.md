# What's Your Disposition?

Practice presenting fictional ED and C/L psychiatry patients out loud: one-liner, disposition, then two attending pushback questions.

- `cases.js`: 22 cases, spoken model answers (`SAY`), 20 speed-drill stems, the 4-question method, Tennessee hold rules (`TN`) and a withdrawal guide (`WD`). Keep case ids stable, because saved progress uses them.
- `algos.js`: quick disposition algorithms. Questions go in order, and the first yes is the answer.
- `collateral.js`: patients with two possible phone calls, and a disposition before and after each.
- `prescreener.js`: 12 patients on when to say "1:1" and when to call the prescreener.
- `basics.js`: "Start here", 10 easy sets with 100 quick questions and 40 fill in the blanks.
- `reports.js`: 40 short reports in the same six-part order, for "Learn the report" (read, age and gender, puzzle, one word).
- `encounters.js`: the patient behind each report: history, comorbidities (one at first, four by the end), encounter, findings, assessment. Same order as `reports.js`.
- `job.js`: "On the job": sitter, psych or medical zone, discharge planning, and three questions from the ER attending.
- `learn.js`: the key words in each chart, and the multiple choice questions.
- `index.html`: the app. No build step.

For practice only. All patients are fictional. Hold rules are a study summary for Tennessee (state form MH-5542, Summer 2024, and Title 33), not legal advice.
