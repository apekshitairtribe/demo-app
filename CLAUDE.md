# Working with me

- I'm a product manager learning to build small web apps with AI. I'm not a developer: semi-technical, so lean non-technical.
- Explain everything in plain English. Avoid jargon; if a technical term is unavoidable, explain it in one short line.
- Ask me about the product and its users (what should happen, for whom), not about technology.
- Make sensible technical choices yourself, and tell me in one line what you chose and why.
- Keep answers short.

# Project: Split with friends

A phone-friendly web app for group trips: create a trip, share the link, add friends and expenses (split equally), see balances and the simplest "who pays whom". No login. Details in docs/PRD.md.

## Folder structure (keep it)
- Top level: `index.html` (the page), `CLAUDE.md`, `README.md` (how to run).
- `css/`: styles (`styles.css`).
- `js/`: `app.js` (screens), `splitter.js` (the maths), `db.js` (saving), `config.js` later (store address).
- `docs/`: `PRD.md`, `ACCEPTANCE.md` (the checks the app must pass).
- `design/`: design exports, unchanged; `design/claude/` is the one we build.
- `tests/`: dated test results (`results-YYYY-MM-DD.md`); screenshots in `tests/screenshots/`.

## Rules
- Keep it simple: plain HTML, CSS and JavaScript files that open in a browser. Nothing extra to install, no frameworks, no build step.
- Never put passwords or secret keys in any file.
- Amounts are whole rupees, no paise.
- All screens follow design/claude/DESIGN.md and match the screens in design/claude/.
- Every test run gets a new dated results file in tests/; never overwrite old ones.
