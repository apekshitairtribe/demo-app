// Screens, forms and buttons for Split with friends.
// Screens: home (#/), new trip (#/new), trip home (#/trip/ID),
// add or edit expense (#/trip/ID/add, #/trip/ID/expense/EID), settle up (#/trip/ID/settle).

const app = document.getElementById("app");

// ---------- Small helpers ----------

const svg = (d) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square" aria-hidden="true">${d}</svg>`;
const ICON = {
  back: svg('<path d="M15 5l-7 7 7 7"/>'),
  close: svg('<path d="M5 5l14 14M19 5L5 19"/>'),
  share: svg('<path d="M7 17L17 7M8 7h9v9"/>'),
  plus: svg('<path d="M12 4v16M4 12h16"/>'),
  check: svg('<path d="M4 12l5 5L20 6"/>'),
};

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const num = (n) => n.toLocaleString("en-IN");
const rupees = (n) => "₹" + num(n);
const signed = (n) => (n > 0 ? "+" : n < 0 ? "−" : "") + num(Math.abs(n));
const sum = (arr) => arr.reduce((a, b) => a + b, 0);

function uid(len) {
  const chars = "abcdefghijkmnpqrstuvwxyz23456789";
  return Array.from(crypto.getRandomValues(new Uint8Array(len)), (b) => chars[b % chars.length]).join("");
}
function todayISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
const dayLabel = (iso) =>
  new Date(iso + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }).toUpperCase();
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

let toastTimer;
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 2200);
}

const bar = (html) => `<div class="bar"><div class="bar-inner">${html}</div></div>`;
const topbar = (left, title, right = "<span></span>") =>
  `<div class="topbar">${left}<div class="topbar-title">${esc(title)}</div>${right}</div>`;
const iconLink = (icon, href, label) =>
  `<button class="icon-btn" data-go="${href}" aria-label="${label}">${icon}</button>`;

// Names: "You" for the person using this phone.
const personName = (trip, id) => (trip.people.find((p) => p.id === id) || {}).name || "?";
const nameFor = (trip, id, me) => (id === me ? "You" : personName(trip, id));
function getMe(trip) {
  const me = DB.getMe(trip.id);
  return trip.people.some((p) => p.id === me) ? me : null;
}

// Check a new name: returns an error message, or "" if fine.
function checkName(name, existing) {
  if (!name) return "Type a name first";
  if (existing.some((n) => n.toLowerCase() === name.toLowerCase())) return `${name} is already on the trip`;
  return "";
}

function shareTrip(trip) {
  const url = location.href.split("#")[0] + "#/trip/" + trip.id;
  if (navigator.share) {
    // One message with the link last, so no words end up stuck after it.
    navigator.share({ title: trip.name, text: `Split expenses for ${trip.name}: ${url}` }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => toast("Link copied"), () => toast(url));
  } else {
    toast(url);
  }
}

// If loading or saving fails (no internet, store problem), say so plainly.
window.addEventListener("unhandledrejection", (e) => {
  toast(e.reason && e.reason.message ? e.reason.message : "Something went wrong. Please try again.");
});

// Any element with data-go="#/..." moves to that screen.
app.addEventListener("click", (e) => {
  const el = e.target.closest("[data-go]");
  if (el) {
    e.preventDefault();
    location.hash = el.dataset.go;
  }
});

// ---------- Router ----------

async function route() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  window.scrollTo(0, 0);
  if (parts[0] === "new") return CreateTrip();
  if (parts[0] === "trip" && parts[1]) {
    // Shared links sometimes arrive with extra words stuck on the end
    // ("…965e Split expenses for Goa"). Keep only the trip code.
    const code = (decodeURIComponent(parts[1]).match(/^[a-z0-9]+/) || [""])[0];
    if (code !== parts[1]) return location.replace("#/" + ["trip", code, ...parts.slice(2)].join("/"));
    // First visit to this trip on this phone: ask who you are before anything else.
    if (!DB.getMe(code)) return WhoAreYou(code);
    if (parts[2] === "add") return ExpenseForm(parts[1], null);
    if (parts[2] === "expense" && parts[3]) return ExpenseForm(parts[1], parts[3]);
    if (parts[2] === "settle") return SettleUp(parts[1]);
    return TripHome(parts[1]);
  }
  return Home();
}
window.addEventListener("hashchange", route);
route();

