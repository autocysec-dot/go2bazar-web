/* GoBaz Admin: approve, verify or hide listings from your phone.
   Log in with a moderator account (or your superuser account). */
(() => {
  const pb = new PocketBase(window.GOBAZ_API);
  pb.autoCancellation(false);
  const $ = document.getElementById("app");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
  const waNum = (n) => { const d = String(n || "").replace(/\D/g, ""); return d.length === 10 ? "91" + d : d; };
  const when = (d) => new Date(String(d).replace(" ", "T")).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const KIND = { shop: "Shop", home: "Works from home", visit: "Comes to your home" };
  const CAT = { grocery: "Grocery", bakery: "Bakery", home_food: "Home food", pickles: "Pickles", catering: "Catering", tailoring: "Tailoring", mehendi: "Mehendi", beauty: "Beauty", other: "Other" };
  const DEAL = { rent: "Rent", buy: "For sale", plot: "Plot" };
  const ic = (p) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const I = {
    out: ic('<path d="M15 4h4v16h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>'),
    phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    chat: ic('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
    check: ic('<path d="m5 12 5 5L20 7"/>'), shield: ic('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>'),
    hide: ic('<path d="M3 3l18 18"/><path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-3 3.6M6.6 6.6C4.3 8.1 3 12 3 12s4 6 9 6a9 9 0 0 0 4.4-1.1"/>'),
    refresh: ic('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),
  };
  let tab = "pending", busy = false;

  function login(msg) {
    $.className = "";
    $.innerHTML = `<header class="top"><div class="row"><div class="tt"><span class="logo"><span class="g">Go</span><span class="b">Baz</span></span> <span class="adm">Admin</span></div></div></header>
      <main><div class="card" style="margin-top:20px"><h2 style="margin-top:0">Log in</h2>
      <p class="hint" style="margin:0 0 14px">Moderator or admin account only. Sellers log in in the normal GoBaz app.</p>
      ${msg ? `<div class="note err">${esc(msg)}</div>` : ""}
      <form onsubmit="ADM.login(event)"><label class="f">Email<input name="email" type="email" required autocomplete="username"></label>
      <label class="f">Password<input name="password" type="password" required autocomplete="current-password"></label>
      <button class="btn dark">Log in</button></form></div></main>`;
  }
  async function doLogin(ev) {
    ev.preventDefault(); const f = ev.target;
    try { await pb.collection("moderators").authWithPassword(f.email.value, f.password.value); }
    catch (_) {
      try { await pb.collection("_superusers").authWithPassword(f.email.value, f.password.value); }
      catch (e) { return login("Wrong email or password, or this account is not a moderator."); }
    }
    render();
  }

  async function render() {
    if (!pb.authStore.isValid) return login();
    const who = pb.authStore.record || {};
    $.className = "";
    $.innerHTML = head(who) + `<main class="loading">…</main>`;
    try {
      const [shops, props] = await Promise.all([
        pb.collection("shops").getFullList({ sort: "-created", expand: "owner" }),
        pb.collection("properties").getFullList({ sort: "-created" }),
      ]);
      const all = [...shops.map((s) => ({ ...s, _c: "shops" })), ...props.map((p) => ({ ...p, _c: "properties" }))]
        .sort((a, b) => (a.created < b.created ? 1 : -1));
      const count = (st) => all.filter((x) => (x.status || "pending") === st).length;
      const rows = all.filter((x) => (x.status || "pending") === tab);
      $.innerHTML = head(who) + `<main>
        <div class="stats">
          <button class="${tab === "pending" ? "on" : ""}" onclick="ADM.tab('pending')"><b>${count("pending")}</b>Waiting</button>
          <button class="${tab === "approved" ? "on" : ""}" onclick="ADM.tab('approved')"><b>${count("approved")}</b>Live</button>
          <button class="${tab === "hidden" ? "on" : ""}" onclick="ADM.tab('hidden')"><b>${count("hidden")}</b>Hidden</button>
        </div>
        ${rows.map(card).join("") || `<div class="empty">${tab === "pending" ? "Nothing waiting for approval. 🎉" : "Nothing here."}</div>`}
      </main>`;
    } catch (e) {
      if (e && e.status === 401) { pb.authStore.clear(); return login("Please log in again."); }
      $.innerHTML = head(who) + `<main><div class="note err">Could not load: ${esc(e.message || e)}</div></main>`;
    }
  }
  const head = (who) => `<header class="top"><div class="row"><div class="tt"><span class="logo"><span class="g">Go</span><span class="b">Baz</span></span> <span class="adm">Admin</span>
    <div class="sub">${esc(who.name || who.email || "")}</div></div>
    <button class="back" onclick="ADM.render()" aria-label="Refresh">${I.refresh}</button><button class="back" onclick="ADM.logout()" aria-label="Log out">${I.out}</button></div></header>`;

  function card(x) {
    const isShop = x._c === "shops";
    const title = isShop ? x.name : x.title;
    const owner = x.expand && x.expand.owner;
    const meta = isShop ? `${KIND[x.kind] || x.kind} · ${CAT[x.category] || x.category} · ${esc(x.area)}` : `${DEAL[x.deal] || x.deal} · ${esc(x.area)} · ${money(x.price)}${x.price_unit === "month" ? "/month" : ""}`;
    const img = isShop ? (x.photo ? pb.files.getURL(x, x.photo, { thumb: "400x300" }) : "") : (x.photos && x.photos[0] ? pb.files.getURL(x, x.photos[0], { thumb: "600x400" }) : "");
    const extra = isShop ? [x.tagline, x.about, x.delivery && "Delivers", x.pickup && "Pickup", x.comes_home && "Goes to customer's home", x.upi_id && "UPI: " + x.upi_id, x.fssai && "FSSAI: " + x.fssai].filter(Boolean)
      : [x.bedrooms && x.bedrooms + " BHK", x.size_sqft && x.size_sqft + " sq ft", x.about].filter(Boolean);
    const st = x.status || "pending";
    const btn = (label, icon, cls, status, verified) => `<button class="abtn ${cls}" onclick="ADM.set('${x._c}','${x.id}','${status}',${verified})">${icon}${label}</button>`;
    return `<div class="card">
      <div class="head">${img ? `<span class="av" style="width:56px;height:56px"><img src="${esc(img)}" alt=""></span>` : `<span class="av" style="width:56px;height:56px">${esc((title || "?").slice(0, 2).toUpperCase())}</span>`}
        <div style="flex:1;min-width:0"><div class="t">${esc(title)}</div><div class="m">${meta}</div>
        <div class="m">Added ${when(x.created)}${owner ? ` by ${esc(owner.name || "")}` : ""}${x.verified ? ' · <b style="color:var(--green)">✓ verified</b>' : ""}</div></div>
        <span class="bd ${isShop ? "" : "o"}">${isShop ? "Seller" : "Property"}</span></div>
      ${extra.length ? `<div class="m" style="margin-top:8px;white-space:pre-line">${extra.map(esc).join("\n")}</div>` : ""}
      ${isShop ? `<details style="margin-top:8px" ontoggle="ADM.items(this,'${x.id}')"><summary class="m" style="cursor:pointer;font-weight:600">Price list</summary><div class="m">…</div></details>` : ""}
      <div class="contact"><a class="chip" href="tel:+${esc(waNum(x.whatsapp))}">${I.phone}Call ${esc(x.whatsapp)}</a>
        <a class="chip" href="https://wa.me/${esc(waNum(x.whatsapp))}" target="_blank" rel="noopener">${I.chat}WhatsApp</a></div>
      <div class="actions">
        ${st !== "approved" ? btn("Approve", I.check, "go", "approved", x.verified) : ""}
        ${st !== "approved" ? btn("Approve + verified", I.shield, "go2", "approved", true) : ""}
        ${st === "approved" ? btn(x.verified ? "Remove ✓" : "Mark verified", I.shield, "", "approved", !x.verified) : ""}
        ${st !== "hidden" ? btn("Hide", I.hide, "no", "hidden", x.verified) : ""}
      </div></div>`;
  }

  window.ADM = {
    login: doLogin, render,
    tab: (t) => { tab = t; render(); },
    logout: () => { pb.authStore.clear(); login(); },
    set: async (c, id, status, verified) => {
      if (busy) return; busy = true;
      try { await pb.collection(c).update(id, { status, verified }); toast(status === "approved" ? "Live in GoBaz" : status === "hidden" ? "Hidden" : "Saved"); await render(); }
      catch (e) { toast("Failed: " + (e.message || e), true); }
      busy = false;
    },
    items: async (el, shopId) => {
      if (!el.open || el.dataset.loaded) return; el.dataset.loaded = 1;
      try {
        const its = await pb.collection("items").getFullList({ filter: pb.filter("shop={:id}", { id: shopId }), sort: "sort,name" });
        el.querySelector("div").innerHTML = its.map((i) => `${esc(i.name)}: ${money(i.price)}${i.unit ? " / " + esc(i.unit) : ""}`).join("<br>") || "No prices yet.";
      } catch (e) { el.querySelector("div").textContent = "Could not load."; }
    },
  };
  function toast(msg, err) {
    const n = document.createElement("div"); n.className = "toast" + (err ? " err" : ""); n.textContent = msg; document.body.appendChild(n);
    setTimeout(() => n.remove(), 2200);
  }
  render();
})();
