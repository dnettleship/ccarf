# CCAR-F Study Site: Claude Certified Architect, Foundations

A static HTML study site for Anthropic's **Claude Certified Architect – Foundations** exam (CCAR-F).

**Open [`index.html`](index.html) in a browser.** You can also serve the folder with any static host, such as GitHub Pages; the `.nojekyll` file is already in place.

## What's inside

| Page | What it is |
|---|---|
| `index.html` | Exam overview, domains, diagrams |
| `study-plan.html` | 4-week plan (2- and 8-week variants), with tick-boxes that remember your progress |
| `domains/*.html` | Notes for each of the five domains, with diagrams |
| `practice/` | 246 questions (a diagnostic plus 3 sets per domain) with **instant feedback**: why each option is right or wrong, an explanation, and links to the official docs, Anthropic engineering articles, cookbook examples and the matching notes section |
| `practice/mock.html` | Timed 60-question mock exam, weighted like the real one and grouped by domain (all D1, then D2, and so on), with feedback after you submit |
| `flashcards.html` | Flip cards (also in `flashcards/cards.csv` for Anki) |
| `progress.html` | Scores per set and domain, every completed practice attempt, mock history, notes, optional sync, export and import |
| `cheat-sheet.html`, `labs.html`, `resources.html` | Last-minute review, hands-on labs and reading list |

Progress is saved in your browser's localStorage. If you turn on **sync** on the Progress page, it is also kept in a secret GitHub Gist in your account (using a token with only the `gist` scope that you paste in), so it follows you between devices. Without sync, nothing is sent anywhere.

## Editing

- Questions live in `practice/data/<set>.js`. Each question has `stem`, `options`, `answer` (0-based indexes), `explain`, `fb` (feedback for each option), `links` (keys from `assets/links.js`) and `see` (a link to the notes section).
- Keep the options a similar length, so the answer can't be guessed by picking the longest one. `python3 tools/answer_bias.py --strict` checks this: it fails if the correct option is the longest in more than 30% of questions, or is clearly longer than the others anywhere. Run `--dump <set> --fb` to review a set.
- Shared styles and behaviour are in `assets/`.

> Practice questions are original and written to match the published domains. They are not real exam items. Exam facts come from community guides, so check them against Anthropic's official exam guide.
