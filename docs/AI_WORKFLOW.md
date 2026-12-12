# Split with friends: how it was built with AI

Split with friends is a phone-first web app for group trips: create a trip, share the link, add friends and bills, and see who pays whom. No login needed. I'm a product manager, not a developer. I built it in one day (12 Dec 2026) by directing AI tools, making the product calls myself and checking the results. It's live at https://demo-app-tau-teal.vercel.app.

*Earlier steps (PRD, designs, first build) are reconstructed from the project files and git history. Later steps come from the build conversation itself.*

## 1. AI tools used

| Tool | What it was for |
|---|---|
| Claude Code (in VS Code) | Wrote the PRD, built the app, set up the online store, tested, fixed bugs, saved to GitHub |
| Claude Code skill `write-prd` | Turned the app idea into `docs/PRD.md` with a fixed set of sections |
| Google Stitch | Made a first set of screen designs ("Chalk & Coral"), kept in `design/stitch/` |
| Claude Design | Made the design I picked ("Till Receipt"), kept in `design/claude/` |
| Supabase connector | Let Claude Code look at, create and check the online database without me using the dashboard |
| Claude in Chrome | Clicked through the app at phone size to run the acceptance checks and test fixes |
| GitHub + Vercel | GitHub holds the code. Vercel puts the site online by itself every time new code reaches GitHub |

## 2. The key prompts

**1. Write the PRD** *(reconstructed)*
The product idea, given to the `write-prd` skill.
→ Produced `docs/PRD.md`: problem, users, personas (Riya, Arjun, Meera), journey, success metrics, MVP scope, and a 10-step build plan.

**2. Design the screens** *(reconstructed)*
The PRD's screens, sent to two design tools.
→ Produced two complete design systems: Stitch's "Chalk & Coral" and Claude Design's "Till Receipt", with five screens each.

**3. Build it and test it against the checks** *(reconstructed)*
Build the app in plain files, matching `design/claude/`, and pass `docs/ACCEPTANCE.md`.
→ Produced the working app (`index.html`, `css/`, `js/`) saving to the phone only. Passed 8 of 8 checks after fixing two bugs that testing found. See `tests/results-2026-12-12.md`.

**4. Plan the online storage before touching anything**
> "Propose how the app's data should be stored online, in plain words. Which tables… the rules for who can see, add, change or delete what… A long random code in the link… is not real privacy: say this plainly… Don't create anything yet."

→ Produced a written plan: 4 tables (trips, people, expenses, payments), a "who can do what" table, and the safety checks the database enforces.

**5. Build the online store**
> "Yes, go ahead: create it… Tell me the cost before creating anything. Keep anything secret out of the app, and add a plain-words note to CLAUDE.md about what is safe to have in the page and why. Then tell me how to test it."

→ Produced a free Supabase project (₹0) in Mumbai, the tables and rules, and tests proving strangers can't list or change trips. The app now saves online, CLAUDE.md has a "what's safe in the page" note, and testing steps were given.

**6. Go live, on the host I already had**
> "Neither. It's already live on Vercel… Just save this version to GitHub with the note 'Save trips online'… Don't use the deploy skill or set up any other host."

→ Produced one saved version on GitHub. Vercel updated the live site about 20 seconds later.

**7. First real-user bug, plus a product gap**
> "I just tried sharing a trip link with someone else… it said 'Trip does not exist'… Don't you think when someone is getting here for the first time, they should first be asked 'Who are you?' and then there should be a flow for it?"

→ Produced a fix so links with words stuck on the end still open the trip. Also added a new "Who are you?" screen with "Not on the list? Add your name" and a "You're Sahil · Switch" line. It was tested in Chrome and pushed live.

**8. The leftover text in shared messages**
> "I'm still seeing this text at the end."

→ Produced a change to the shared message so it reads "Split expenses for Goa: <link>", with the link last.

## 3. What I changed or decided myself