// ---------- Home: trips this phone has opened ----------

async function Home() {
  const trips = await DB.listTrips();
  const rows = trips
    .map((t) => {
      const total = sum(t.expenses.map((e) => e.amount));
      const meta = [t.dates, plural(t.people.length, "friend"), plural(t.expenses.length, "bill")].filter(Boolean).join(" · ");
      return `<button class="exp-row" data-go="#/trip/${t.id}">
        <div class="line-row"><span class="name">${esc(t.name)}</span><span class="leader"></span><span class="amount">${rupees(total)}</span></div>
        <div class="meta">${esc(meta)}</div>
      </button>`;
    })
    .join("");
  const empty = `<div class="empty">
      <h2 class="title">No trips yet</h2>
      <p class="body">Create a trip, add the gang, and start splitting.</p>
    </div>`;
  app.innerHTML = `<div class="screen has-bar">
      ${topbar("<span></span>", "Split with friends")}
      <h1 class="display">Your trips</h1>
      <p class="meta sub">Trips opened on this phone</p>
      <hr class="tear">
      ${trips.length ? rows : empty}
    </div>
    ${bar(`<button class="btn-primary" data-go="#/new">${ICON.plus.replace("<svg", '<svg width="20" height="20"')} New trip</button>`)}`;
}

// ---------- New trip ----------

function CreateTrip() {
  const draft = { people: [] };
  app.innerHTML = `<div class="screen has-bar">
      ${topbar(iconLink(ICON.close, "#/", "Close"), "Split with friends")}
      <h1 class="display">New trip</h1>
      <p class="meta sub">Name it, add the gang, start splitting</p>
      <label class="label field-label" for="t-name">Trip name</label>
      <input id="t-name" class="input" placeholder="Goa Getaway" maxlength="40" autocomplete="off">
      <label class="label field-label" for="t-dates">Dates <span class="meta">· optional</span></label>
      <input id="t-dates" class="input" placeholder="26–30 Dec" maxlength="30" autocomplete="off">
      <hr class="tear">
      <div class="section-head"><span class="label">Friends</span><span class="meta" id="f-count"></span></div>
      <form class="add-row" id="f-form">
        <input id="f-name" class="input" maxlength="24" autocomplete="off" aria-label="Name">
        <button class="add-btn" aria-label="Add friend">${ICON.plus}</button>
      </form>
      <div id="f-list"></div>
      <p class="error" id="err"></p>
    </div>
    ${bar(`<button class="btn-primary" id="create">Create trip →</button>`)}`;

  const nameInput = document.getElementById("f-name");
  const err = document.getElementById("err");
  app.querySelector(".screen").addEventListener("input", () => (err.textContent = ""));

  function drawPeople() {
    document.getElementById("f-count").textContent = draft.people.length ? `${draft.people.length} on this trip` : "";
    nameInput.placeholder = draft.people.length ? "Friend's name" : "Your name first";
    document.getElementById("f-list").innerHTML = draft.people
      .map(
        (n, i) => `<div class="person-row">
          <span class="avatar small ${i === 0 ? "me" : ""}">${esc(n[0])}</span>
          <span class="pname">${i === 0 ? `You · <span>${esc(n)}</span>` : esc(n)}</span>
          <button class="remove" data-remove="${i}" aria-label="Remove ${esc(n)}">${ICON.close}</button>
        </div>`
      )
      .join("");
  }

  function addPending() {
    const name = nameInput.value.trim();
    const problem = checkName(name, draft.people);
    if (problem) return problem;
    draft.people.push(name);
    nameInput.value = "";
    drawPeople();
    return "";
  }

  document.getElementById("f-form").addEventListener("submit", (e) => {
    e.preventDefault();
    err.textContent = addPending();
    nameInput.focus();
  });
  document.getElementById("f-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove]");
    if (!btn) return;
    draft.people.splice(Number(btn.dataset.remove), 1);
    drawPeople();
  });
  document.getElementById("create").addEventListener("click", async () => {
    if (nameInput.value.trim()) {
      const problem = addPending();
      if (problem) return (err.textContent = problem);
    }
    const name = document.getElementById("t-name").value.trim();
    if (!name) return (err.textContent = "Add a trip name");
    if (draft.people.length < 2) return (err.textContent = "Add yourself and at least one friend");
    const trip = {
      id: uid(22), // long random code: the link can't be guessed
      name,
      dates: document.getElementById("t-dates").value.trim(),
      createdAt: new Date().toISOString(),
      people: draft.people.map((n) => ({ id: uid(6), name: n })),
      expenses: [],
      payments: [],
    };
    await DB.createTrip(trip);
    DB.setMe(trip.id, trip.people[0].id);
    location.replace("#/trip/" + trip.id);
  });

  drawPeople();
}

