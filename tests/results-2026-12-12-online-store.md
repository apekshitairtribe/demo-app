# Test results: online store, 12 Dec 2026

Second run today, after switching saving from this browser to Supabase. Checked the store's rules directly and ran the app's own saving code against it. The full click-through of docs/ACCEPTANCE.md in a browser is still to do.

**Result: 13 of 13 passed.**

| # | Check | Result | What I saw |
|---|---|---|---|
| 1 | Create a trip and its friends | Pass | Saved; friends come back in the order added (Asha, Ravi, Meera) |
| 2 | Goa check through the store | Pass | Asha +1,800, Ravi −600, Meera −1,200; Meera → Asha 1,200, Ravi → Asha 600 |
| 3 | Edit an expense | Pass | Change saved |
| 4 | Mark paid, then Undo | Pass | Payment added, then removed |
| 5 | Delete an expense | Pass | Removed |
| 6 | "Your trips" list | Pass | Shows the trip this phone opened |
| 7 | Ask for all trips with no code | Pass | Nothing returned |
| 8 | Ask with a wrong code | Pass | Nothing returned |
| 9 | Add to someone else's trip | Pass | Refused |
| 10 | Delete a trip | Pass | Refused |
| 11 | Amount with paise (10.5) | Pass | Refused |
| 12 | Split includes a stranger | Pass | Refused |
| 13 | Same friend name twice ("asha") | Pass | Refused; app says "That name is already on this trip" |

Supabase security check: no warnings. Test data deleted afterwards.
