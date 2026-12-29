/* GoBaz Admin: approve, verify or hide listings from your phone.
   Log in with a moderator account (or your superuser account). */
(() => {
  // Admin keeps its own login, separate from the GoBaz app (same website, different saved session).
  const AuthStore = new PocketBase(window.GOBAZ_API).authStore.constructor;
  const pb = new PocketBase(window.GOBAZ_API, new AuthStore("gobaz_admin_auth"));
  pb.autoCancellation(false);
  const isTeam = () => { const r = pb.authStore.record; return !!(pb.authStore.isValid && r && (r.collectionName === "moderators" || r.collectionName === "_superusers")); };
  const $ = document.getElementById("app");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
  const waNum = (n) => { const d = String(n || "").replace(/\D/g, ""); return d.length === 10 ? "91" + d : d; };
  const when = (d) => new Date(String(d).replace(" ", "T")).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const KIND = { shop: "Shop", home: "Works from home", visit: "Comes to your home" };
  const CAT = { general: "General store", electrical: "Electricals", restaurant: "Restaurant & pizza", cakes: "Cakes & bakery", salon: "Salon & parlour", repairs: "Repairs", cook: "Cooks & helpers", grocery: "Grocery", bakery: "Bakery", home_food: "Home food", pickles: "Pickles", catering: "Catering", tailoring: "Tailoring", mehendi: "Mehendi", beauty: "Beauty", other: "Other" };
  const DEAL = { rent: "Rent", buy: "For sale", plot: "Plot" };
  const ic = (p) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const I = {
    out: ic('<path d="M15 4h4v16h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>'),
    phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    chat: ic('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
    check: ic('<path d="m5 12 5 5L20 7"/>'), shield: ic('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>'),
    hide: ic('<path d="M3 3l18 18"/><path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-3 3.6M6.6 6.6C4.3 8.1 3 12 3 12s4 6 9 6a9 9 0 0 0 4.4-1.1"/>'),
    back: ic('<path d="M15 18l-6-6 6-6"/>'),
    list: ic('<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>'),
    plus: ic('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>'),
    key: ic('<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3M16 7l3 3M14 9l2 2"/>'),
    home: ic('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),
    qr: ic('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><path d="M14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z"/>'),
    refresh: ic('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),
  };
  let tab = "pending", busy = false;

  function login(msg) {
    $.className = "adminlogin";
    $.innerHTML = `<main class="al">
      <div class="albrand"><span class="logo"><span class="g">Go</span><span class="b">Baz</span></span><span class="adm">ADMIN</span></div>
      <h1>Team login</h1><p class="alsub">For the GoBaz team only: approve listings, add shops, reset PINs.</p>
      ${msg ? `<div class="note err">${esc(msg)}</div>` : ""}
      <form class="card" onsubmit="ADM.login(event)">
        <label class="f">Moderator email<input name="email" type="email" required autocomplete="username" inputmode="email"></label>
        <label class="f">Password<input name="password" type="password" required autocomplete="current-password"></label>
        <button class="btn dark">Log in to Admin</button></form>
      <a class="alapp" href="../app/#/me">Shop owner or customer? <b>Open the GoBaz app ›</b></a>
    </main>`;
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
    if (!isTeam()) { pb.authStore.clear(); return login(); }
    const who = pb.authStore.record || {};
    if (tab === "add" || tab === "pin") { $.className = ""; $.innerHTML = head(who) + `<main>${tab === "add" ? addForm() : pinForm()}</main>` + bnav(); scrollTo(0, 0); return; }
    $.className = "";
    $.innerHTML = head(who) + `<main class="loading">…</main>` + bnav();
    try {
      const [shops, props] = await Promise.all([
        pb.collection("shops").getFullList({ sort: "-created", expand: "owner" }),
        pb.collection("properties").getFullList({ sort: "-created" }),
      ]);
      const all = [...shops.map((s) => ({ ...s, _c: "shops" })), ...props.map((p) => ({ ...p, _c: "properties" }))]
        .sort((a, b) => (a.created < b.created ? 1 : -1));
      const count = (st) => all.filter((x) => (x.status || "pending") === st).length;
      const rows = all.filter((x) => (x.status || "pending") === tab);
      const liveSamples = all.filter((x) => x.sample && x.status === "approved");
      $.innerHTML = head(who) + `<main>
        <div class="stats">
          <button class="${tab === "pending" ? "on" : ""}" onclick="ADM.tab('pending')"><b>${count("pending")}</b>Waiting</button>
          <button class="${tab === "approved" ? "on" : ""}" onclick="ADM.tab('approved')"><b>${count("approved")}</b>Live</button>
          <button class="${tab === "hidden" ? "on" : ""}" onclick="ADM.tab('hidden')"><b>${count("hidden")}</b>Hidden</button>
        </div>
        ${tools()}
        ${liveSamples.length ? `<div class="note" style="display:flex;gap:10px;align-items:center;justify-content:space-between"><span><b>${liveSamples.length} sample listings are live.</b> Hide them before you announce GoBaz.</span><button class="abtn no" onclick="ADM.hideSamples()">Hide all samples</button></div>` : ""}
        ${rows.map(card).join("") || `<div class="empty">${tab === "pending" ? "Nothing waiting for approval. 🎉" : "Nothing here."}</div>`}
      </main>` + bnav();
    } catch (e) {
      if (e && e.status === 401) { pb.authStore.clear(); return login("Please log in again."); }
      $.innerHTML = head(who) + `<main><div class="note err">Could not load: ${esc(e.message || e)}</div></main>` + bnav();
    }
  }
  const TITLES = { add: "Add a shop for someone", pin: "Reset a PIN" };
  const head = (who) => {
    const tool = tab === "add" || tab === "pin";
    return `<header class="top"><div class="row">
      ${tool ? `<button class="back" onclick="ADM.tab('pending')" aria-label="Back">${I.back}</button>` : ""}
      <div class="tt"><div class="ttl">${tool ? `<span class="pg">${TITLES[tab]}</span>` : `<a href="#" onclick="ADM.tab('pending');return false" class="logo"><span class="g">Go</span><span class="b">Baz</span></a><span class="adm">ADMIN</span>`}</div>
        <div class="sub">${esc(who.name || who.email || "")}</div></div>
      <button class="back" onclick="ADM.render()" aria-label="Refresh">${I.refresh}</button><button class="back" onclick="ADM.logout()" aria-label="Log out">${I.out}</button></div></header>`;
  };
  const bnav = () => `<nav class="bottom" aria-label="Admin menu">
      <button class="${tab !== "add" && tab !== "pin" ? "on" : ""}" onclick="ADM.tab('pending')">${I.list}<span>Listings</span></button>
      <button class="${tab === "add" ? "on" : ""}" onclick="ADM.tab('add')">${I.plus}<span>Add shop</span></button>
      <button class="${tab === "pin" ? "on" : ""}" onclick="ADM.tab('pin')">${I.key}<span>Reset PIN</span></button>
      <button onclick="location.href='../app/'">${I.home}<span>GoBaz app</span></button></nav>`;

  const isMod = () => pb.authStore.record && pb.authStore.record.collectionName === "moderators";
  const tools = () => "";
  const mobileOf = (v) => { let p = String(v || "").replace(/\D/g, ""); if (p.length === 12 && p.startsWith("91")) p = p.slice(2); if (p.length === 11 && p[0] === "0") p = p.slice(1); return p; };
  const newPin = () => { const a = new Uint32Array(1); crypto.getRandomValues(a); return String(a[0] % 1000000).padStart(6, "0"); };
  const pinBox = (name, phone, pin, isNew, shopId) => {
    const msg = (isNew ? `Namaskara ${name}, your business is now on GoBaz.\n` : `Namaskara ${name}, here is your new GoBaz PIN.\n`) +
      `Log in at https://go2bazar.in/app/#/me\nMobile: ${phone}\nPIN: ${pin}\nPlease keep this PIN private.` + (isNew ? `\nHow GoBaz uses your details: https://go2bazar.in/privacy.html` : "");
    return `<div class="card pinok"><div class="m">${isNew ? "Listing created and live." : "New PIN for"} <b>${esc(name)}</b> · ${esc(phone)}</div>
      <div class="pinbig">${esc(pin)}</div><p class="hint">Send it only to this number. It is shown once and not saved.</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><a class="abtn go2" href="https://wa.me/91${esc(phone)}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${I.chat}Send PIN on WhatsApp</a>
      ${shopId ? `<a class="abtn" href="poster.html?type=shop&id=${esc(shopId)}" target="_blank" rel="noopener">${I.qr}Print poster</a>` : ""}</div></div>`;
  };
  function pinForm() {
    return `<div class="card">
      <p class="hint" style="margin:0 0 12px">When a seller forgets their PIN. GoBaz makes a new 6-digit PIN that you send to them on WhatsApp.</p>
      ${isMod() ? `<form onsubmit="ADM.resetPin(event)"><label class="f">Seller's mobile number<input name="phone" inputmode="tel" required placeholder="98xxxxxxxx"></label>
      <button class="btn dark">Make new PIN</button></form><div id="pinout"></div>` : `<div class="note">Log in with a moderator account to reset PINs.</div>`}</div>`;
  }
  const opts = (o) => Object.entries(o).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("");
  function addForm() {
    const day = (d) => `<label class="chk"><input type="checkbox" name="days" value="${d}" checked>${d[0].toUpperCase() + d.slice(1)}</label>`;
    return `<div class="card">
      <p class="hint" style="margin:0 0 12px">For sellers who sent their details on WhatsApp. This makes their GoBaz account (mobile + new PIN), creates the listing and puts it live.</p>
      <form onsubmit="ADM.addShop(event)" id="addf">
      <label class="f">Owner's name *<input name="owner" required maxlength="60"></label>
      <label class="f">Owner's mobile (WhatsApp) *<input name="phone" inputmode="tel" required placeholder="98xxxxxxxx"></label>
      <label class="f">Business name *<input name="name" required maxlength="100"></label>
      <label class="f">Category *<select name="category" required><option value="">Choose…</option>${opts({ grocery: "Grocery / kirana", general: "General store", electrical: "Electricals", restaurant: "Restaurant & pizza", cakes: "Cakes & bakery", home_food: "Home food", pickles: "Pickles", catering: "Catering", salon: "Salon & parlour", beauty: "Beauty at home", mehendi: "Mehendi", repairs: "Electrician, plumber & repairs", tailoring: "Tailoring", cook: "Cooks & helpers", other: "Other" })}</select></label>
      <label class="f">How they work<select name="kind">${opts(KIND)}</select></label>
      <label class="f">Area in Vijayapura *<input name="area" required maxlength="60"></label>
      <div class="row2"><label class="f">Opens<input name="open_time" type="time" value="09:00"></label><label class="f">Closes<input name="close_time" type="time" value="21:00"></label></div>
      <div class="f">Days open<div class="dayrow">${["mon", "tue", "wed", "thu", "fri", "sat", "sun"].map(day).join("")}</div></div>
      <label class="f">Prices<select name="price_type" onchange="document.getElementById('pf').style.display=this.value==='from'?'':'none'"><option value="list">Price list (below)</option><option value="from">Starting price</option><option value="request">Price on request</option></select></label>
      <label class="f" id="pf" style="display:none">Starting price<input name="price_from" placeholder="₹200"></label>
      <label class="f">Price list <small>(one per line: Name - price - unit)</small><textarea name="items" rows="4" placeholder="Sona masoori rice - 62 - kg&#10;Toor dal - 140 - kg"></textarea></label>
      <label class="chk"><input type="checkbox" name="delivery">Home delivery</label> <label class="chk"><input type="checkbox" name="pickup" checked>Pickup</label>
      <label class="f">About<textarea name="about" rows="2" maxlength="500"></textarea></label>
      <label class="f">Photo<input name="photo" type="file" accept="image/*"></label>
      <label class="chk" style="align-items:flex-start;margin:6px 0 12px"><input type="checkbox" name="consent" required style="margin-top:3px"><span>The owner is 18 or older and agreed on WhatsApp that GoBaz may use their name, mobile number and these details to list them (<a href="../privacy.html#consent" target="_blank">Privacy notice</a>).</span></label>
      <button class="btn dark" id="addbtn">Create and put live</button></form><div id="addout"></div></div>`;
  }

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
    const pk = (label, icon, cls, status, verified) => `<button class="ab ${cls}" onclick="ADM.set('${x._c}','${x.id}','${status}',${verified})">${icon}<span>${label}</span></button>`;
    return `<div class="card lc">
      <div class="lch">${img ? `<span class="lcav"><img src="${esc(img)}" alt=""></span>` : `<span class="lcav">${esc((title || "?").slice(0, 2).toUpperCase())}</span>`}
        <div class="lct"><div class="t">${esc(title)}</div><div class="m">${meta}</div>
          <div class="lcb"><span class="bd ${isShop ? "" : "o"}">${isShop ? "Seller" : "Property"}</span>${x.sample ? '<span class="bd sample">Sample</span>' : ""}${x.verified ? '<span class="bd">✓ Verified</span>' : ""}</div></div></div>
      <details class="lcd" ${isShop ? `ontoggle="ADM.items(this,'${x.id}')"` : ""}><summary>Details${isShop ? " & price list" : ""}</summary>
        <div class="m">Added ${when(x.created)}${owner ? ` by ${esc(owner.name || "")}` : ""}${x.whatsapp ? ` · WhatsApp ${esc(x.whatsapp)}` : ""}</div>
        ${extra.length ? `<div class="m" style="margin-top:6px;white-space:pre-line">${extra.map(esc).join("\n")}</div>` : ""}
        ${isShop ? `<div class="m pl">…</div>` : ""}</details>
      <div class="g2">
        <a class="ab" href="tel:+${esc(waNum(x.whatsapp))}">${I.phone}<span>Call</span></a>
        <a class="ab" href="https://wa.me/${esc(waNum(x.whatsapp))}" target="_blank" rel="noopener">${I.chat}<span>WhatsApp</span></a>
        ${st !== "approved" ? pk("Approve", I.check, "go", "approved", x.verified) + pk("Approve + ✓", I.shield, "go2", "approved", true) : ""}
        ${st === "approved" ? `<a class="ab go2" href="poster.html?type=${isShop ? "shop" : "property"}&id=${esc(x.id)}" target="_blank" rel="noopener">${I.qr}<span>Poster</span></a>` + pk(x.verified ? "Remove ✓" : "Verify", I.shield, "", "approved", !x.verified) : ""}
        ${st !== "hidden" ? pk("Hide", I.hide, "no wide", "hidden", x.verified) : ""}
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
    hideSamples: async () => {
      if (busy || !confirm("Hide all sample listings? You can show them again from the Hidden tab.")) return; busy = true;
      let n = 0;
      for (const c of ["shops", "properties"]) {
        const list = await pb.collection(c).getFullList({ filter: "sample=true && status='approved'" });
        for (const x of list) { try { await pb.collection(c).update(x.id, { status: "hidden", verified: x.verified }); n++; } catch (e) {} }
      }
      busy = false; toast(n + " sample listings hidden"); render();
    },
    resetPin: async (ev) => {
      ev.preventDefault(); const phone = mobileOf(ev.target.phone.value); const out = document.getElementById("pinout");
      if (!/^[6-9][0-9]{9}$/.test(phone)) return toast("Enter a 10-digit mobile number", true);
      try { const r = await pb.send("/api/collections/users/gobaz-reset-pin", { method: "POST", body: { phone } }); out.innerHTML = pinBox(r.name || "", r.phone, r.pin, false); ev.target.reset(); }
      catch (e) { toast((e.response && e.response.message) || e.message || "Failed", true); }
    },
    addShop: async (ev) => {
      ev.preventDefault(); if (busy) return; const f = ev.target; const phone = mobileOf(f.phone.value);
      if (!/^[6-9][0-9]{9}$/.test(phone)) return toast("Enter a 10-digit mobile number", true);
      if (!f.category.value) return toast("Choose a category", true);
      busy = true; const btn = document.getElementById("addbtn"); btn.disabled = true; btn.textContent = "Creating…";
      const pin = newPin(); const owner = new PocketBase(window.GOBAZ_API, new (pb.authStore.constructor)("gobaz_assist_tmp")); owner.autoCancellation(false);
      try {
        try { await owner.collection("users").create({ name: f.owner.value.trim(), phone, password: pin, passwordConfirm: pin, lang: "kn", consent: true, consent_via: "whatsapp" }); }
        catch (e) { const d = e.response && e.response.data; if (d && d.phone && d.phone.code === "validation_not_unique") throw new Error("This mobile number already has a GoBaz account. Ask the owner to log in, or use Reset a PIN."); throw e; }
        await owner.collection("users").authWithPassword(phone, pin);
        const fd = new FormData();
        for (const n of ["name", "category", "kind", "area", "open_time", "close_time", "price_type", "about"]) fd.append(n, f[n].value.trim());
        if (f.price_type.value === "from") fd.append("price_from", f.price_from.value.trim());
        fd.append("whatsapp", "91" + phone); fd.append("comes_home", f.kind.value === "visit" ? "true" : "false");
        fd.append("delivery", f.delivery.checked ? "true" : "false"); fd.append("pickup", f.pickup.checked ? "true" : "false");
        f.querySelectorAll('input[name="days"]:checked').forEach((x) => fd.append("days", x.value));
        if (f.photo.files[0]) fd.append("photo", f.photo.files[0]);
        const shop = await owner.collection("shops").create(fd);
        const lines = f.items.value.split("\n").map((l) => l.trim()).filter(Boolean);
        let i = 0;
        for (const l of lines) {
          const [name, price, unit] = l.split(/\s+[-–]\s+/);
          const pr = Number(String(price || "").replace(/[^0-9.]/g, ""));
          if (!name || !(pr >= 0) || price === undefined) continue;
          await owner.collection("items").create({ shop: shop.id, name: name.slice(0, 80), price: pr, unit: (unit || "").slice(0, 20), in_stock: true, sort: i++ });
        }
        await pb.collection("shops").update(shop.id, { status: "approved", verified: false });
        document.getElementById("addout").innerHTML = pinBox(f.owner.value.trim(), phone, pin, true, shop.id); f.reset(); toast("Live in GoBaz");
      } catch (e) { toast((e.response && e.response.message) || e.message || "Failed", true); }
      owner.authStore.clear(); busy = false; btn.disabled = false; btn.textContent = "Create and put live";
    },
    items: async (el, shopId) => {
      if (!el.open || el.dataset.loaded) return; el.dataset.loaded = 1;
      try {
        const its = await pb.collection("items").getFullList({ filter: pb.filter("shop={:id}", { id: shopId }), sort: "sort,name" });
        el.querySelector(".pl").innerHTML = its.length ? "<b>Price list</b><br>" + its.map((i) => `${esc(i.name)}: ${money(i.price)}${i.unit ? " / " + esc(i.unit) : ""}`).join("<br>") : "No price list yet.";
      } catch (e) { el.querySelector(".pl").textContent = "Could not load."; }
    },
  };
  function toast(msg, err) {
    const n = document.createElement("div"); n.className = "toast" + (err ? " err" : ""); n.textContent = msg; document.body.appendChild(n);
    setTimeout(() => n.remove(), 2200);
  }
  // Stay logged in: refresh the moderator's session each time the admin app opens.
  if (pb.authStore.isValid && pb.authStore.record) pb.collection(pb.authStore.record.collectionName).authRefresh().catch(() => {}).finally(render);
  else render();
})();
