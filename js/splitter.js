// The maths: equal splits in whole rupees, balances, and the simplest "who pays whom".

const Splitter = {
  // Split a whole-rupee amount equally. Leftover rupees go to the payer
  // (if they are in the split), then to the others in list order.
  shares(amount, ids, payerId) {
    const result = {};
    if (!ids.length) return result;
    const base = Math.floor(amount / ids.length);
    let leftover = amount - base * ids.length;
    ids.forEach((id) => (result[id] = base));
    const order = ids.includes(payerId)
      ? [payerId, ...ids.filter((id) => id !== payerId)]
      : ids;
    for (let i = 0; leftover > 0; i++, leftover--) result[order[i]] += 1;
    return result;
  },

  // Each person's balance: + means they get money back, - means they owe.
  balances(trip) {
    const bal = {};
    trip.people.forEach((p) => (bal[p.id] = 0));
    trip.expenses.forEach((e) => {
      bal[e.paidBy] += e.amount;
      const s = Splitter.shares(e.amount, e.splitBetween, e.paidBy);
      Object.keys(s).forEach((id) => (bal[id] -= s[id]));
    });
    (trip.payments || []).forEach((p) => {
      bal[p.from] += p.amount;
      bal[p.to] -= p.amount;
    });
    return bal;
  },

  // Fewest payments: repeatedly match whoever owes the most
  // with whoever is owed the most.
  settle(balances) {
    const owe = [], get = [];
    Object.keys(balances).forEach((id) => {
      if (balances[id] < 0) owe.push({ id, amt: -balances[id] });
      if (balances[id] > 0) get.push({ id, amt: balances[id] });
    });
    const transfers = [];
    while (owe.length && get.length) {
      owe.sort((a, b) => b.amt - a.amt);
      get.sort((a, b) => b.amt - a.amt);
      const d = owe[0], c = get[0];
      const amt = Math.min(d.amt, c.amt);
      transfers.push({ from: d.id, to: c.id, amount: amt });
      d.amt -= amt;
      c.amt -= amt;
      if (!d.amt) owe.shift();
      if (!c.amt) get.shift();
    }
    return transfers;
  },
};

if (typeof module !== "undefined") module.exports = Splitter;
