/* BazGo app, version 1 (free platform: no fees, no commission, no payment gateway).
   Plain JavaScript, no build step. Talks to the PocketBase backend in ../../server. */
(() => {
  const pb = new PocketBase(window.BAZGO_API);
  pb.autoCancellation(false);
  const $app = document.getElementById("app");
  const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (_) { return d; } },
               set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} } };

  // ---------- language ----------
  let lang = LS.get("lang", "en");
  const T = {
    en: {
      tagline: "Your town's bazaar, on the go", city: "Vijayapura", grocery: "Grocery", groceryS: "Kirana shops near you",
      estate: "Real estate", estateS: "Rent, buy, plots", homemade: "Made at home", homemadeS: "Home cooks and helpers",
      beauty: "Beauty & salon", food: "Food delivery", classes: "Classes & sports", soon: "Soon",
      shopsNear: "Shops near you", homeNear: "Made at home, near you", homeNearS: "Home cooks and helpers, at their home or yours",
      newListings: "New homes and plots", seeAll: "See all", sellT: "Own a shop, property or home business? List it on BazGo",
      sellP: "Free for everyone. Buyers order on WhatsApp and pay you directly.", startSelling: "Start selling",
      home: "Home", sell: "Sell", me: "My BazGo", all: "All", delivery: "Home delivery", pickup: "Pickup", upi: "Pays by UPI",
      worksHome: "Works from home", comesHome: "Comes to your home", verified: "Phone verified", from: "from",
      visit: "Comes to your home", homeFood: "Home food", pickles: "Pickles", catering: "Function catering", tailoring: "Tailoring & mehendi",
      rent: "Rent", buy: "Buy", plot: "Plots", perMonth: "/ month", bhk: "BHK", sqft: "sq ft",
      add: "Add", items: "items", viewCart: "Checkout", checkout: "Checkout", yourName: "Your name", phone: "Phone number (WhatsApp)",
      address: "Delivery address", noteL: "Note for the shop (optional)", payHow: "How will you pay?", payWa: "Cash or UPI on delivery",
      payUpi: "Pay the shop now by UPI", placeOrder: "Send order on WhatsApp", total: "Total",
      orderSent: "Order sent!", orderSentP: "The shop gets your order on WhatsApp and will confirm there. BazGo charges nothing.",
      payNow: "Open UPI app to pay the shop", backHome: "Back to home", about: "About", priceList: "Price list",
      ask: "Ask on WhatsApp", askQuote: "Ask for a quote", howMany: "How many / how much?", when: "When?", message: "Message (optional)",
      today: "Today", tomorrow: "Tomorrow", thisWeek: "This week", later: "Later", sent: "Request sent!",
      sentP: "We have also opened WhatsApp so you can chat with them directly.", call: "Call", interested: "I'm interested",
      fssai: "Home food sellers show their FSSAI basic registration once approved.",
      login: "Log in", signup: "Create account", email: "Email", password: "Password (min 8 characters)", logout: "Log out",
      haveAcc: "Already have an account? Log in", noAcc: "New here? Create a free account",
      whatSell: "What do you want to list?", kShop: "Shop", kShopS: "Kirana, bakery, store", kHome: "Home business", kHomeS: "No shop needed",
      kProp: "Property", kPropS: "Rent, sell, plot", kAd: "Local ad", kAdS: "Soon",
      bizName: "Name of your shop or business", category: "What do you offer?", area: "Area in Vijayapura", wa: "WhatsApp number",
      upiId: "UPI ID (optional, buyers pay you directly)", tag: "One line about you", aboutL: "About (optional)",
      iDeliver: "I deliver nearby", theyPick: "Customers can pick up", iGo: "I go to the customer's home",
      submit: "Send for approval", pending: "Waiting for approval", approved: "Live", hidden: "Hidden",
      submitted: "Thanks! We check every new listing before it goes live, usually within a day.",
      myListings: "My listings", orders: "Orders", enquiries: "Enquiries", noListings: "You have no listings yet.",
      addItem: "Add item or price", itemName: "Item name", price: "Price (₹)", unit: "Unit (kg, piece, plate…)",
      inStock: "In stock", accept: "Accept", ready: "Ready", done: "Done", cancel: "Cancel",
      title: "Title (e.g. 2 BHK house)", deal: "Type", priceProp: "Price (₹)", size: "Size (sq ft)", beds: "Bedrooms",
      photos: "Photos (up to 6)", photo: "Photo (optional)", required: "Please fill the required fields.", loadErr: "Could not load. Check your internet and try again.",
      free: "BazGo is free in this first version: no fees for buyers or sellers.", empty: "Nothing here yet.", mode: "Delivery or pickup?",
    },
    kn: {
      tagline: "ನಿಮ್ಮ ಊರಿನ ಬಜಾರ್, ನಿಮ್ಮ ಕೈಯಲ್ಲಿ", city: "ವಿಜಯಪುರ", grocery: "ದಿನಸಿ", groceryS: "ಹತ್ತಿರದ ಕಿರಾಣಿ ಅಂಗಡಿಗಳು",
      estate: "ಮನೆ ಮತ್ತು ಜಾಗ", estateS: "ಬಾಡಿಗೆ, ಖರೀದಿ, ಪ್ಲಾಟ್", homemade: "ಮನೆಯಲ್ಲೇ ತಯಾರಿಸಿದ್ದು", homemadeS: "ಮನೆ ಅಡುಗೆ ಮತ್ತು ಸೇವೆ",
      beauty: "ಸೌಂದರ್ಯ ಮತ್ತು ಸಲೂನ್", food: "ಆಹಾರ ವಿತರಣೆ", classes: "ತರಗತಿ ಮತ್ತು ಕ್ರೀಡೆ", soon: "ಶೀಘ್ರದಲ್ಲಿ",
      shopsNear: "ಹತ್ತಿರದ ಅಂಗಡಿಗಳು", homeNear: "ಹತ್ತಿರದ ಮನೆ ಉದ್ಯಮಗಳು", homeNearS: "ಅವರ ಮನೆಯಲ್ಲಿ ಅಥವಾ ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ",
      newListings: "ಹೊಸ ಮನೆ ಮತ್ತು ಜಾಗ", seeAll: "ಎಲ್ಲಾ ನೋಡಿ", sellT: "ಅಂಗಡಿ, ಆಸ್ತಿ ಅಥವಾ ಮನೆ ಉದ್ಯಮ ಇದೆಯೇ? BazGo ನಲ್ಲಿ ಸೇರಿಸಿ",
      sellP: "ಎಲ್ಲರಿಗೂ ಉಚಿತ. ಗ್ರಾಹಕರು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ ನಿಮಗೇ ನೇರವಾಗಿ ಪಾವತಿಸುತ್ತಾರೆ.", startSelling: "ಮಾರಾಟ ಆರಂಭಿಸಿ",
      home: "ಮುಖಪುಟ", sell: "ಮಾರಿ", me: "ನನ್ನ BazGo", all: "ಎಲ್ಲಾ", delivery: "ಮನೆಗೆ ತಲುಪಿಸುವಿಕೆ", pickup: "ಅಂಗಡಿಯಿಂದ ತೆಗೆದುಕೊಳ್ಳಿ", upi: "UPI ಪಾವತಿ",
      worksHome: "ಮನೆಯಿಂದ ಕೆಲಸ", comesHome: "ನಿಮ್ಮ ಮನೆಗೆ ಬರುತ್ತಾರೆ", verified: "ಫೋನ್ ಪರಿಶೀಲಿತ", from: "ಇಂದ",
      visit: "ನಿಮ್ಮ ಮನೆಗೆ ಬರುತ್ತಾರೆ", homeFood: "ಮನೆ ಅಡುಗೆ", pickles: "ಉಪ್ಪಿನಕಾಯಿ", catering: "ಸಮಾರಂಭದ ಅಡುಗೆ", tailoring: "ಟೈಲರಿಂಗ್ ಮತ್ತು ಮೆಹೆಂದಿ",
      rent: "ಬಾಡಿಗೆ", buy: "ಖರೀದಿ", plot: "ಪ್ಲಾಟ್", perMonth: "/ ತಿಂಗಳು", bhk: "BHK", sqft: "ಚ.ಅಡಿ",
      add: "ಸೇರಿಸಿ", items: "ವಸ್ತುಗಳು", viewCart: "ಮುಂದುವರಿಸಿ", checkout: "ಆರ್ಡರ್", yourName: "ನಿಮ್ಮ ಹೆಸರು", phone: "ಫೋನ್ ಸಂಖ್ಯೆ (ವಾಟ್ಸಾಪ್)",
      address: "ವಿಳಾಸ", noteL: "ಅಂಗಡಿಗೆ ಸೂಚನೆ (ಐಚ್ಛಿಕ)", payHow: "ಹೇಗೆ ಪಾವತಿಸುತ್ತೀರಿ?", payWa: "ತಲುಪಿದಾಗ ನಗದು ಅಥವಾ UPI",
      payUpi: "ಈಗಲೇ UPI ಮೂಲಕ ಅಂಗಡಿಗೆ ಪಾವತಿಸಿ", placeOrder: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಕಳುಹಿಸಿ", total: "ಒಟ್ಟು",
      orderSent: "ಆರ್ಡರ್ ಕಳುಹಿಸಲಾಗಿದೆ!", orderSentP: "ಅಂಗಡಿಯವರು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸುತ್ತಾರೆ. BazGo ಯಾವುದೇ ಶುಲ್ಕ ಪಡೆಯುವುದಿಲ್ಲ.",
      payNow: "ಪಾವತಿಸಲು UPI ಆಪ್ ತೆರೆಯಿರಿ", backHome: "ಮುಖಪುಟಕ್ಕೆ", about: "ಮಾಹಿತಿ", priceList: "ದರ ಪಟ್ಟಿ",
      ask: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ", askQuote: "ದರ ಕೇಳಿ", howMany: "ಎಷ್ಟು ಬೇಕು?", when: "ಯಾವಾಗ?", message: "ಸಂದೇಶ (ಐಚ್ಛಿಕ)",
      today: "ಇಂದು", tomorrow: "ನಾಳೆ", thisWeek: "ಈ ವಾರ", later: "ನಂತರ", sent: "ವಿನಂತಿ ಕಳುಹಿಸಲಾಗಿದೆ!",
      sentP: "ನೇರವಾಗಿ ಮಾತನಾಡಲು ವಾಟ್ಸಾಪ್ ತೆರೆಯಲಾಗಿದೆ.", call: "ಕರೆ ಮಾಡಿ", interested: "ನನಗೆ ಆಸಕ್ತಿ ಇದೆ",
      fssai: "ಮನೆ ಆಹಾರ ಮಾರಾಟಗಾರರು ಅನುಮೋದನೆಯ ನಂತರ FSSAI ನೋಂದಣಿ ತೋರಿಸುತ್ತಾರೆ.",
      login: "ಲಾಗಿನ್", signup: "ಖಾತೆ ತೆರೆಯಿರಿ", email: "ಇಮೇಲ್", password: "ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರ)", logout: "ಲಾಗ್ ಔಟ್",
      haveAcc: "ಖಾತೆ ಇದೆಯೇ? ಲಾಗಿನ್ ಮಾಡಿ", noAcc: "ಹೊಸಬರೇ? ಉಚಿತ ಖಾತೆ ತೆರೆಯಿರಿ",
      whatSell: "ಏನನ್ನು ಸೇರಿಸಬೇಕು?", kShop: "ಅಂಗಡಿ", kShopS: "ಕಿರಾಣಿ, ಬೇಕರಿ", kHome: "ಮನೆ ಉದ್ಯಮ", kHomeS: "ಅಂಗಡಿ ಬೇಕಿಲ್ಲ",
      kProp: "ಆಸ್ತಿ", kPropS: "ಬಾಡಿಗೆ, ಮಾರಾಟ, ಪ್ಲಾಟ್", kAd: "ಸ್ಥಳೀಯ ಜಾಹೀರಾತು", kAdS: "ಶೀಘ್ರದಲ್ಲಿ",
      bizName: "ಅಂಗಡಿ ಅಥವಾ ಉದ್ಯಮದ ಹೆಸರು", category: "ನೀವು ಏನು ನೀಡುತ್ತೀರಿ?", area: "ವಿಜಯಪುರದಲ್ಲಿ ಪ್ರದೇಶ", wa: "ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ",
      upiId: "UPI ಐಡಿ (ಐಚ್ಛಿಕ)", tag: "ನಿಮ್ಮ ಬಗ್ಗೆ ಒಂದು ಸಾಲು", aboutL: "ಮಾಹಿತಿ (ಐಚ್ಛಿಕ)",
      iDeliver: "ಹತ್ತಿರ ತಲುಪಿಸುತ್ತೇನೆ", theyPick: "ಗ್ರಾಹಕರು ಬಂದು ತೆಗೆದುಕೊಳ್ಳಬಹುದು", iGo: "ಗ್ರಾಹಕರ ಮನೆಗೆ ಹೋಗುತ್ತೇನೆ",
      submit: "ಅನುಮೋದನೆಗೆ ಕಳುಹಿಸಿ", pending: "ಅನುಮೋದನೆಗೆ ಕಾಯುತ್ತಿದೆ", approved: "ಲೈವ್", hidden: "ಮರೆಮಾಡಲಾಗಿದೆ",
      submitted: "ಧನ್ಯವಾದ! ಪ್ರತಿ ಹೊಸ ಪಟ್ಟಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಸಾಮಾನ್ಯವಾಗಿ ಒಂದು ದಿನದಲ್ಲಿ ಲೈವ್ ಮಾಡುತ್ತೇವೆ.",
      myListings: "ನನ್ನ ಪಟ್ಟಿಗಳು", orders: "ಆರ್ಡರ್‌ಗಳು", enquiries: "ವಿಚಾರಣೆಗಳು", noListings: "ಇನ್ನೂ ಯಾವುದೇ ಪಟ್ಟಿ ಇಲ್ಲ.",
      addItem: "ವಸ್ತು ಅಥವಾ ದರ ಸೇರಿಸಿ", itemName: "ವಸ್ತುವಿನ ಹೆಸರು", price: "ಬೆಲೆ (₹)", unit: "ಘಟಕ (ಕೆಜಿ, ಒಂದು…)",
      inStock: "ಲಭ್ಯವಿದೆ", accept: "ಒಪ್ಪಿಕೊಳ್ಳಿ", ready: "ಸಿದ್ಧ", done: "ಮುಗಿದಿದೆ", cancel: "ರದ್ದು",
      title: "ಶೀರ್ಷಿಕೆ (ಉದಾ. 2 BHK ಮನೆ)", deal: "ವಿಧ", priceProp: "ಬೆಲೆ (₹)", size: "ಅಳತೆ (ಚ.ಅಡಿ)", beds: "ಕೋಣೆಗಳು",
      photos: "ಫೋಟೋಗಳು (6 ವರೆಗೆ)", photo: "ಫೋಟೋ (ಐಚ್ಛಿಕ)", required: "ಅಗತ್ಯ ವಿವರಗಳನ್ನು ತುಂಬಿರಿ.", loadErr: "ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ.",
      free: "ಈ ಮೊದಲ ಆವೃತ್ತಿಯಲ್ಲಿ BazGo ಉಚಿತ: ಖರೀದಿದಾರರು ಮತ್ತು ಮಾರಾಟಗಾರರಿಗೆ ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ.", empty: "ಇನ್ನೂ ಏನೂ ಇಲ್ಲ.", mode: "ತಲುಪಿಸಬೇಕೇ ಅಥವಾ ಬಂದು ತೆಗೆದುಕೊಳ್ಳುವಿರಾ?",
    },
  };
  const t = (k) => (T[lang] && T[lang][k]) || T.en[k] || k;
  const CAT = { grocery: "grocery", bakery: "Bakery", home_food: "homeFood", pickles: "pickles", catering: "catering", tailoring: "tailoring", mehendi: "Mehendi", beauty: "beauty", other: "Other" };
  const catName = (c) => t(CAT[c] || c);

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
  const initials = (s) => String(s || "?").split(/[\s,']+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const waNum = (n) => { const d = String(n || "").replace(/\D/g, ""); return d.length === 10 ? "91" + d : d; };
  const waLink = (n, text) => "https://wa.me/" + waNum(n) + "?text=" + encodeURIComponent(text);
  const fileUrl = (rec, f, thumb) => (f ? pb.files.getURL(rec, f, thumb ? { thumb } : {}) : "");
  const avatar = (r) => r.photo ? `<span class="av"><img src="${esc(fileUrl(r, r.photo, "400x300"))}" alt=""></span>` : `<span class="av">${esc(initials(r.name))}</span>`;
  const top = (title, sub, back = true) => `<header class="top"><div class="row">${back ? `<button class="back" onclick="history.length>1?history.back():location.hash='#/'" aria-label="Back">‹</button>` : ""}
    <h1>${title}</h1><button class="lang" onclick="BZ.toggleLang()">${lang === "en" ? "ಕನ್ನಡ" : "EN"}</button></div>${sub ? `<div class="sub">${sub}</div>` : ""}</header>`;
  const nav = (on) => `<nav class="bottom">
    <a href="#/" class="${on === "home" ? "on" : ""}"><span class="i">⌂</span>${t("home")}</a>
    <a href="#/sell" class="sell ${on === "sell" ? "on" : ""}"><span class="i">+</span>${t("sell")}</a>
    <a href="#/me" class="${on === "me" ? "on" : ""}"><span class="i">☺</span>${t("me")}</a></nav>`;
  const page = (html) => { $app.innerHTML = html; window.scrollTo(0, 0); };
  const fail = (e) => { console.error(e); page(top("BazGo") + `<main><div class="note err">${t("loadErr")}</div></main>` + nav()); };
  const errMsg = (e) => {
    const d = e && e.response && e.response.data;
    if (d && Object.keys(d).length) return Object.entries(d).map(([k, v]) => k + ": " + (v.message || v)).join(", ");
    return (e && e.response && e.response.message) || (e && e.message) || "Error";
  };
  const shopBadges = (s) => {
    const b = [];
    if (s.kind === "visit" || s.comes_home) b.push(`<span class="bd">${t("comesHome")}</span>`);
    if (s.kind === "home") b.push(`<span class="bd o">${t("worksHome")}</span>`);
    if (s.kind === "shop" && s.delivery) b.push(`<span class="bd">${t("delivery")}</span>`);
    if (s.kind === "shop" && s.pickup) b.push(`<span class="bd grey">${t("pickup")}</span>`);
    if (s.upi_id) b.push(`<span class="bd grey">UPI</span>`);
    if (s.verified) b.push(`<span class="bd grey">✓ ${t("verified")}</span>`);
    return `<div class="badges">${b.join("")}</div>`;
  };
  const shopCard = (s) => `<a class="card" href="#/shop/${s.id}"><div class="head">${avatar(s)}
    <div style="flex:1"><div class="t">${esc(s.name)}</div><div class="m">${esc(s.tagline)}</div>
    <div class="m">${esc(s.area)}${s.note ? " · " + esc(s.note) : ""}${s.hours ? " · " + esc(s.hours) : ""}</div></div>
    ${s.price_from ? `<div class="price">${esc(s.price_from)}</div>` : ""}</div>${shopBadges(s)}</a>`;
  const propPrice = (p) => money(p.price) + (p.price_unit === "month" ? " " + t("perMonth") : "");
  const propCard = (p) => `<a class="card" href="#/property/${p.id}"><div class="head">
    ${p.photos && p.photos.length ? `<span class="av" style="border-radius:12px;width:64px;height:64px"><img src="${esc(fileUrl(p, p.photos[0], "600x400"))}" alt=""></span>` : `<span class="av" style="border-radius:12px;width:64px;height:64px;font-size:24px">⌂</span>`}
    <div style="flex:1"><span class="bd o">${t(p.deal)}</span><div class="t" style="margin-top:4px">${esc(p.title)}</div>
    <div class="m">${esc(p.area)}${p.size_sqft ? " · " + p.size_sqft.toLocaleString("en-IN") + " " + t("sqft") : ""}</div>
    <div style="font-weight:700;color:var(--teal)">${propPrice(p)}</div></div></div></a>`;
  const list = (c, o) => pb.collection(c).getList(1, (o && o.per) || 50, Object.assign({ sort: "-created" }, o || {}));

  // ---------- cart (kept on the phone) ----------
  const cartOf = (shopId) => LS.get("cart:" + shopId, {});
  const setCart = (shopId, c) => LS.set("cart:" + shopId, c);

  // ---------- screens ----------
  async function home() {
    page(top(`<span class="logo"><span class="b">Baz</span><span class="g">Go</span></span>`, t("tagline") + " · " + t("city"), false) + `<main class="loading">…</main>` + nav("home"));
    try {
      const [shops, homes, props] = await Promise.all([
        list("shops", { filter: "status='approved' && kind='shop'", per: 10 }),
        list("shops", { filter: "status='approved' && kind!='shop'", per: 10 }),
        list("properties", { filter: "status='approved'", per: 3 }),
      ]);
      const tile = (href, ic, bg, title, sub, soon) => `<a class="tile ${soon ? "soon" : ""}" ${soon ? "" : `href="${href}"`}>
        <span class="ic" style="background:${bg}">${ic}</span><b>${title}</b><span>${sub}</span>${soon ? `<span class="tag">${t("soon")}</span>` : ""}</a>`;
      page(top(`<span class="logo"><span class="b">Baz</span><span class="g">Go</span></span>`, esc(t("tagline")) + " · " + t("city"), false) + `<main>
        <div class="tiles">
          ${tile("#/grocery", "🛒", "var(--mint)", t("grocery"), t("groceryS"))}
          ${tile("#/property", "⌂", "var(--peach)", t("estate"), t("estateS"))}
          ${tile("#/homemade", "🍲", "var(--peach)", t("homemade"), t("homemadeS"))}
          ${tile("", "✂", "var(--mint)", t("beauty"), "", true)}
          ${tile("", "🍽", "var(--sand)", t("food"), "", true)}
          ${tile("", "🏊", "var(--sand)", t("classes"), "", true)}
        </div>
        <h2>${t("shopsNear")} <a href="#/grocery">${t("seeAll")}</a></h2>
        <div class="hscroll">${shops.items.map((s) => `<a class="mini" href="#/shop/${s.id}">${avatar(s)}<b>${esc(s.name)}</b><span>${esc(s.area)}</span></a>`).join("") || `<div class="empty">${t("empty")}</div>`}</div>
        <h2>${t("homeNear")} <a href="#/homemade">${t("seeAll")}</a></h2><div class="hint">${t("homeNearS")}</div>
        <div class="hscroll">${homes.items.map((s) => `<a class="mini" href="#/shop/${s.id}">${avatar(s)}<b>${esc(s.name)}</b><span>${esc(s.area)}</span>${s.price_from ? `<div class="p">${esc(s.price_from)}</div>` : ""}</a>`).join("") || `<div class="empty">${t("empty")}</div>`}</div>
        <h2>${t("newListings")} <a href="#/property">${t("seeAll")}</a></h2>
        ${props.items.map(propCard).join("") || `<div class="empty">${t("empty")}</div>`}
        <div class="banner"><b>${t("sellT")}</b><p>${t("sellP")}</p><a class="btn" style="display:inline-block;width:auto;padding:10px 18px" href="#/sell">${t("startSelling")}</a></div>
      </main>` + nav("home"));
    } catch (e) { fail(e); }
  }

  async function grocery(q) {
    const f = q.f || "all";
    try {
      const r = await list("shops", { filter: "status='approved' && kind='shop'", sort: "name" });
      const items = r.items.filter((s) => f === "all" || (f === "delivery" && s.delivery) || (f === "pickup" && s.pickup) || (f === "upi" && s.upi_id));
      const chip = (k) => `<a class="chip ${f === k ? "on" : ""}" href="#/grocery?f=${k}">${t(k)}</a>`;
      page(top(t("grocery"), t("groceryS")) + `<main><div class="chips">${["all", "delivery", "pickup", "upi"].map(chip).join("")}</div>
        ${items.map(shopCard).join("") || `<div class="empty">${t("empty")}</div>`}</main>` + nav("home"));
    } catch (e) { fail(e); }
  }

  async function homemade(q) {
    const f = q.f || "all";
    const match = { all: () => true, visit: (s) => s.kind === "visit" || s.comes_home, homeFood: (s) => s.category === "home_food",
      pickles: (s) => s.category === "pickles", catering: (s) => s.category === "catering", tailoring: (s) => ["tailoring", "mehendi"].includes(s.category) };
    try {
      const r = await list("shops", { filter: "status='approved' && kind!='shop'" });
      const chip = (k) => `<a class="chip ${f === k ? "on" : ""}" href="#/homemade?f=${k}">${t(k)}</a>`;
      page(top(t("homemade"), t("homeNearS")) + `<main><div class="chips">${Object.keys(match).map(chip).join("")}</div>
        ${r.items.filter(match[f] || match.all).map(shopCard).join("") || `<div class="empty">${t("empty")}</div>`}
        <div class="banner"><b>${t("kHome")}?</b><p>${t("sellP")}</p><a class="btn" style="display:inline-block;width:auto;padding:10px 18px" href="#/sell?k=home">${t("startSelling")}</a></div></main>` + nav("home"));
    } catch (e) { fail(e); }
  }

  async function shop(id) {
    try {
      const s = await pb.collection("shops").getOne(id);
      const its = (await pb.collection("items").getFullList({ filter: pb.filter("shop={:id}", { id }), sort: "sort,name" }));
      if (s.kind === "shop") return shopOrder(s, its);
      return shopQuote(s, its);
    } catch (e) { fail(e); }
  }

  function shopOrder(s, its) {
    const draw = () => {
      const cart = cartOf(s.id);
      const n = Object.values(cart).reduce((a, b) => a + b, 0);
      const total = its.reduce((a, it) => a + (cart[it.id] || 0) * it.price, 0);
      const sections = {};
      its.forEach((it) => (sections[it.section || ""] = sections[it.section || ""] || []).push(it));
      page(top(esc(s.name), esc(s.area) + (s.hours ? " · " + esc(s.hours) : "")) + `<main>
        <div class="card"><div class="head">${avatar(s)}<div><div class="t">${esc(s.tagline || s.name)}</div>${shopBadges(s)}</div></div>
        ${s.about ? `<p class="m">${esc(s.about)}</p>` : ""}</div>
        ${Object.entries(sections).map(([sec, arr]) => `${sec ? `<h2>${esc(sec)}</h2>` : ""}<div class="card" style="padding:0 14px">
          ${arr.map((it) => `<div class="item"><div class="n"><b>${esc(lang === "kn" && it.name_kn ? it.name_kn : it.name)}</b>
            <small>${money(it.price)}${it.unit ? " / " + esc(it.unit) : ""}${it.in_stock ? "" : " · out of stock"}</small></div>
            ${!it.in_stock ? "" : cart[it.id] ? `<div class="step"><button onclick="BZ.qty('${s.id}','${it.id}',-1)" aria-label="Less">−</button><b>${cart[it.id]}</b><button onclick="BZ.qty('${s.id}','${it.id}',1)" aria-label="More">+</button></div>`
              : `<button class="add" onclick="BZ.qty('${s.id}','${it.id}',1)">${t("add")}</button>`}</div>`).join("")}</div>`).join("")}
        ${its.length ? "" : `<div class="empty">${t("empty")}</div>`}
        <div style="height:70px"></div></main>
        ${n ? `<a class="btn cartbar" href="#/checkout/${s.id}"><span>${n} ${t("items")} · ${money(total)}</span><span>${t("viewCart")} ›</span></a>` : ""}` + nav("home"));
    };
    BZ.qty = (sid, iid, d) => { const c = cartOf(sid); c[iid] = Math.max(0, Math.min(99, (c[iid] || 0) + d)); if (!c[iid]) delete c[iid]; setCart(sid, c); const y = scrollY; draw(); scrollTo(0, y); };
    draw();
  }

  function shopQuote(s, its) {
    const st = { qty: "", when: "thisWeek", sent: false };
    const draw = () => {
      page(top(esc(s.name), esc(s.area) + " · " + (s.kind === "visit" || s.comes_home ? t("comesHome") : t("worksHome"))) + `<main>
        <div class="card"><div class="head">${avatar(s)}<div><div class="t">${esc(s.tagline)}</div>${shopBadges(s)}</div></div>
        ${s.about ? `<h2 style="margin-top:12px">${t("about")}</h2><p class="m" style="margin:0">${esc(s.about)}</p>` : ""}
        ${s.note ? `<p style="color:var(--peach-ink);font-weight:600;font-size:13px;margin:8px 0 0">${esc(s.note)}</p>` : ""}</div>
        ${its.length ? `<h2>${t("priceList")}</h2><div class="card" style="padding:0 14px">${its.map((it) => `<div class="item"><div class="n">${esc(lang === "kn" && it.name_kn ? it.name_kn : it.name)}</div><b>${money(it.price)}${it.unit ? `<small style="color:var(--muted);font-weight:400"> / ${esc(it.unit)}</small>` : ""}</b></div>`).join("")}</div>` : ""}
        ${st.sent ? `<div class="note ok"><b>${t("sent")}</b><br>${t("sentP")}</div><a class="btn alt" href="#/homemade">${t("backHome")}</a>` : `
        <h2>${t("askQuote")}</h2>
        <form class="card" onsubmit="BZ.sendQuote(event)">
          <label class="f">${t("howMany")}<input name="qty" inputmode="numeric" value="${esc(st.qty)}" placeholder="e.g. 200"></label>
          <div class="f" style="font-size:13px;font-weight:600;color:var(--muted);margin-bottom:6px">${t("when")}</div>
          <div class="seg">${["today", "tomorrow", "thisWeek", "later"].map((w) => `<button type="button" class="${st.when === w ? "on" : ""}" onclick="BZ.when('${w}')">${t(w)}</button>`).join("")}</div>
          ${custFields()}
          <label class="f">${t("message")}<textarea name="message" rows="2"></textarea></label>
          <button class="btn">${t("ask")}</button></form>`}
        ${["home_food", "pickles", "catering"].includes(s.category) ? `<div class="note">${t("fssai")}${s.fssai ? " FSSAI: " + esc(s.fssai) : ""}</div>` : ""}
      </main>` + nav("home"));
    };
    BZ.when = (w) => { const f = document.querySelector("form"); st.qty = f ? f.qty.value : st.qty; st.when = w; draw(); };
    BZ.sendQuote = async (ev) => {
      ev.preventDefault(); const f = ev.target;
      const c = custValues(f); if (!c) return;
      const text = `Hello ${s.name}, I found you on BazGo.\n${f.qty.value ? "Quantity: " + f.qty.value + "\n" : ""}When: ${T.en[st.when]}\n${f.message.value ? f.message.value + "\n" : ""}Name: ${c.name}, phone: ${c.phone}`;
      const w = window.open(waLink(s.whatsapp, text), "_blank");
      try { await pb.collection("enquiries").create({ shop: s.id, name: c.name, phone: c.phone, qty: Number(f.qty.value) || 0, when: T.en[st.when], message: f.message.value }); } catch (e) { console.warn(e); }
      if (!w) location.href = waLink(s.whatsapp, text);
      st.sent = true; draw();
    };
    draw();
  }

  // customer name/phone fields, remembered on this phone
  const custFields = () => { const c = LS.get("cust", {}); return `
    <label class="f">${t("yourName")} *<input name="cname" required maxlength="60" autocomplete="name" value="${esc(c.name)}"></label>
    <label class="f">${t("phone")} *<input name="cphone" required inputmode="tel" pattern="[0-9+ ]{10,15}" autocomplete="tel" value="${esc(c.phone)}"></label>`; };
  const custValues = (f) => { const name = f.cname.value.trim(), phone = f.cphone.value.replace(/\s/g, "");
    if (!name || !/^[0-9+]{10,15}$/.test(phone)) { alertBox(t("required")); return null; } LS.set("cust", { name, phone }); return { name, phone }; };
  const alertBox = (m) => { let n = document.getElementById("msg"); if (!n) { n = document.createElement("div"); n.id = "msg"; n.className = "note err"; document.querySelector("main").prepend(n); } n.textContent = m; n.scrollIntoView({ block: "center" }); };

  async function checkout(id) {
    try {
      const s = await pb.collection("shops").getOne(id);
      const its = await pb.collection("items").getFullList({ filter: pb.filter("shop={:id}", { id }) });
      const cart = cartOf(id);
      const lines = its.filter((it) => cart[it.id]).map((it) => ({ it, qty: cart[it.id] }));
      if (!lines.length) { location.hash = "#/shop/" + id; return; }
      const total = lines.reduce((a, l) => a + l.qty * l.it.price, 0);
      const st = { mode: s.delivery ? "delivery" : "pickup", pay: "whatsapp", done: null };
      const draw = () => {
        if (st.done) {
          const upi = st.pay === "upi" && s.upi_id ? `upi://pay?pa=${encodeURIComponent(s.upi_id)}&pn=${encodeURIComponent(s.name)}&am=${st.done.total}&cu=INR&tn=${encodeURIComponent("BazGo order")}` : "";
          return page(top(t("orderSent"), esc(s.name)) + `<main><div class="note ok" style="font-size:15px"><b>${t("orderSent")}</b><br>${t("orderSentP")}</div>
            <div class="card">${st.done.lines.map((l) => `<div class="item"><div class="n">${esc(l.name)} × ${l.qty}</div><b>${money(l.price * l.qty)}</b></div>`).join("")}
            <div class="item"><div class="n"><b>${t("total")}</b></div><b>${money(st.done.total)}</b></div></div>
            ${upi ? `<a class="btn orange" href="${esc(upi)}" style="margin-bottom:10px">${t("payNow")} · ${money(st.done.total)}</a>` : ""}
            <a class="btn alt" href="#/">${t("backHome")}</a></main>` + nav("home"));
        }
        page(top(t("checkout"), esc(s.name)) + `<main><div class="card" style="padding:0 14px">
          ${lines.map((l) => `<div class="item"><div class="n">${esc(l.it.name)}<small>${money(l.it.price)} × ${l.qty}</small></div><b>${money(l.it.price * l.qty)}</b></div>`).join("")}
          <div class="item"><div class="n"><b>${t("total")}</b></div><b>${money(total)}</b></div></div>
          <form onsubmit="BZ.order(event)">
          <h2>${t("mode")}</h2><div class="seg">
            ${s.delivery ? `<button type="button" class="${st.mode === "delivery" ? "on" : ""}" onclick="BZ.set('mode','delivery')">${t("delivery")}</button>` : ""}
            ${s.pickup ? `<button type="button" class="${st.mode === "pickup" ? "on" : ""}" onclick="BZ.set('mode','pickup')">${t("pickup")}</button>` : ""}</div>
          ${custFields()}
          ${st.mode === "delivery" ? `<label class="f">${t("address")} *<textarea name="address" rows="2" required maxlength="300">${esc(LS.get("addr", ""))}</textarea></label>` : ""}
          <label class="f">${t("noteL")}<input name="note" maxlength="300"></label>
          <h2>${t("payHow")}</h2><div class="seg" style="flex-direction:column">
            <button type="button" class="${st.pay === "whatsapp" ? "on" : ""}" onclick="BZ.set('pay','whatsapp')">${t("payWa")}</button>
            ${s.upi_id ? `<button type="button" class="${st.pay === "upi" ? "on" : ""}" onclick="BZ.set('pay','upi')">${t("payUpi")}</button>` : ""}</div>
          <p class="hint" style="margin:0 0 12px">${t("free")}</p>
          <button class="btn" id="go">${t("placeOrder")} · ${money(total)}</button></form></main>` + nav("home"));
      };
      BZ.set = (k, v) => { const f = document.querySelector("form"); if (f) LS.set("cust", { name: f.cname.value, phone: f.cphone.value }); if (f && f.address) LS.set("addr", f.address.value); st[k] = v; draw(); };
      BZ.order = async (ev) => {
        ev.preventDefault(); const f = ev.target; const c = custValues(f); if (!c) return;
        const address = f.address ? f.address.value.trim() : ""; if (st.mode === "delivery" && !address) return alertBox(t("required"));
        LS.set("addr", address); document.getElementById("go").disabled = true;
        // Open WhatsApp synchronously (popup blockers), then fill it once the order is saved.
        const w = window.open("about:blank", "_blank");
        try {
          const o = await pb.collection("orders").create({ shop: s.id, name: c.name, phone: c.phone, lines: lines.map((l) => ({ item: l.it.id, qty: l.qty })), mode: st.mode, pay: st.pay, address, note: f.note.value });
          const text = `New order from BazGo (#${o.id.slice(-6)})\n` + o.lines.map((l) => `• ${l.name} × ${l.qty} = ₹${l.price * l.qty}`).join("\n") +
            `\nTotal: ₹${o.total}\n${st.mode === "delivery" ? "Deliver to: " + address : "I will pick up"}\nPayment: ${st.pay === "upi" ? "UPI to your ID" : "cash/UPI on delivery"}\nName: ${c.name}, phone: ${c.phone}${f.note.value ? "\nNote: " + f.note.value : ""}`;
          if (w) w.location.href = waLink(s.whatsapp, text); else location.href = waLink(s.whatsapp, text);
          setCart(s.id, {}); st.done = o; draw();
        } catch (e) { if (w) w.close(); document.getElementById("go").disabled = false; alertBox(errMsg(e)); }
      };
      draw();
    } catch (e) { fail(e); }
  }

  async function properties(q) {
    const d = q.d || "rent";
    try {
      const r = await list("properties", { filter: pb.filter("status='approved' && deal={:d}", { d }) });
      page(top(t("estate"), t("estateS")) + `<main><div class="chips">${["rent", "buy", "plot"].map((k) => `<a class="chip ${d === k ? "on" : ""}" href="#/property?d=${k}">${t(k)}</a>`).join("")}</div>
        ${r.items.map(propCard).join("") || `<div class="empty">${t("empty")}</div>`}</main>` + nav("home"));
    } catch (e) { fail(e); }
  }

  async function property(id) {
    try {
      const p = await pb.collection("properties").getOne(id);
      let sent = false;
      const draw = () => page(top(esc(p.title), esc(p.area)) + `<main>
        ${p.photos && p.photos.length ? `<div class="hscroll">${p.photos.map((f) => `<img class="photo" style="width:85%" src="${esc(fileUrl(p, f, "600x400"))}" alt="">`).join("")}</div>` : `<div class="photo">⌂</div>`}
        <div style="margin-top:12px"><span class="bd o">${t(p.deal)}</span>${p.verified ? ` <span class="bd grey">✓ ${t("verified")}</span>` : ""}</div>
        <div style="font-size:22px;font-weight:800;color:var(--teal);margin-top:6px">${propPrice(p)}</div>
        <div class="kv">${p.bedrooms ? `<div>${t("bhk")}<b>${p.bedrooms}</b></div>` : ""}${p.size_sqft ? `<div>${t("sqft")}<b>${p.size_sqft.toLocaleString("en-IN")}</b></div>` : ""}</div>
        ${p.about ? `<p>${esc(p.about)}</p>` : ""}
        ${sent ? `<div class="note ok"><b>${t("sent")}</b><br>${t("sentP")}</div>` : `
        <form class="card" onsubmit="BZ.interest(event)"><b>${t("interested")}</b><div style="height:10px"></div>${custFields()}
          <label class="f">${t("message")}<textarea name="message" rows="2"></textarea></label>
          <div class="btnrow"><a class="btn alt" href="tel:+${esc(waNum(p.whatsapp))}">${t("call")}</a><button class="btn">${t("ask")}</button></div></form>`}
      </main>` + nav("home"));
      BZ.interest = async (ev) => {
        ev.preventDefault(); const f = ev.target; const c = custValues(f); if (!c) return;
        const text = `Hello, I saw your ${p.title} in ${p.area} on BazGo (${propPrice(p)}). Is it available?\n${f.message.value ? f.message.value + "\n" : ""}Name: ${c.name}, phone: ${c.phone}`;
        const w = window.open(waLink(p.whatsapp, text), "_blank");
        try { await pb.collection("enquiries").create({ property: p.id, name: c.name, phone: c.phone, message: f.message.value }); } catch (e) { console.warn(e); }
        if (!w) location.href = waLink(p.whatsapp, text);
        sent = true; draw();
      };
      draw();
    } catch (e) { fail(e); }
  }

  // ---------- account ----------
  function authScreen(next, mode) {
    page(top(mode === "signup" ? t("signup") : t("login"), t("free")) + `<main>
      <form class="card" onsubmit="BZ.auth(event,'${mode}','${next}')">
        ${mode === "signup" ? `<label class="f">${t("yourName")} *<input name="name" required maxlength="60"></label>
          <label class="f">${t("phone")} *<input name="phone" required inputmode="tel" pattern="[0-9+ ]{10,15}"></label>` : ""}
        <label class="f">${t("email")} *<input name="email" type="email" required autocomplete="email"></label>
        <label class="f">${t("password")} *<input name="password" type="password" minlength="8" required autocomplete="${mode === "signup" ? "new-password" : "current-password"}"></label>
        <button class="btn">${mode === "signup" ? t("signup") : t("login")}</button></form>
      <p style="text-align:center"><a style="color:var(--teal);font-weight:600" href="#/${next}?auth=${mode === "signup" ? "login" : "signup"}">${mode === "signup" ? t("haveAcc") : t("noAcc")}</a></p>
    </main>` + nav(next));
  }
  BZ.auth = async (ev, mode, next) => {
    ev.preventDefault(); const f = ev.target;
    try {
      if (mode === "signup") await pb.collection("users").create({ name: f.name.value, phone: f.phone.value.replace(/\s/g, ""), email: f.email.value, password: f.password.value, passwordConfirm: f.password.value, lang });
      await pb.collection("users").authWithPassword(f.email.value, f.password.value);
      location.hash = "#/" + next; route();
    } catch (e) { alertBox(errMsg(e)); }
  };

  function sell(q) {
    if (!pb.authStore.isValid) return authScreen("sell", q.auth || "signup");
    const k = q.k;
    if (!k) {
      const kind = (key, ic, title, sub, soon) => `<a class="tile ${soon ? "soon" : ""}" ${soon ? "" : `href="#/sell?k=${key}"`}><span class="ic" style="background:var(--peach)">${ic}</span><b>${t(title)}</b><span>${t(sub)}</span></a>`;
      return page(top(t("sell"), t("free")) + `<main><h2 style="margin-top:4px">${t("whatSell")}</h2><div class="tiles">
        ${kind("shop", "🏪", "kShop", "kShopS")}${kind("home", "🏠", "kHome", "kHomeS")}${kind("property", "⌂", "kProp", "kPropS")}${kind("", "📣", "kAd", "kAdS", true)}</div></main>` + nav("sell"));
    }
    const u = pb.authStore.record || {};
    if (k === "property") {
      return page(top(t("kProp"), t("free")) + `<main><form class="card" onsubmit="BZ.saveProp(event)">
        <label class="f">${t("deal")} *<select name="deal">${["rent", "buy", "plot"].map((d) => `<option value="${d}">${t(d)}</option>`).join("")}</select></label>
        <label class="f">${t("title")} *<input name="title" required maxlength="100"></label>
        <label class="f">${t("area")} *<input name="area" required maxlength="60"></label>
        <label class="f">${t("priceProp")} *<input name="price" required inputmode="numeric" pattern="[0-9]+"></label>
        <label class="f">${t("size")}<input name="size_sqft" inputmode="numeric" pattern="[0-9]*"></label>
        <label class="f">${t("beds")}<input name="bedrooms" inputmode="numeric" pattern="[0-9]*"></label>
        <label class="f">${t("wa")} *<input name="whatsapp" required inputmode="tel" value="${esc(u.phone)}"></label>
        <label class="f">${t("aboutL")}<textarea name="about" rows="3" maxlength="2000"></textarea></label>
        <label class="f">${t("photos")}<input name="photos" type="file" accept="image/*" multiple></label>
        <button class="btn">${t("submit")}</button></form></main>` + nav("sell"));
    }
    const home = k === "home";
    const cats = home ? ["home_food", "pickles", "catering", "tailoring", "mehendi", "beauty", "other"] : ["grocery", "bakery", "other"];
    page(top(home ? t("kHome") : t("kShop"), t("free")) + `<main><form class="card" onsubmit="BZ.saveShop(event,'${home ? "home" : "shop"}')">
      <label class="f">${t("bizName")} *<input name="name" required maxlength="100"></label>
      <label class="f">${t("category")} *<select name="category">${cats.map((c) => `<option value="${c}">${esc(catName(c))}</option>`).join("")}</select></label>
      <label class="f">${t("tag")}<input name="tagline" maxlength="120"></label>
      <label class="f">${t("area")} *<input name="area" required maxlength="60"></label>
      <label class="f">${t("wa")} *<input name="whatsapp" required inputmode="tel" value="${esc(u.phone)}"></label>
      <label class="f">${t("upiId")}<input name="upi_id" maxlength="60" placeholder="name@okaxis"></label>
      ${home ? `<label class="ck"><input type="checkbox" name="pickup" checked> ${t("theyPick")}</label>` : `<label class="ck"><input type="checkbox" name="pickup" checked> ${t("theyPick")}</label>`}
      <label class="ck"><input type="checkbox" name="delivery"> ${t("iDeliver")}</label>
      ${home ? `<label class="ck"><input type="checkbox" name="comes_home"> ${t("iGo")}</label>` : ""}
      <label class="f">${t("aboutL")}<textarea name="about" rows="3" maxlength="1000"></textarea></label>
      <label class="f">${t("photo")}<input name="photo" type="file" accept="image/*"></label>
      ${home ? `<div class="note">${t("fssai")}</div>` : ""}
      <button class="btn">${t("submit")}</button></form></main>` + nav("sell"));
  }
  const toForm = (f, fields) => { const fd = new FormData(); fields.forEach((n) => { const el = f[n]; if (!el) return;
    if (el.type === "checkbox") fd.append(n, el.checked ? "true" : "false");
    else if (el.type === "file") for (const file of el.files) fd.append(n, file); else fd.append(n, el.value.trim()); }); return fd; };
  BZ.saveShop = async (ev, home) => {
    ev.preventDefault(); const f = ev.target;
    const fd = toForm(f, ["name", "category", "tagline", "area", "whatsapp", "upi_id", "pickup", "delivery", "comes_home", "about", "photo"]);
    fd.set("whatsapp", waNum(f.whatsapp.value));
    fd.append("kind", home === "home" ? (f.comes_home && f.comes_home.checked && !f.pickup.checked && !f.delivery.checked ? "visit" : "home") : "shop");
    try { const r = await pb.collection("shops").create(fd); location.hash = "#/me?new=" + r.id; } catch (e) { alertBox(errMsg(e)); }
  };
  BZ.saveProp = async (ev) => {
    ev.preventDefault(); const f = ev.target;
    const fd = toForm(f, ["deal", "title", "area", "price", "size_sqft", "bedrooms", "about", "photos"]);
    fd.append("whatsapp", waNum(f.whatsapp.value)); fd.append("price_unit", f.deal.value === "rent" ? "month" : "total");
    try { await pb.collection("properties").create(fd); location.hash = "#/me?new=1"; } catch (e) { alertBox(errMsg(e)); }
  };

  async function me(q) {
    if (!pb.authStore.isValid) return authScreen("me", q.auth || "login");
    const u = pb.authStore.record;
    try {
      const mine = pb.filter("owner={:u}", { u: u.id });
      const [shops, props, orders, enq] = await Promise.all([
        pb.collection("shops").getFullList({ filter: mine }), pb.collection("properties").getFullList({ filter: mine }),
        list("orders", { filter: pb.filter("shop.owner={:u}", { u: u.id }), per: 30, expand: "shop" }),
        list("enquiries", { filter: pb.filter("shop.owner={:u} || property.owner={:u}", { u: u.id }), per: 30, expand: "shop,property" }),
      ]);
      const stat = (s) => `<span class="bd ${s === "approved" ? "" : "o"}">${t(s || "pending")}</span>`;
      const ordBtns = (o) => ["accepted", "ready", "done", "cancelled"].map((s) => `<button class="chip ${o.status === s ? "on" : ""}" onclick="BZ.ostat('${o.id}','${s}')">${t(s === "accepted" ? "accept" : s === "cancelled" ? "cancel" : s)}</button>`).join("");
      page(top(t("me"), esc(u.name || u.email)) + `<main>
        ${q.new ? `<div class="note ok">${t("submitted")}</div>` : ""}
        <h2>${t("myListings")}</h2>
        ${shops.map((s) => `<div class="card"><div class="head">${avatar(s)}<div style="flex:1"><div class="t">${esc(s.name)}</div><div class="m">${esc(catName(s.category))} · ${esc(s.area)}</div></div>${stat(s.status)}</div>
          <div style="margin-top:10px"><a class="chip" href="#/items/${s.id}">${t("priceList")} ›</a> ${s.status === "approved" ? `<a class="chip" href="#/shop/${s.id}">BazGo ›</a>` : ""}</div></div>`).join("")}
        ${props.map((p) => `<div class="card"><div class="head"><span class="av">⌂</span><div style="flex:1"><div class="t">${esc(p.title)}</div><div class="m">${t(p.deal)} · ${propPrice(p)}</div></div>${stat(p.status)}</div></div>`).join("")}
        ${shops.length || props.length ? "" : `<div class="empty">${t("noListings")}<br><br><a class="btn" href="#/sell">${t("startSelling")}</a></div>`}
        ${orders.items.length ? `<h2>${t("orders")}</h2>` + orders.items.map((o) => `<div class="card"><div class="head"><div style="flex:1"><div class="t">${esc(o.name)} · ${esc(o.phone)}</div>
          <div class="m">${esc(o.expand && o.expand.shop ? o.expand.shop.name : "")} · ${new Date(o.created.replace(" ", "T")).toLocaleString("en-IN")}</div>
          <div class="m">${(o.lines || []).map((l) => esc(l.name) + " × " + l.qty).join(", ")}</div><div class="m">${o.mode === "delivery" ? "→ " + esc(o.address) : t("pickup")}</div></div>
          <div class="price">${money(o.total)}</div></div><div class="chips" style="margin:10px 0 0">${ordBtns(o)}<a class="chip" href="${esc(waLink(o.phone, "Hello " + o.name + ", about your BazGo order:"))}" target="_blank">WhatsApp</a></div></div>`).join("") : ""}
        ${enq.items.length ? `<h2>${t("enquiries")}</h2>` + enq.items.map((e) => `<div class="card"><div class="t">${esc(e.name)} · ${esc(e.phone)}</div>
          <div class="m">${esc((e.expand && (e.expand.shop || e.expand.property) || {}).name || (e.expand && e.expand.property || {}).title || "")}${e.qty ? " · " + e.qty : ""}${e.when ? " · " + esc(e.when) : ""}</div>
          ${e.message ? `<div class="m">${esc(e.message)}</div>` : ""}<a class="chip" style="display:inline-block;margin-top:8px" href="${esc(waLink(e.phone, "Hello " + e.name + ", thanks for your enquiry on BazGo."))}" target="_blank">WhatsApp</a></div>`).join("") : ""}
        <div style="height:16px"></div><button class="btn alt" onclick="BZ.logout()">${t("logout")}</button>
      </main>` + nav("me"));
    } catch (e) { fail(e); }
  }
  BZ.ostat = async (id, s) => { try { await pb.collection("orders").update(id, { status: s }); me({}); } catch (e) { alertBox(errMsg(e)); } };
  BZ.logout = () => { pb.authStore.clear(); location.hash = "#/"; };

  async function manageItems(shopId) {
    if (!pb.authStore.isValid) return authScreen("me", "login");
    try {
      const s = await pb.collection("shops").getOne(shopId);
      const its = await pb.collection("items").getFullList({ filter: pb.filter("shop={:id}", { id: shopId }), sort: "sort,name" });
      page(top(t("priceList"), esc(s.name)) + `<main>
        <div class="card" style="padding:0 14px">${its.map((it) => `<div class="item"><div class="n"><b>${esc(it.name)}</b><small>${money(it.price)}${it.unit ? " / " + esc(it.unit) : ""}</small></div>
          <label class="ck" style="margin:0"><input type="checkbox" ${it.in_stock ? "checked" : ""} onchange="BZ.stock('${it.id}',this.checked)"> ${t("inStock")}</label>
          <button class="chip" onclick="BZ.delItem('${it.id}','${shopId}')" aria-label="Delete">✕</button></div>`).join("") || `<div class="empty">${t("empty")}</div>`}</div>
        <h2>${t("addItem")}</h2>
        <form class="card" onsubmit="BZ.addItem(event,'${shopId}')">
          <label class="f">${t("itemName")} *<input name="name" required maxlength="80"></label>
          <label class="f">${t("itemName")} (ಕನ್ನಡ)<input name="name_kn" maxlength="80"></label>
          <label class="f">${t("price")} *<input name="price" required inputmode="decimal" pattern="[0-9.]+"></label>
          <label class="f">${t("unit")}<input name="unit" maxlength="20"></label>
          <label class="f">Section<input name="section" maxlength="40" placeholder="Rice & atta"></label>
          <button class="btn">${t("add")}</button></form></main>` + nav("me"));
    } catch (e) { fail(e); }
  }
  BZ.addItem = async (ev, shop) => { ev.preventDefault(); const f = ev.target;
    try { await pb.collection("items").create({ shop, name: f.name.value, name_kn: f.name_kn.value, price: Number(f.price.value), unit: f.unit.value, section: f.section.value, in_stock: true }); manageItems(shop); } catch (e) { alertBox(errMsg(e)); } };
  BZ.stock = async (id, v) => { try { await pb.collection("items").update(id, { in_stock: v }); } catch (e) { alertBox(errMsg(e)); } };
  BZ.delItem = async (id, shop) => { if (!confirm("Delete?")) return; try { await pb.collection("items").delete(id); manageItems(shop); } catch (e) { alertBox(errMsg(e)); } };

  // ---------- router ----------
  BZ.toggleLang = () => { lang = lang === "en" ? "kn" : "en"; LS.set("lang", lang); document.documentElement.lang = lang; route(); };
  function route() {
    const [path, qs] = (location.hash.slice(1) || "/").split("?");
    const q = Object.fromEntries(new URLSearchParams(qs || ""));
    const [, a, b] = path.split("/");
    document.documentElement.lang = lang;
    if (!a) return home();
    if (a === "grocery") return grocery(q);
    if (a === "homemade") return homemade(q);
    if (a === "shop" && b) return shop(b);
    if (a === "checkout" && b) return checkout(b);
    if (a === "property" && b) return property(b);
    if (a === "property") return properties(q);
    if (a === "sell") return sell(q);
    if (a === "me") return me(q);
    if (a === "items" && b) return manageItems(b);
    home();
  }
  window.addEventListener("hashchange", route);
  route();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