// ---------- Who are you? (first visit to a trip on this phone) ----------

async function WhoAreYou(id) {
  const trip = await DB.getTrip(id);
  if (!trip) return NotFound();
  const meta = [trip.dates, plural(trip.people.length, "friend"), plural(trip.expenses.length, "bill")].filter(Boolean).join(" · ");
  app.innerHTML = `<div class="screen">
      ${topbar(iconLink(ICON.back, "#/", "Your trips"), "Split with friends")}
      <h1 class="display">${esc(trip.name)}</h1>
      <p class="meta sub">${esc(meta)}</p>
      <hr class="tear">
      <div class="section-head"><span class="label">Who are you?</span></div>
      <p class="body">Tap your name so the app can show what you owe and what you're owed.</p>
      <div class="chips" style="margin-top:16px">
        ${trip.people.map((p) => `<button class="chip" data-me="${p.id}">${esc(p.name)}</button>`).join("")}
      </div>
      <hr class="tear">
      <div class="section-head"><span class="label">Not on the list?</span></div>
      <form class="add-row" id="me-form">
        <input id="me-name" class="input" placeholder="Your name" maxlength="24" autocomplete="off" aria-label="Your name">
        <button class="add-btn" aria-label="Add me to the trip">${ICON.plus}</button>
      </form>
      <p class="error" id="err"></p>
    </div>`;

  app.querySelectorAll("[data-me]").forEach((btn) => {
    btn.onclick = () => {
      DB.setMe(trip.id, btn.dataset.me);
      route();
    };
  });
  document.getElementById("me-form").onsubmit = async (e) => {
    e.preventDefault();
    const name = document.getElementById("me-name").value.trim();
    const problem = checkName(name, trip.people.map((p) => p.name));
    if (problem) return (document.getElementById("err").textContent = problem.replace("already on the trip", "already on the trip. Tap your name above"));
    const person = { id: uid(6), name };
    await DB.addPerson(trip.id, person);
    DB.setMe(trip.id, person.id);
    toast(`Welcome, ${name}`);
    route();
  };
}

// ---------- Trip not found ----------

function NotFound() {
  app.innerHTML = `<div class="screen has-bar">
      ${topbar(iconLink(ICON.back, "#/", "Back"), "Split with friends")}
      <h1 class="display">Trip not found</h1>
      <hr class="tear">
      <p class="body">We couldn't find this trip. Check the link is complete, or ask the friend who shared it to send it again.</p>
    </div>
    ${bar(`<button class="btn-primary" data-go="#/">Go to your trips</button>`)}`;
}

// ---------- Trip home ----------

let keepAddOpen = false;

