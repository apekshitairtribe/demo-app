# Acceptance checks — Split with friends

Each check: **When I do X, I should see Y.** All amounts are whole rupees.
The person who creates a trip is "You" on their phone, so their name shows as "You" in the app.

1. **New, empty trip.** When I create a trip "Goa" with friends Asha, Ravi, Meera (Asha first), I should see the trip home titled GOA, "3 friends · 0 bills", total spent ₹0, "No expenses yet", and an "Add first expense" button.

2. **Missing details.** When I open Add expense and tap Save without typing an amount, I should see "Enter an amount", and no expense is added.

3. **Adding an expense.** When I add "Hotel", ₹3,000, paid by Asha, split between all three, I should see Hotel · 3,000 · paid by You · ÷3 in the expense list, total spent ₹3,000 and ₹1,000 per head.

4. **The Goa check.** Trip "Goa", friends Asha, Ravi, Meera. Asha pays 3000 for the hotel and Ravi pays 600 for dinner, both split between all three. I should see: Meera pays Asha 1200, Ravi pays Asha 600.
   (On Asha's phone this reads "Meera → You 1,200" and "Ravi → You 600".)

5. **Balances add up.** When I look at the Goa balances after check 4, I should see Asha +1,800, Meera −1,200, Ravi −600. Together they make ₹0.

6. **Split between only some friends.** In a new trip "Pune" (Asha, Ravi, Meera), when Meera pays ₹900 for "Taxi" split between Meera and Asha only, I should see "₹450 each · 2 people" and Ravi marked "not in". After saving: Meera +450, Asha −450, Ravi square (0).

7. **The leftover rupee.** In "Pune", when Ravi pays ₹100 for "Chai" split between all three, I should see Ravi 34, Asha 33, Meera 33 (the payer takes the extra rupee). After saving, the balances are Meera +417, Asha −483, Ravi +66.

8. **Mark paid and undo.** On the Goa settle-up screen, when I tap "Mark paid" on Ravi → Asha, I should see that row turn green as "Settled" and "1 left". When I tap Undo, it goes back to pending with "2 left".
