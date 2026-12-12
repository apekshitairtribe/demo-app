// Saving and loading trips in the shared online store (Supabase).
// Every request carries the trip's secret code (header "x-trip-code");
// the store only shows or changes rows of the trip with that code.
// Two small things stay on this phone only: the list of trips this
// phone has opened, and which person "you" are in each trip.

const DB = {
  // ---- talking to the store ----
  async _req(path, tripCode, { method = "GET", body } = {}) {
    let res;
    try {
      res = await fetch(`${CONFIG.supabaseUrl}/rest/v1/${path}`, {
        method,
        headers: {
          apikey: CONFIG.publishableKey,
          "x-trip-code": tripCode,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      throw new Error("Couldn't reach the server. Check your internet and try again.");
    }
    if (!res.ok) {
      const info = await res.json().catch(() => ({}));
      console.error("[db]", res.status, info);
      throw new Error(info.code === "23505" ? "That name is already on this trip" : "Couldn't save. Please try again.");
    }
    return method === "GET" ? res.json() : null;
  },

  // ---- trips this phone has opened ----
  _known() {
    try { return JSON.parse(localStorage.getItem("swf:trips")) || []; } catch { return []; }
  },
  _remember(code) {
    const list = DB._known();
    if (!list.includes(code)) localStorage.setItem("swf:trips", JSON.stringify([...list, code]));
  },
  _forget(code) {
    localStorage.setItem("swf:trips", JSON.stringify(DB._known().filter((c) => c !== code)));
  },

  // Store rows -> the shape the screens use.
  _toTrip(row) {
    const byTime = (a, b) => a.created_at.localeCompare(b.created_at);
    return {
      id: row.code,
      name: row.name,
      dates: row.dates,
      createdAt: row.created_at,
      people: row.people.sort(byTime).map((p) => ({ id: p.id, name: p.name })),
      expenses: row.expenses.map((e) => ({
        id: e.id, what: e.what, amount: e.amount, paidBy: e.paid_by,
        splitBetween: e.split_between, date: e.date, createdAt: e.created_at,
      })),
      payments: row.payments.sort(byTime).map((p) => ({
        id: p.id, from: p.from_person, to: p.to_person, amount: p.amount, date: p.date,
      })),
    };
  },

  // ---- reading ----
  async getTrip(code) {
    const rows = await DB._req(
      `trips?code=eq.${encodeURIComponent(code)}&select=*,people(*),expenses(*),payments(*)`, code);
    if (!rows.length) return null;
    DB._remember(code);
    return DB._toTrip(rows[0]);
  },

  async listTrips() {
    const trips = await Promise.all(DB._known().map((c) => DB.getTrip(c).catch(() => undefined)));
    DB._known().forEach((c, i) => trips[i] === null && DB._forget(c)); // gone from the store
    return trips.filter(Boolean).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  // ---- writing (one small change at a time) ----
  async createTrip(trip) {
    await DB._req("trips", trip.id, { method: "POST", body: { code: trip.id, name: trip.name, dates: trip.dates } });
    await DB._req("people", trip.id, {
      method: "POST",
      body: trip.people.map((p) => ({ trip_code: trip.id, id: p.id, name: p.name })),
    });
    DB._remember(trip.id);
  },

  addPerson(code, person) {
    return DB._req("people", code, { method: "POST", body: { trip_code: code, id: person.id, name: person.name } });
  },

  addExpense(code, e) {
    return DB._req("expenses", code, {
      method: "POST",
      body: { trip_code: code, id: e.id, what: e.what, amount: e.amount, paid_by: e.paidBy, split_between: e.splitBetween, date: e.date },
    });
  },

  updateExpense(code, e) {
    return DB._req(`expenses?trip_code=eq.${code}&id=eq.${e.id}`, code, {
      method: "PATCH",
      body: { what: e.what, amount: e.amount, paid_by: e.paidBy, split_between: e.splitBetween },
    });
  },

  deleteExpense(code, id) {
    return DB._req(`expenses?trip_code=eq.${code}&id=eq.${id}`, code, { method: "DELETE" });
  },

  addPayments(code, list) {
    return DB._req("payments", code, {
      method: "POST",
      body: list.map((p) => ({ trip_code: code, id: p.id, from_person: p.from, to_person: p.to, amount: p.amount, date: p.date })),
    });
  },

  deletePayment(code, id) {
    return DB._req(`payments?trip_code=eq.${code}&id=eq.${id}`, code, { method: "DELETE" });
  },

  // ---- which person "you" are on this phone, per trip ----
  getMe(tripId) {
    return localStorage.getItem("swf:me:" + tripId);
  },
  setMe(tripId, personId) {
    localStorage.setItem("swf:me:" + tripId, personId);
  },
};
