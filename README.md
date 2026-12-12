# Split with friends

A phone-friendly web app to split group trip expenses. See docs/PRD.md for the product, docs/ACCEPTANCE.md for the checks it must pass, and design/claude/ for the look.

## Run it
In this folder, run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

## Folders
- `css/` styles · `js/` JavaScript · `docs/` PRD and acceptance checks · `design/` design exports · `tests/` dated test results and screenshots

## Where trips are saved
Trips are saved online in Supabase, so anyone with a trip's link sees the same trip on their own phone. The page only holds the store's public address and publishable key (`js/config.js`). There are no secrets in this folder. See "What's safe to have in the page" in CLAUDE.md.

The list of "Your trips" and "which person is you" stay on each phone.
