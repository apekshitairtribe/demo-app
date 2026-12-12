# Till Receipt — design system v1 (Split with friends)

Written down from `design-system.png` (Claude Design export).

**Idea:** ink on paper, like a shop receipt. Square corners, dashed lines between sections, dotted lines leading from a name to its amount, and every number in a typewriter-style (mono) font. **Red means one thing: what you owe or must act on.**

## 01 · Colours
| Name | Hex | Used for |
|---|---|---|
| Paper | `#FAFAF7` | Screen background |
| Field | `#FFFFFF` | Inputs and cards |
| Ink | `#111111` | Text, borders, primary button |
| Ink soft | `#555555` | Meta lines, hints, placeholders |
| Leader | `#999999` | Dotted leaders, off states. Never text |
| Red | `#C81E3A` | You owe, links, button bar, errors |
| Red tint | `#F7DDE2` | Highlights your own row |
| Red deep | `#9E1530` | Red text on red tint |
| Green | `#15703A` | Gets back, settled, saved |
| Green tint | `#DDF0E3` | Settled rows |

Owes and gets back always carry a sign (− / +) or a word, never colour alone. All text pairs pass 4.5:1 contrast on Paper.

## 02 · Type
Space Grotesk (SG) for words. JetBrains Mono for numbers and labels.

| Role | Font · size/line height · weight | Example |
|---|---|---|
| Display | SG 36/36 · 700 · CAPS | GOA GETAWAY |
| Title | SG 24/29 · 700 | No expenses yet |
| Input | SG 18/24 · 500 | Beach shack dinner |
| Row | SG 17/22 · 600 | Petrol |
| Body | SG 16/24 · 500 | Add the first bill to start. |
| Amount L | Mono 34/40 · 800 | ₹36,000 |
| Amount | Mono 16/20 · 700 | 4,100 |
| Button | Mono 17 · 800 · letter spacing +1 | ADD EXPENSE |
| Label | Mono 13/16 · 700 · letter spacing +1.5 | BALANCES |
| Meta | Mono 12/16 · 400 | 29 DEC · PAID BY DEV |

## 03 · Spacing (4-pt steps)
4 icon to text · 8 label to field, chip gap · 12 rule to content, list gap · 16 between fields · 20 screen edge · 32 between sections.

## 04 · Corners and lines
- Radius **0** on everything: buttons, fields, cards, avatars. **No shadows.**
- 2px solid: borders of controls and cards.
- 2px dashed: section rule (the "receipt tear").
- 2px dotted: leader from name to amount.

## 05 · Tap sizes (px tall)
Primary button 64 · Input 56, amount input 88 · Secondary button 52 · Chip, icon button, list row 44 minimum.

## 06 · Components
- **Primary button:** ink fill, white label, 6px red bar along the bottom. One per screen, pinned 22px from the bottom. Example: "+ ADD EXPENSE".
- **Secondary button:** 2px ink outline ("MARK PAID"). **Disabled:** Leader grey. **Icon button:** 44px square (back arrow).
- **Text link:** red label with arrow ("SETTLE UP →"), padded to 44px tall.
- **Inputs:** mono uppercase label above ("TRIP NAME"), white field with 2px ink border. **Focused:** red bar along the bottom. **Amount input:** big mono number with ₹ ("₹ 4,100").
- **Chips** (who it's split between): selected = ink fill + tick, white text. Unselected = outline. 44px tall, wrap with 8px gap.
- **Stat card:** 2px ink outline, label left, mono amount right ("PER HEAD ₹7,200").
- **Alert card:** red fill, white text, only for what you owe ("YOU OWE ₹4,700").
- **Expense row:** name, dotted leader, mono amount; meta line below ("29 DEC · PAID BY DEV · ÷5").
- **Balance row:** 44px tall. Name in caps + word (gets / owes), signed amount on the right: green "+16,800", ink "−5,400". **Your own row** is tinted Red tint, with text in Red deep ("YOU owe −4,700").
