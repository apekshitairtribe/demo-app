# Test results: shared link fix + "Who are you?" screen, 12 Dec 2026

Third run today. Tested in Chrome at phone width (420px), on a throwaway test trip (Asha, Ravi) that was deleted afterwards.

**Result: 5 of 5 passed.**

| # | Check | Result | What I saw |
|---|---|---|---|
| 1 | Link with "Split expenses for…" stuck on the end | Pass | Link cleaned to just the trip code, and the trip opened |
| 2 | First visit to a trip on a phone | Pass | "Who are you?" screen with Asha and Ravi buttons, plus "Not on the list?" |
| 3 | Typing a name already on the trip ("asha") | Pass | "Asha is already on the trip. Tap your name above", nothing added |
| 4 | Adding yourself (Sahil) | Pass | "Welcome, Sahil"; trip shows 3 friends, S highlighted, "You're Sahil · Switch" |
| 5 | Switch | Pass | Back to the name list; picked Ravi, then "You're Ravi" |