- I set the working rules in `CLAUDE.md`: plain files only (nothing to install, no frameworks), whole rupees only, no secrets in any file, every screen matching the chosen design, and a new dated test file for every test run.
- I compared two design directions and picked Claude Design's "Till Receipt" over Stitch's "Chalk & Coral".
- I made the AI look before acting. First a read-only list of my Supabase account, then a written storage plan with "don't create anything yet", and only then the go-ahead.
- I insisted the privacy limit be written plainly: the link is the only key, and anyone it's forwarded to gets full access.
- I asked for the cost before anything was created, and for a plain-words safety note in CLAUDE.md.
- I stopped the AI when it started setting up a new host with my deploy skill. The app was already live on Vercel, so I told it to just save to GitHub.
- I tested with a real friend, which found a bug none of the earlier tests had caught.
- I made the product call that first-time visitors should be asked "Who are you?" before seeing the trip.
- I noticed the leftover "Split expenses for Goa" text and pushed for it to be fixed properly, not just worked around.
- I approved each step that published something (creating the store, saving to GitHub, going live) one at a time.

## 4. Key trade-offs

| Choice | What we gained | What we gave up |
|---|---|---|
| No login; the trip link is the key | Friends join in seconds with no sign-up | Real privacy. Anyone with the link can see and edit the trip, and access can't be taken back |
| Plain HTML, CSS and JavaScript, no framework | Nothing to install, easy to read and change, works by opening a file | Some conveniences frameworks give for bigger apps |
| Supabase free plan | Costs ₹0 | The project pauses after about a week without use and must be woken from the dashboard |
| Each action saves just one item | Two friends saving at once don't overwrite each other | More saving code than "save the whole trip" |
| The split is a list inside each bill, not its own table | Simpler store, fine for up to about 20 people | Harder to run detailed reports per person later |
| "Your trips" and "who you are" stay on each phone | No accounts needed | A new phone or a cleared browser forgets them. You need the link again |
| Refresh to see friends' changes | Simpler build | No live updates (listed in the PRD as "later") |

## 5. Technical concepts, in plain words

| Concept | What it means | Where it shows up here |
|---|---|---|
| PRD | A short document that says what to build, for whom and why, before any building starts. | `docs/PRD.md` |
| Design system | The fixed set of colours, fonts, spacing and building blocks every screen uses, like a brand style guide for an app. | `design/claude/DESIGN.md` ("Till Receipt": ink on paper, red only for "you owe") |
| Acceptance checks | A list of "when I do X, I should see Y" tests that decide whether the app is done. | `docs/ACCEPTANCE.md`; results in `tests/` |
| localStorage | A small notebook inside your browser where a website can keep notes. It stays on that one phone and nobody else can see it. | First version stored whole trips there. Now it only remembers your trip list and who you are (`js/db.js`) |
| Database table | Like a spreadsheet tab: one row per item, fixed columns. | Supabase tables: trips, people, expenses, payments |
| Database checks | Rules the database itself enforces, so bad data is refused even if the page has a bug. | Whole rupees only, no blank or repeated names, no strangers in a split |
| Row rules (row-level security) | Rules inside the database that decide which rows each request may see or change. | Each request only reaches the one trip whose code it sends, and nobody can list all trips |
| Public key vs secret key | The public key is like a shop's front door: anyone can reach it, and the rules decide what they can do. A secret key skips every rule, so it must never be in the page. | `js/config.js` holds only the public (publishable) key; the CLAUDE.md note explains why |
| Unguessable link | A trip's ID is 22 random characters, so nobody can find a trip by trying codes. It's not a password, though, because forwarding the link shares access. | `…/#/trip/pyb7pxcp…` links, made in `js/app.js` |
| Server request | The page sends a short message over the internet to the database ("give me trip X", "add this bill") and waits for the answer. | Every save and load in `js/db.js` |
| Share sheet | The phone's built-in "share to WhatsApp / Messages / Copy" menu, which a website can open. | The share button on the trip page (`shareTrip` in `js/app.js`) |
| Git commit | A saved snapshot of the whole project with a short note, so you can see what changed and go back. | Commits like "Save trips online" and "Ask who you are first; fix shared links" |
| Push to GitHub | Copying your saved snapshots to GitHub, an online home for code. | `github.com/apekshitairtribe/demo-app` |
| Deployment / hosting | Putting the app on a public web address so anyone can open it. Vercel watches GitHub and republishes on every push. | https://demo-app-tau-teal.vercel.app |
