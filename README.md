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

## Now (version 1)
Trips are saved in this browser only (localStorage). The share link works on the same phone; sharing between phones comes when the online store (Supabase) is added.