async function TripHome(id) {
  const trip = await DB.getTrip(id);
  if (!trip) return NotFound();
  const me = getMe(trip);
  const bal = Splitter.balances(trip);
  const total = sum(trip.expenses.map((e) => e.amount));
  const hasBills = trip.expenses.length > 0;
  const meta = [trip.dates, plural(trip.people.length, "friend"), plural(trip.expenses.length, "bill")].filter(Boolean).join(" · ");

  const youLine = me
    ? `<p class="meta">You're ${esc(personName(trip, me))} · <button class="link" id="switch-me">Switch</button></p>`
    : "";

  const friends = `
    <div class="avatars">
      ${trip.people.map((p) => `<span class="avatar ${p.id === me ? "me" : ""}" title="${esc(p.name)}">${esc(p.name[0])}</span>`).join("")}
      <button class="avatar add" id="show-add" aria-label="Add a friend">${ICON.plus.replace("<svg", '<svg width="18" height="18"')}</button>
    </div>
    <form class="add-row ${keepAddOpen ? "" : "hidden"}" id="f-form" style="margin-top:16px">
      <input id="f-name" class="input" placeholder="Friend's name" maxlength="24" autocomplete="off" aria-label="Friend's name">
      <button class="add-btn" aria-label="Add friend">${ICON.plus}</button>
    </form>
    <p class="error" id="err"></p>`;

  const totalRow = `<div class="total-row"><span class="label">Total spent</span><span class="amount-l">${rupees(total)}</span></div>`;

  let body, buttons;
  if (!hasBills) {
    body = `${totalRow}
      <div class="label" style="margin-top:16px">On this trip</div>
      ${friends}
      <hr class="tear">
      <div class="empty">
        <div class="receipt">
          <div class="meta">— No bills yet —</div>
          <div class="r-line"><span class="bar1" style="width:70px"></span><span class="dots"></span><span class="bar2"></span></div>
          <div class="r-line"><span class="bar1" style="width:92px"></span><span class="dots"></span><span class="bar2"></span></div>
          <div class="r-line"><span class="bar1" style="width:56px"></span><span class="dots"></span><span class="bar2"></span></div>
        </div>
        <h2 class="title">No expenses yet</h2>
        <p class="body">Add the first bill (fuel, stay, chai) and everyone's balance updates as you go.</p>
      </div>`;
    buttons = `<button class="btn-secondary" id="invite">Invite friends</button>
      <button class="btn-primary" data-go="#/trip/${id}/add">${ICON.plus.replace("<svg", '<svg width="20" height="20"')} Add first expense</button>`;
  } else {
    const perHead = Math.round(total / trip.people.length);
    let meCard = "";
    if (me) {
      const b = bal[me];
      meCard =
        b < 0 ? `<div class="stat alert"><span>You owe</span><b>${rupees(-b)}</b></div>`
        : b > 0 ? `<div class="stat"><span>You get</span><b class="pos">${rupees(b)}</b></div>`
        : `<div class="stat"><span>All square</span><b>₹0</b></div>`;
    }
    const balRows = [...trip.people]
      .sort((a, b) => Math.abs(bal[b.id]) - Math.abs(bal[a.id]))
      .map((p) => {
        const b = bal[p.id], isMe = p.id === me;
        const word = b > 0 ? (isMe ? "get" : "gets") : b < 0 ? (isMe ? "owe" : "owes") : "square";
        // Your own row is highlighted: red only when you owe, green when you get money back.
        const rowClass = !isMe ? "" : b < 0 ? "me" : b > 0 ? "me me-pos" : "me me-zero";
        return `<div class="bal-row ${rowClass}">
          <span class="who">${esc(isMe ? "You" : p.name)}<span class="word">${word}</span></span>
          <span class="amount ${b > 0 ? "pos" : ""}">${signed(b)}</span>
        </div>`;
      })
      .join("");
    const expRows = [...trip.expenses]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map(
        (e) => `<button class="exp-row" data-go="#/trip/${id}/expense/${e.id}">
          <div class="line-row"><span class="name">${esc(e.what)}</span><span class="leader"></span><span class="amount">${num(e.amount)}</span></div>
          <div class="meta">${dayLabel(e.date)} · Paid by ${esc(nameFor(trip, e.paidBy, me))} · ÷${e.splitBetween.length}</div>
        </button>`
      )
      .join("");
    body = `${totalRow}
      <div class="stats ${me ? "" : "one"}"><div class="stat"><span>Per head</span><b>${rupees(perHead)}</b></div>${meCard}</div>
      <hr class="tear">
      <div class="section-head"><span class="label">Balances</span><a class="link" href="#/trip/${id}/settle">Settle up →</a></div>
      ${balRows}
      <hr class="tear">
      <div class="section-head"><span class="label">Expenses</span><span class="meta">Newest first</span></div>
      ${expRows}
      <hr class="tear">
      <div class="section-head"><span class="label">Friends</span><span class="meta">${trip.people.length} on this trip</span></div>
      ${friends}`;
    buttons = `<button class="btn-primary" data-go="#/trip/${id}/add">${ICON.plus.replace("<svg", '<svg width="20" height="20"')} Add expense</button>`;
  }

  app.innerHTML = `<div class="screen ${hasBills ? "has-bar" : "has-bar-2"}">
      ${topbar(iconLink(ICON.back, "#/", "Your trips"), "Split with friends", `<button class="icon-btn" id="share" aria-label="Share trip link">${ICON.share}</button>`)}
      <h1 class="display">${esc(trip.name)}</h1>
      <p class="meta sub">${esc(meta)}</p>
      ${youLine}
      <hr class="tear">
      ${body}
    </div>
    ${bar(buttons)}`;

  // Buttons on this screen
  document.getElementById("share").onclick = () => shareTrip(trip);
  const invite = document.getElementById("invite");
  if (invite) invite.onclick = () => shareTrip(trip);

  const switchMe = document.getElementById("switch-me");
  if (switchMe) switchMe.onclick = () => WhoAreYou(id);

  const form = document.getElementById("f-form");
  const input = document.getElementById("f-name");
  document.getElementById("show-add").onclick = () => {
    form.classList.remove("hidden");
    input.focus();
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const name = input.value.trim();
    const problem = checkName(name, trip.people.map((p) => p.name));
    if (problem) return (document.getElementById("err").textContent = problem);
    await DB.addPerson(id, { id: uid(6), name });
    keepAddOpen = true;
    await TripHome(id);
    keepAddOpen = false;
    document.getElementById("f-name").focus();
    toast(`${name} added`);
  };
}

