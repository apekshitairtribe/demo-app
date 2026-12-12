# Working with me

- I'm a product manager learning to build small web apps with AI. I'm not a developer: semi-technical, so lean non-technical.
- Explain everything in plain English. Avoid jargon; if a technical term is unavoidable, explain it in one short line.
- Ask me about the product and its users (what should happen, for whom), not about technology.
- Make sensible technical choices yourself, and tell me in one line what you chose and why.
- Keep answers short.

# Project: Split with friends

A phone-friendly web app for group trips: create a trip, share the link, add friends and expenses (split equally), see balances and the simplest "who pays whom". No login. Details in docs/PRD.md.

**Live:** https://demo-app-tau-teal.vercel.app (Vercel). It updates by itself whenever changes are pushed to `main` on GitHub. No other host or deploy step needed.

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

## What's safe to have in the page (online store)
- Trips are saved in Supabase (project "split-with-friends", Mumbai, free plan). `js/config.js` holds its address and its **publishable key**.
- Both are meant to be public. Anyone can open the page and see them, and that's fine. A publishable key is like a shop's front door: anyone can walk up to it, but the store's own rules decide what they can do once inside.
- The rules (set in Supabase, not in the page): a request only sees or changes the one trip whose code it sends. Nobody can list all trips. Trips and friends can't be deleted. Bad data (paise, blank names, strangers in a split) is refused.
- **Never** put the `service_role` / secret key, the database password, or any other secret in any file here. Those skip every rule. If one is ever pasted into a file, tell me straight away so it can be replaced in Supabase.
- The trip link is the only key. It's long and random, so it can't be guessed, but anyone it's forwarded to gets full access to that trip. This isn't real privacy, so don't store anything sensitive in a trip.
