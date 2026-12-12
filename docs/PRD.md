# Split with friends — PRD

## 1. Problem statement
On group trips, one person pays for the cab, another for dinner, a third for the hotel. By the end, nobody knows who owes whom. People try to work it out in WhatsApp threads and spreadsheets, which leads to mistakes, awkward reminders and too many payments. Existing apps make everyone sign up first, so half the group never joins.

## 2. Target users
Groups of 3–10 friends in India on a short trip (a weekend to two weeks) who share costs in rupees and settle up through UPI.

## 3. User personas
- **Riya, the organiser (28):** books things and pays up front. Wants to log costs fast and get her money back without chasing people.
- **Arjun, the casual friend (26):** pays now and then. Won't install an app or create an account. Just wants to know "how much do I owe, and to whom?"
- **Meera, the careful one (31):** wants to check that every expense is fair and correctly split before she pays.

## 4. User journey
1. Riya opens the app, types the trip name ("Goa 2026") and taps **Create trip**.
2. She gets a unique link and shares it on the group's WhatsApp.
3. She adds the friends' names: Riya, Arjun, Meera, Kabir.
4. During the trip, anyone opens the link and taps **Add expense**: "Dinner", paid by Arjun, ₹2,400, split between all four.
5. Everyone can see the list of expenses and each person's balance (+ gets back, − owes).
6. At the end, the **Settle up** section shows the shortest list of payments, for example "Meera pays Arjun ₹600". They pay by UPI.

## 5. Key pain points
- Doing the maths by hand is slow, and it's easy to get wrong.
- Sign-ups and app installs stop friends from joining.
- Settling up turns into many small, messy payments.
- Nobody can see one shared, trusted record of who paid what.
- Most tools are clunky on a phone, which is the device everyone has on a trip.

## 6. Success metrics
- **Time to first expense:** under 60 seconds from opening the app.
- **Activation:** 70% of created trips have 3+ people and 3+ expenses.
- **Group participation:** in 50% of trips, 2 or more different people add expenses.
- **Settle-up efficiency:** the number of payments suggested is at most (number of people − 1).
- **Accuracy:** zero balance errors. All balances always add up to ₹0.

## 7. MVP scope
**In:** create a trip, a shareable link, add friends, add expenses split equally, balances, a settle-up list, delete a wrong expense, and a layout built for phones first.
**Out:** login, unequal or percentage splits, multiple currencies, receipts or photos, in-app payments, notifications, offline mode.

## 8. Assumptions
- Friends trust each other. Anyone with the link can add or delete, and that's acceptable.
- Everyone has internet access while using the app.
- All amounts are in rupees. Paise are rounded fairly so totals always match.
- A trip has at most about 20 people and a few hundred expenses.
- The link is secret enough. It is long and random, so nobody can guess it.
- Friends' names are unique within a trip.

## 9. Features
| Must-have (MVP) | Nice-to-have (later) |
|---|---|
| Create a trip with a name and get a unique link | Edit an existing expense |
| Copy or share the link (phone share sheet) | Unequal or percentage splits |
| Add friends by name | "Pay via UPI" button with the amount pre-filled |
| Add an expense: what it was for, who paid, amount (₹), split between whom (equal) | Expense categories and a spending summary |
| Expense list, newest first | Mark a settlement as paid |
| Each person's balance | Export to WhatsApp text or CSV |
| Simplest "who pays whom" list | Live updates without refreshing |
| Delete an expense | Multiple currencies |
| Works well on phones (large tap targets, one column) | Remove or rename a friend |

---

## Appendix: Build approach

### Folder structure
```
demo-app/
├── index.html          the one page: all screens
├── README.md           how to set up and run it
├── css/styles.css      phone-first styling
├── js/app.js           screens, forms, button handling
├── js/db.js            saving trips (browser now, Supabase later)
├── js/splitter.js      the maths: balances + who-pays-whom
├── js/config.js        later: the Supabase project address and public key
├── docs/               PRD.md and ACCEPTANCE.md
├── design/             design exports
└── tests/              dated test results + screenshots/
```
Each file has one job, so it's easy to find and change things. The maths sits in its own file so it can be tested on its own.

### Step-by-step build plan
1. **Set up the online store.** Create a free Supabase project with 3 tables: trips, people, expenses.
2. **Page skeleton.** Build `index.html` with two screens: "Create a trip" and "Trip view" (friends, add expense, expenses, balances, settle up).
3. **Phone-first styling.** One column, big buttons, readable ₹ amounts, tested at phone width.
4. **The maths (`splitter.js`).** Equal split with fair rounding of paise, balances, then the simplest settle-up list. This uses a standard method: repeatedly match the person who owes the most with the person owed the most. Check it with sample trips.
5. **Create trip + link.** Create a trip, generate a random link (`…/index.html#trip=abc123`), and add Copy and Share buttons.
6. **Friends.** Add friends to a trip and show them.
7. **Expenses.** Add-expense form (what, paid by, amount, split between, with everyone ticked by default), the expense list and delete.
8. **Balances and settle up.** Connect the maths to the page and recalculate after every change.
9. **Polish.** Empty states ("No expenses yet"), error messages (blank amount, nobody selected) and a refresh button.
10. **Put it online.** Host it free (for example on Netlify or GitHub Pages) so the link works for friends.