// ---------- Add or edit an expense ----------

async function ExpenseForm(id, eid) {
  const trip = await DB.getTrip(id);
  if (!trip) return NotFound();
  const me = getMe(trip);
  const existing = eid ? trip.expenses.find((e) => e.id === eid) : null;
  if (eid && !existing) return location.replace("#/trip/" + id);

  const form = existing
    ? { amount: existing.amount, what: existing.what, paidBy: existing.paidBy, split: new Set(existing.splitBetween) }
    : { amount: 0, what: "", paidBy: me || trip.people[0].id, split: new Set(trip.people.map((p) => p.id)) };

  app.innerHTML = `<div class="screen ${existing ? "has-bar-2" : "has-bar"}">
      ${topbar(iconLink(ICON.close, "#/trip/" + id, "Close"), `${existing ? "Edit" : "Add"} expense · ${trip.name}`)}
      <label class="label field-label" for="amt" style="margin-top:0">Amount</label>
      <div class="amount-box"><span class="rupee">₹</span>
        <input id="amt" inputmode="numeric" placeholder="0" autocomplete="off" value="${form.amount ? num(form.amount) : ""}" aria-label="Amount in rupees">
      </div>
      <label class="label field-label" for="what">What for</label>
      <input id="what" class="input" placeholder="Beach shack dinner" maxlength="40" autocomplete="off" value="${esc(form.what)}">
      <div class="label field-label">Who paid</div>
      <div class="chips" id="paid"></div>
      <hr class="tear">
      <div class="section-head"><span class="label">Split between</span><span class="meta" id="each"></span></div>
      ${trip.people
        .map(
          (p) => `<label class="check-row" data-row="${p.id}">
            <input type="checkbox" data-split="${p.id}" ${form.split.has(p.id) ? "checked" : ""}>
            <span class="who">${esc(nameFor(trip, p.id, me))}</span>
            <span class="leader"></span>
            <span class="amount" data-share="${p.id}"></span>
          </label>`
        )
        .join("")}
      <p class="error" id="err"></p>
    </div>
    ${bar(`${existing ? `<button class="btn-secondary danger" id="del">Delete expense</button>` : ""}
      <button class="btn-primary" id="save">Save</button>`)}`;

  const amt = document.getElementById("amt");
  const err = document.getElementById("err");
  // Any change clears an old error message.
  app.querySelector(".screen").addEventListener("input", () => (err.textContent = ""));
  app.querySelector(".screen").addEventListener("click", (e) => {
    if (e.target.closest("[data-paid], [data-split]")) err.textContent = "";
  });

  function drawPaid() {
    document.getElementById("paid").innerHTML = trip.people
      .map((p) => {
        const on = p.id === form.paidBy;
        return `<button class="chip ${on ? "on" : ""}" data-paid="${p.id}" aria-pressed="${on}">${on ? ICON.check : ""}${esc(nameFor(trip, p.id, me))}</button>`;
      })
      .join("");
  }

  function update() {
    const ids = trip.people.map((p) => p.id).filter((pid) => form.split.has(pid));
    const shares = Splitter.shares(form.amount, ids, form.paidBy);
    trip.people.forEach((p) => {
      const inSplit = form.split.has(p.id);
      app.querySelector(`[data-row="${p.id}"]`).classList.toggle("off", !inSplit);
      app.querySelector(`[data-share="${p.id}"]`).textContent = inSplit ? num(shares[p.id] || 0) : "not in";
    });
    const n = ids.length;
    document.getElementById("each").textContent = n
      ? `${form.amount % n ? "~" : ""}${rupees(Math.floor(form.amount / n))} each · ${plural(n, "person").replace("persons", "people")}`
      : "Nobody yet";
    document.getElementById("save").textContent = form.amount ? `Save ${rupees(form.amount)}` : "Save";
  }

  amt.addEventListener("input", () => {
    const digits = amt.value.replace(/\D/g, "").slice(0, 8);
    form.amount = parseInt(digits, 10) || 0;
    amt.value = form.amount ? num(form.amount) : "";
    update();
  });
  document.getElementById("paid").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-paid]");
    if (!chip) return;
    form.paidBy = chip.dataset.paid;
    drawPaid();
    update();
  });
  app.querySelectorAll("[data-split]").forEach((box) =>
    box.addEventListener("change", () => {
      box.checked ? form.split.add(box.dataset.split) : form.split.delete(box.dataset.split);
      update();
    })
  );

  document.getElementById("save").addEventListener("click", async () => {
    const what = document.getElementById("what").value.trim();
    if (!form.amount) return (err.textContent = "Enter an amount");
    if (!what) return (err.textContent = "Say what it was for");
    if (!form.split.size) return (err.textContent = "Pick who it's split between");
    const splitBetween = trip.people.map((p) => p.id).filter((pid) => form.split.has(pid));
    if (existing) {
      await DB.updateExpense(id, { id: existing.id, amount: form.amount, what, paidBy: form.paidBy, splitBetween });
    } else {
      await DB.addExpense(id, { id: uid(8), what, amount: form.amount, paidBy: form.paidBy, splitBetween, date: todayISO() });
    }
    location.replace("#/trip/" + id);
    toast(existing ? "Expense updated" : "Expense saved");
  });

  // Delete needs two taps, so a wrong tap can't remove a bill.
  const del = document.getElementById("del");
  if (del) {
    let armed = false;
    del.addEventListener("click", async () => {
      if (!armed) {
        armed = true;
        del.textContent = "Tap again to delete";
        return;
      }
      await DB.deleteExpense(id, eid);
      location.replace("#/trip/" + id);
      toast("Expense deleted");
    });
  }

  drawPaid();
  update();
  if (!existing) amt.focus();
}

// ---------- Settle up ----------

async function SettleUp(id) {
  const trip = await DB.getTrip(id);
  if (!trip) return NotFound();
  const me = getMe(trip);
  const transfers = Splitter.settle(Splitter.balances(trip));
  const payments = trip.payments || [];
  const n = (pid) => nameFor(trip, pid, me);

  let subtitle;
  if (!trip.expenses.length) subtitle = "Nothing to settle yet";
  else if (!transfers.length) subtitle = payments.length ? `All settled · ${plural(payments.length, "payment")} made` : "Everyone is square";
  else subtitle = `${plural(payments.length + transfers.length, "payment")} clear the trip · ${transfers.length} left`;

  // The card about you
  let card = "";
  const mine = me ? transfers.filter((t) => t.from === me) : [];
  const owedToMe = me ? transfers.filter((t) => t.to === me) : [];
  if (me && trip.expenses.length) {
    const myShare = sum(trip.expenses.map((e) => Splitter.shares(e.amount, e.splitBetween, e.paidBy)[me] || 0));
    const myPaid = sum(trip.expenses.filter((e) => e.paidBy === me).map((e) => e.amount));
    const touched = payments.some((p) => p.from === me || p.to === me);
    if (mine.length) {
      const to = mine.length === 1 ? n(mine[0].to) : plural(mine.length, "person").replace("persons", "people");
      card = `<div class="pay-card">
        <div class="label">You pay ${esc(to)}</div>
        <div class="amount-l">${rupees(sum(mine.map((t) => t.amount)))}</div>
        <div class="meta">${touched ? "After payments already made" : `Your share ${rupees(myShare)} − you paid ${rupees(myPaid)}`}</div>
      </div>`;
    } else if (owedToMe.length) {
      card = `<div class="pay-card plain">
        <div class="label">You get back</div>
        <div class="amount-l pos">${rupees(sum(owedToMe.map((t) => t.amount)))}</div>
        <div class="meta">${touched ? "After payments already made" : `You paid ${rupees(myPaid)} − your share ${rupees(myShare)}`}</div>
      </div>`;
    } else {
      card = `<div class="pay-card plain">
        <div class="label">You're all square</div>
        <div class="amount-l">₹0</div>
        <div class="meta">Nothing to pay or collect</div>
      </div>`;
    }
  }

  const pending = transfers
    .map(
      (t, i) => `<div class="settle-row">
        <div class="line-row"><span class="name">${esc(n(t.from))} → ${esc(n(t.to))}</span><span class="leader"></span><span class="amount">${num(t.amount)}</span></div>
        <div class="status"><span class="meta">Pending</span><button class="link" data-pay="${i}">Mark paid →</button></div>
      </div>`
    )
    .join("");
  const done = [...payments]
    .reverse()
    .map(
      (p) => `<div class="settle-row done">
        <div class="line-row"><span class="name">${esc(n(p.from))} → ${esc(n(p.to))}</span><span class="leader"></span><span class="amount">${num(p.amount)}</span></div>
        <div class="status"><span class="label ok">${ICON.check.replace("<svg", '<svg width="16" height="16"')} Settled · ${dayLabel(p.date)}</span><button class="link undo" data-undo="${p.id}">Undo</button></div>
      </div>`
    )
    .join("");

  const myTotal = sum(mine.map((t) => t.amount));
  app.innerHTML = `<div class="screen has-bar">
      ${topbar(iconLink(ICON.back, "#/trip/" + id, "Back to trip"), trip.name)}
      <h1 class="display">Settle up</h1>
      <p class="meta sub">${esc(subtitle)}</p>
      ${card}
      <hr class="tear">
      <div class="section-head"><span class="label">Who pays whom</span></div>
      ${pending || done ? pending + done : `<p class="body">Add expenses to see who pays whom.</p>`}
    </div>
    ${bar(
      mine.length
        ? `<button class="btn-primary" id="paid-all">I've paid ${rupees(myTotal)}</button>`
        : `<button class="btn-primary" data-go="#/trip/${id}">← Back to trip</button>`
    )}`;

  async function record(list) {
    await DB.addPayments(id, list.map((t) => ({ id: uid(8), from: t.from, to: t.to, amount: t.amount, date: todayISO() })));
    await SettleUp(id);
    toast("Marked as paid");
  }
  app.querySelectorAll("[data-pay]").forEach((btn) => (btn.onclick = () => record([transfers[Number(btn.dataset.pay)]])));
  app.querySelectorAll("[data-undo]").forEach(
    (btn) =>
      (btn.onclick = async () => {
        await DB.deletePayment(id, btn.dataset.undo);
        await SettleUp(id);
        toast("Payment undone");
      })
  );
  const paidAll = document.getElementById("paid-all");
  if (paidAll) paidAll.onclick = () => record(mine);
}
