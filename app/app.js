/* GoBaz app, version 1 (free platform: no fees, no commission, no payment gateway).
   Plain JavaScript, no build step. Talks to the PocketBase backend in ../../server. */
(() => {
  const pb = new PocketBase(window.GOBAZ_API);
  pb.autoCancellation(false);
  const $app = document.getElementById("app");
  const LS = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (_) { return d; } },
               set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} } };

  // ---------- language ----------
  let lang = LS.get("lang", "en");
  const T = {
    en: {
      tagline: "Your town's bazaar, on the go", search: "Search", searchPh: "Search rotti, rice, pickles, houses…", allCity: "All of Vijayapura", chooseArea: "Choose your area", allAreas: "All areas", chooseCity: "Choose your city", moreCities: "More cities are coming soon. Want GoBaz in your town? Tell us at hello@go2bazar.in", nearArea: "Showing", liveCity: "Live",
      shopBy: "Shop by category", popular: "Popular searches", shops: "Shops and sellers", noResults: "Nothing found. Try another word.",
      o1T: "Sell on GoBaz", o1S: "Reach buyers across Vijayapura from your shop or your home.", o2T: "Rotti made at your home", o2S: "Book a cook for your function or every day",
      o3T: "Find a house to rent", o3S: "Homes and plots straight from owners", freeAll: "Local sellers", payDirect: "Pay sellers directly", checked: "Checked listings", city: "Vijayapura", grocery: "Grocery", groceryS: "Kirana shops near you",
      estate: "Real estate", estateS: "Rent, buy, plots", homemade: "Made at home", homemadeS: "Home cooks and helpers",
      beauty: "Beauty & salon", food: "Food delivery", classes: "Classes & sports", soon: "Soon",
      shopsNear: "Local shops", homeNear: "Made at home", homeNearS: "Home cooks and helpers, at their home or yours",
      newListings: "New homes and plots", seeAll: "See all", sellT: "Own a shop, property or home business? List it on GoBaz",
      sellP: "Reach buyers in your area. Orders and requests come straight to you.", startSelling: "Start selling",
      home: "Home", sell: "Sell", me: "My GoBaz", all: "All", delivery: "Home delivery", pickup: "Pickup", upi: "Pays by UPI",
      worksHome: "Works from home", comesHome: "Comes to your home", verified: "Phone verified", from: "from",
      visit: "Comes to your home", homeFood: "Home food", pickles: "Pickles", catering: "Function catering", tailoring: "Tailoring & mehendi",
      rent: "Rent", buy: "Buy", plot: "Plots", perMonth: "/ month", bhk: "BHK", sqft: "sq ft",
      add: "Add", item: "item", items: "items", viewCart: "Checkout", checkout: "Checkout", yourName: "Your name", phone: "Phone number (WhatsApp)",
      address: "Delivery address", noteL: "Note for the shop (optional)", payHow: "How will you pay?", payWa: "Cash or UPI on delivery",
      payUpi: "Pay the shop now by UPI", placeOrder: "Send order on WhatsApp", total: "Total",
      orderSent: "Order sent!", orderSentP: "The shop gets your order on WhatsApp and will confirm there. GoBaz charges nothing.",
      payNow: "Open UPI app to pay the shop", backHome: "Back to home", about: "About", priceList: "Price list",
      ask: "Ask on WhatsApp", askQuote: "Ask for a quote", howMany: "How many / how much?", when: "When?", message: "Message (optional)",
      today: "Today", tomorrow: "Tomorrow", thisWeek: "This week", later: "Later", sent: "Request sent!",
      sentP: "The seller sees your request in their GoBaz account and will call or message you.", sendReq: "Send request", orDirect: "Or contact them directly", contactPref: "How should they contact you?", byCall: "Phone call", byWa: "WhatsApp", question: "Have a question?", questionS: "Send a message to the shop. They see it in GoBaz.", sendMsg: "Send message", newReq: "New", replied: "Replied", closed: "Closed", markReplied: "Mark replied", markClosed: "Close", newCount: "new requests", newOne: "new request", call: "Call", interested: "I'm interested",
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
      inst: "Install app", instT: "Get the GoBaz app", instS: "One tap. No Play Store, no download, works like a normal app.", instNow: "Install now", later: "Not now",
      iosT: "Add GoBaz to your Home Screen", ios1: "Tap the Share button", ios1s: "at the bottom of Safari (square with an arrow)", ios2: "Choose “Add to Home Screen”", ios2s: "scroll down the list if you don't see it", ios3: "Tap “Add”", ios3s: "GoBaz now opens like an app from your Home Screen",
      andT: "Install GoBaz", and1: "Tap the menu ⋮", and1s: "top right of your browser", and2: "Choose “Install app” or “Add to Home screen”", and3: "Tap “Install”",
      wvT: "Open in your browser first", wvP: "Apps can't be installed from inside WhatsApp, Instagram or Facebook. Open this page in Chrome (Android) or Safari (iPhone), then tap Install again.", copy: "Copy link", copied: "Link copied", installed: "GoBaz is installed. Find it on your home screen.", already: "You're already using the GoBaz app.",
      soonT: "GoBaz is launching soon in Vijayapura", soonP: "Shops, home cooks and homes are joining now. Check back soon.", free: "GoBaz connects buyers and local sellers", payNote: "You pay the shop directly. GoBaz takes no commission.", introT: "Welcome to GoBaz", introP: "GoBaz connects you with kirana shops, home cooks, helpers and property owners in Vijayapura. Find what you need nearby, send your order or request, and deal directly with the seller.", introOk: "Got it", empty: "Nothing here yet.", mode: "Delivery or pickup?",
    },
    kn: {
      tagline: "ನಿಮ್ಮ ಊರಿನ ಬಜಾರ್, ನಿಮ್ಮ ಕೈಯಲ್ಲಿ", search: "ಹುಡುಕಿ", searchPh: "ರೊಟ್ಟಿ, ಅಕ್ಕಿ, ಉಪ್ಪಿನಕಾಯಿ, ಮನೆ ಹುಡುಕಿ…", allCity: "ಇಡೀ ವಿಜಯಪುರ", chooseArea: "ನಿಮ್ಮ ಪ್ರದೇಶ ಆಯ್ಕೆಮಾಡಿ", allAreas: "ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು", chooseCity: "ನಿಮ್ಮ ನಗರ ಆಯ್ಕೆಮಾಡಿ", moreCities: "ಇನ್ನಷ್ಟು ನಗರಗಳು ಶೀಘ್ರದಲ್ಲೇ. ನಿಮ್ಮ ಊರಿನಲ್ಲಿ GoBaz ಬೇಕೇ? hello@go2bazar.in ಗೆ ತಿಳಿಸಿ", nearArea: "ತೋರಿಸುತ್ತಿದೆ", liveCity: "ಲೈವ್",
      shopBy: "ವಿಭಾಗಗಳು", popular: "ಜನಪ್ರಿಯ ಹುಡುಕಾಟಗಳು", shops: "ಅಂಗಡಿಗಳು ಮತ್ತು ಮಾರಾಟಗಾರರು", noResults: "ಏನೂ ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ಪದ ಪ್ರಯತ್ನಿಸಿ.",
      o1T: "GoBaz ನಲ್ಲಿ ಮಾರಾಟ ಮಾಡಿ", o1S: "ನಿಮ್ಮ ಅಂಗಡಿ ಅಥವಾ ಮನೆಯಿಂದಲೇ ವಿಜಯಪುರದ ಖರೀದಿದಾರರನ್ನು ತಲುಪಿ.", o2T: "ನಿಮ್ಮ ಮನೆಯಲ್ಲೇ ರೊಟ್ಟಿ", o2S: "ಸಮಾರಂಭಕ್ಕೆ ಅಥವಾ ಪ್ರತಿದಿನಕ್ಕೆ ಅಡುಗೆಯವರು",
      o3T: "ಬಾಡಿಗೆ ಮನೆ ಹುಡುಕಿ", o3S: "ಮಾಲೀಕರಿಂದ ನೇರವಾಗಿ ಮನೆ ಮತ್ತು ಜಾಗ", freeAll: "ಸ್ಥಳೀಯ ಮಾರಾಟಗಾರರು", payDirect: "ಮಾರಾಟಗಾರರಿಗೆ ನೇರ ಪಾವತಿ", checked: "ಪರಿಶೀಲಿತ ಪಟ್ಟಿಗಳು", city: "ವಿಜಯಪುರ", grocery: "ದಿನಸಿ", groceryS: "ಹತ್ತಿರದ ಕಿರಾಣಿ ಅಂಗಡಿಗಳು",
      estate: "ಮನೆ ಮತ್ತು ಜಾಗ", estateS: "ಬಾಡಿಗೆ, ಖರೀದಿ, ಪ್ಲಾಟ್", homemade: "ಮನೆಯಲ್ಲೇ ತಯಾರಿಸಿದ್ದು", homemadeS: "ಮನೆ ಅಡುಗೆ ಮತ್ತು ಸೇವೆ",
      beauty: "ಸೌಂದರ್ಯ ಮತ್ತು ಸಲೂನ್", food: "ಆಹಾರ ವಿತರಣೆ", classes: "ತರಗತಿ ಮತ್ತು ಕ್ರೀಡೆ", soon: "ಶೀಘ್ರದಲ್ಲಿ",
      shopsNear: "ಸ್ಥಳೀಯ ಅಂಗಡಿಗಳು", homeNear: "ಮನೆಯಲ್ಲೇ ತಯಾರಿಸಿದ್ದು", homeNearS: "ಅವರ ಮನೆಯಲ್ಲಿ ಅಥವಾ ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ",
      newListings: "ಹೊಸ ಮನೆ ಮತ್ತು ಜಾಗ", seeAll: "ಎಲ್ಲಾ ನೋಡಿ", sellT: "ಅಂಗಡಿ, ಆಸ್ತಿ ಅಥವಾ ಮನೆ ಉದ್ಯಮ ಇದೆಯೇ? GoBaz ನಲ್ಲಿ ಸೇರಿಸಿ",
      sellP: "ನಿಮ್ಮ ಪ್ರದೇಶದ ಖರೀದಿದಾರರನ್ನು ತಲುಪಿ. ಆರ್ಡರ್ ಮತ್ತು ವಿನಂತಿಗಳು ನೇರವಾಗಿ ನಿಮಗೆ ಬರುತ್ತವೆ.", startSelling: "ಮಾರಾಟ ಆರಂಭಿಸಿ",
      home: "ಮುಖಪುಟ", sell: "ಮಾರಿ", me: "ನನ್ನ GoBaz", all: "ಎಲ್ಲಾ", delivery: "ಮನೆಗೆ ತಲುಪಿಸುವಿಕೆ", pickup: "ಅಂಗಡಿಯಿಂದ ತೆಗೆದುಕೊಳ್ಳಿ", upi: "UPI ಪಾವತಿ",
      worksHome: "ಮನೆಯಿಂದ ಕೆಲಸ", comesHome: "ನಿಮ್ಮ ಮನೆಗೆ ಬರುತ್ತಾರೆ", verified: "ಫೋನ್ ಪರಿಶೀಲಿತ", from: "ಇಂದ",
      visit: "ನಿಮ್ಮ ಮನೆಗೆ ಬರುತ್ತಾರೆ", homeFood: "ಮನೆ ಅಡುಗೆ", pickles: "ಉಪ್ಪಿನಕಾಯಿ", catering: "ಸಮಾರಂಭದ ಅಡುಗೆ", tailoring: "ಟೈಲರಿಂಗ್ ಮತ್ತು ಮೆಹೆಂದಿ",
      rent: "ಬಾಡಿಗೆ", buy: "ಖರೀದಿ", plot: "ಪ್ಲಾಟ್", perMonth: "/ ತಿಂಗಳು", bhk: "BHK", sqft: "ಚ.ಅಡಿ",
      add: "ಸೇರಿಸಿ", item: "ವಸ್ತು", items: "ವಸ್ತುಗಳು", viewCart: "ಮುಂದುವರಿಸಿ", checkout: "ಆರ್ಡರ್", yourName: "ನಿಮ್ಮ ಹೆಸರು", phone: "ಫೋನ್ ಸಂಖ್ಯೆ (ವಾಟ್ಸಾಪ್)",
      address: "ವಿಳಾಸ", noteL: "ಅಂಗಡಿಗೆ ಸೂಚನೆ (ಐಚ್ಛಿಕ)", payHow: "ಹೇಗೆ ಪಾವತಿಸುತ್ತೀರಿ?", payWa: "ತಲುಪಿದಾಗ ನಗದು ಅಥವಾ UPI",
      payUpi: "ಈಗಲೇ UPI ಮೂಲಕ ಅಂಗಡಿಗೆ ಪಾವತಿಸಿ", placeOrder: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆರ್ಡರ್ ಕಳುಹಿಸಿ", total: "ಒಟ್ಟು",
      orderSent: "ಆರ್ಡರ್ ಕಳುಹಿಸಲಾಗಿದೆ!", orderSentP: "ಅಂಗಡಿಯವರು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸುತ್ತಾರೆ. GoBaz ಯಾವುದೇ ಶುಲ್ಕ ಪಡೆಯುವುದಿಲ್ಲ.",
      payNow: "ಪಾವತಿಸಲು UPI ಆಪ್ ತೆರೆಯಿರಿ", backHome: "ಮುಖಪುಟಕ್ಕೆ", about: "ಮಾಹಿತಿ", priceList: "ದರ ಪಟ್ಟಿ",
      ask: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕೇಳಿ", askQuote: "ದರ ಕೇಳಿ", howMany: "ಎಷ್ಟು ಬೇಕು?", when: "ಯಾವಾಗ?", message: "ಸಂದೇಶ (ಐಚ್ಛಿಕ)",
      today: "ಇಂದು", tomorrow: "ನಾಳೆ", thisWeek: "ಈ ವಾರ", later: "ನಂತರ", sent: "ವಿನಂತಿ ಕಳುಹಿಸಲಾಗಿದೆ!",
      sentP: "ಮಾರಾಟಗಾರರು ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು GoBaz ನಲ್ಲಿ ನೋಡಿ ನಿಮಗೆ ಕರೆ ಅಥವಾ ಸಂದೇಶ ಮಾಡುತ್ತಾರೆ.", sendReq: "ವಿನಂತಿ ಕಳುಹಿಸಿ", orDirect: "ಅಥವಾ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ", contactPref: "ಹೇಗೆ ಸಂಪರ್ಕಿಸಬೇಕು?", byCall: "ಫೋನ್ ಕರೆ", byWa: "ವಾಟ್ಸಾಪ್", question: "ಪ್ರಶ್ನೆ ಇದೆಯೇ?", questionS: "ಅಂಗಡಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ. ಅವರು GoBaz ನಲ್ಲಿ ನೋಡುತ್ತಾರೆ.", sendMsg: "ಸಂದೇಶ ಕಳುಹಿಸಿ", newReq: "ಹೊಸದು", replied: "ಉತ್ತರಿಸಲಾಗಿದೆ", closed: "ಮುಗಿದಿದೆ", markReplied: "ಉತ್ತರಿಸಿದೆ", markClosed: "ಮುಚ್ಚಿ", newCount: "ಹೊಸ ವಿನಂತಿಗಳು", newOne: "ಹೊಸ ವಿನಂತಿ", call: "ಕರೆ ಮಾಡಿ", interested: "ನನಗೆ ಆಸಕ್ತಿ ಇದೆ",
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
      inst: "ಆಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ", instT: "GoBaz ಆಪ್ ಪಡೆಯಿರಿ", instS: "ಒಂದೇ ಟ್ಯಾಪ್. ಪ್ಲೇ ಸ್ಟೋರ್ ಬೇಕಿಲ್ಲ, ಸಾಮಾನ್ಯ ಆಪ್‌ನಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ.", instNow: "ಈಗ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ", later: "ನಂತರ",
      iosT: "GoBaz ಅನ್ನು ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ", ios1: "ಶೇರ್ ಬಟನ್ ಒತ್ತಿ", ios1s: "Safari ಕೆಳಭಾಗದಲ್ಲಿ (ಬಾಣದ ಗುರುತಿನ ಚೌಕ)", ios2: "“Add to Home Screen” ಆಯ್ಕೆಮಾಡಿ", ios2s: "ಕಾಣದಿದ್ದರೆ ಪಟ್ಟಿಯನ್ನು ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ", ios3: "“Add” ಒತ್ತಿ", ios3s: "ಈಗ GoBaz ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಿಂದ ಆಪ್‌ನಂತೆ ತೆರೆಯುತ್ತದೆ",
      andT: "GoBaz ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ", and1: "ಮೆನು ⋮ ಒತ್ತಿ", and1s: "ಬ್ರೌಸರ್‌ನ ಮೇಲಿನ ಬಲಭಾಗ", and2: "“Install app” ಅಥವಾ “Add to Home screen” ಆಯ್ಕೆಮಾಡಿ", and3: "“Install” ಒತ್ತಿ",
      wvT: "ಮೊದಲು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ", wvP: "ವಾಟ್ಸಾಪ್, ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ಅಥವಾ ಫೇಸ್‌ಬುಕ್ ಒಳಗಿನಿಂದ ಆಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಆಗುವುದಿಲ್ಲ. ಈ ಪುಟವನ್ನು Chrome (ಆಂಡ್ರಾಯ್ಡ್) ಅಥವಾ Safari (ಐಫೋನ್) ನಲ್ಲಿ ತೆರೆದು ಮತ್ತೆ ಇನ್‌ಸ್ಟಾಲ್ ಒತ್ತಿ.", copy: "ಲಿಂಕ್ ನಕಲಿಸಿ", copied: "ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ", installed: "GoBaz ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿದೆ. ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ನೋಡಿ.", already: "ನೀವು ಈಗಾಗಲೇ GoBaz ಆಪ್ ಬಳಸುತ್ತಿದ್ದೀರಿ.",
      soonT: "GoBaz ಶೀಘ್ರದಲ್ಲೇ ವಿಜಯಪುರದಲ್ಲಿ", soonP: "ಅಂಗಡಿಗಳು, ಮನೆ ಅಡುಗೆಯವರು ಮತ್ತು ಮನೆಗಳು ಈಗ ಸೇರುತ್ತಿವೆ. ಸ್ವಲ್ಪ ಸಮಯದಲ್ಲಿ ಮತ್ತೆ ನೋಡಿ.", free: "GoBaz ಖರೀದಿದಾರರು ಮತ್ತು ಸ್ಥಳೀಯ ಮಾರಾಟಗಾರರನ್ನು ಜೋಡಿಸುತ್ತದೆ", payNote: "ನೀವು ಅಂಗಡಿಗೆ ನೇರವಾಗಿ ಪಾವತಿಸುತ್ತೀರಿ. GoBaz ಯಾವುದೇ ಕಮಿಷನ್ ಪಡೆಯುವುದಿಲ್ಲ.", introT: "GoBaz ಗೆ ಸ್ವಾಗತ", introP: "GoBaz ನಿಮ್ಮನ್ನು ವಿಜಯಪುರದ ಕಿರಾಣಿ ಅಂಗಡಿಗಳು, ಮನೆ ಅಡುಗೆಯವರು, ಸಹಾಯಕರು ಮತ್ತು ಆಸ್ತಿ ಮಾಲೀಕರೊಂದಿಗೆ ಜೋಡಿಸುತ್ತದೆ. ಹತ್ತಿರದಲ್ಲಿ ಬೇಕಾದ್ದನ್ನು ಹುಡುಕಿ, ಆರ್ಡರ್ ಅಥವಾ ವಿನಂತಿ ಕಳುಹಿಸಿ, ಮಾರಾಟಗಾರರೊಂದಿಗೆ ನೇರವಾಗಿ ವ್ಯವಹರಿಸಿ.", introOk: "ಸರಿ", empty: "ಇನ್ನೂ ಏನೂ ಇಲ್ಲ.", mode: "ತಲುಪಿಸಬೇಕೇ ಅಥವಾ ಬಂದು ತೆಗೆದುಕೊಳ್ಳುವಿರಾ?",
    },
  };
  const t = (k) => (T[lang] && T[lang][k]) || T.en[k] || k;
  const CAT = { grocery: "grocery", bakery: "Bakery", home_food: "homeFood", pickles: "pickles", catering: "catering", tailoring: "tailoring", mehendi: "Mehendi", beauty: "beauty", other: "Other" };
  const catName = (c) => t(CAT[c] || c);

  // ---------- icons (inline SVG, no external files) ----------
  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    cart: '<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
    house: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    pot: '<path d="M4 11h16v3a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"/><path d="M2 11h20"/><path d="M9 7c0-1.5 1-2 1-3.5M14 7c0-1.5 1-2 1-3.5"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
    food: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3"/><path d="M17 21V3c-2.5 0-4 2.5-4 6v5h4"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v9h14v-9"/><path d="M10 21v-5h4v5"/>',
    megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 5V5L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 8a5 5 0 0 1 0 8"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    down: '<path d="m6 9 6 6 6-6"/>', back: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 6 6 6-6 6"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
  };
  const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
  const LOGO = `<span class="logo"><span class="g">Go</span><span class="b">Baz</span></span>`;
  const myArea = () => LS.get("area", "");
  // Cities: add more here when GoBaz launches there. Listings get city "Vijayapura" on the server for now.
  const CITIES = [{ id: "Vijayapura", kn: "ವಿಜಯಪುರ" }];
  const myCity = () => { const c = LS.get("city", "Vijayapura"); return CITIES.find((x) => x.id === c) || CITIES[0]; };
  const cityName = () => (lang === "kn" ? myCity().kn : myCity().id);

  // ---------- helpers ----------
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
  const initials = (s) => String(s || "?").split(/[\s,']+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const waNum = (n) => { const d = String(n || "").replace(/\D/g, ""); return d.length === 10 ? "91" + d : d; };
  const waLink = (n, text) => "https://wa.me/" + waNum(n) + "?text=" + encodeURIComponent(text);
  const fileUrl = (rec, f, thumb) => (f ? pb.files.getURL(rec, f, thumb ? { thumb } : {}) : "");
  const avatar = (r) => r.photo ? `<span class="av"><img src="${esc(fileUrl(r, r.photo, "400x300"))}" alt=""></span>` : `<span class="av">${esc(initials(r.name))}</span>`;
  const langBtn = () => `<button class="lang" onclick="BZ.toggleLang()">${lang === "en" ? "ಕನ್ನಡ" : "EN"}</button>`;
  const top = (title, sub, back = true) => `<header class="top"><div class="row">${back ? `<button class="back" onclick="history.length>1?history.back():location.hash='#/'" aria-label="Back">${icon("back")}</button>` : ""}
    <div class="tt"><h1>${title}</h1>${sub ? `<div class="sub">${sub}</div>` : ""}</div>${langBtn()}</div></header>`;
  const searchBox = (q) => `<form class="search" role="search" onsubmit="event.preventDefault();location.hash='#/search?q='+encodeURIComponent(this.q.value.trim())">${icon("search")}
    <input name="q" type="search" value="${esc(q || "")}" placeholder="${esc(t("searchPh"))}" aria-label="${esc(t("search"))}" enterkeyhint="search"></form>`;
  const homeTop = () => `<header class="top home"><div class="row"><div style="flex:1;min-width:0">${LOGO}
    <button class="loc" onclick="location.hash='#/city'" style="margin-top:6px">${icon("pin")}<span class="l2">${esc(cityName())}${icon("down")}</span></button></div>${langBtn()}</div>
    ${searchBox()}</header>`;
  const nav = (on) => `<nav class="bottom">
    <a href="#/" class="${on === "home" ? "on" : ""}">${icon("home")}${t("home")}</a>
    <a href="#/search" class="${on === "search" ? "on" : ""}">${icon("search")}${t("search")}</a>
    <a href="#/sell" class="sell ${on === "sell" ? "on" : ""}">${icon("plus")}${t("sell")}</a>
    <a href="#/me" class="${on === "me" ? "on" : ""}">${icon("user")}${t("me")}</a></nav>`;
  const page = (html) => { $app.innerHTML = html; window.scrollTo(0, 0); };
  // On the public website before the backend is live, show "launching soon" instead of an error.
  const fail = (e) => { console.error(e);
    const offlineApi = e && e.status === 0 && window.GOBAZ_API !== location.origin && navigator.onLine;
    page(top("GoBaz") + `<main>${offlineApi ? `<div class="card" style="text-align:center;padding:28px 18px"><img src="icons/icon-192.png" width="72" height="72" alt="" style="border-radius:18px"><h2 style="justify-content:center">${t("soonT")}</h2><p class="m">${t("soonP")}</p><a class="btn" href="../" style="margin-top:14px">go2bazar.in</a><p class="m" style="font-size:11px;opacity:.55;margin:12px 0 0">${esc(location.origin)} → ${esc(window.GOBAZ_API)} · ${esc((e && e.message) || "")}</p></div>` : `<div class="note err">${t("loadErr")}</div>`}</main>` + nav()); };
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
    ${p.photos && p.photos.length ? `<span class="av" style="width:64px;height:64px"><img src="${esc(fileUrl(p, p.photos[0], "600x400"))}" alt=""></span>` : `<span class="av" style="width:64px;height:64px">${icon("house")}</span>`}
    <div style="flex:1"><span class="bd o">${t(p.deal)}</span><div class="t" style="margin-top:4px">${esc(p.title)}</div>
    <div class="m">${esc(p.area)}${p.size_sqft ? " · " + p.size_sqft.toLocaleString("en-IN") + " " + t("sqft") : ""}</div>
    <div style="font-weight:700;color:var(--orange-dark)">${propPrice(p)}</div></div></div></a>`;
  const list = (c, o) => pb.collection(c).getList(1, (o && o.per) || 50, Object.assign({ sort: "-created" }, o || {}));

  // ---------- cart (kept on the phone) ----------
  const cartOf = (shopId) => LS.get("cart:" + shopId, {});
  const setCart = (shopId, c) => LS.set("cart:" + shopId, c);

  // ---------- screens ----------
  const inArea = (arr) => { const a = myArea().toLowerCase(); return a ? arr.filter((x) => (x.area || "").toLowerCase() === a) : arr; };
  const areaChip = (back) => `<a class="chip ${myArea() ? "on" : ""}" href="#/area?back=${encodeURIComponent(back)}">${icon("pin")}${esc(myArea() || t("allAreas"))} ▾</a>`;
  const byArea = (arr) => { const a = myArea().toLowerCase(); return a ? [...arr].sort((x, y) => (y.area.toLowerCase() === a) - (x.area.toLowerCase() === a)) : arr; };
  async function home() {
    page(homeTop() + `<main class="loading">…</main>` + nav("home"));
    try {
      const [shops, homes, props] = await Promise.all([
        list("shops", { filter: "status='approved' && kind='shop'", per: 20 }),
        list("shops", { filter: "status='approved' && kind!='shop'", per: 20 }),
        list("properties", { filter: "status='approved'", per: 3 }),
      ]);
      const cat = (href, ic, tone, title, sub, soon) => `<a class="cat ${soon ? "soon" : ""}" ${soon ? 'aria-disabled="true"' : `href="${href}"`}>
        <span class="ic ${tone}">${icon(ic)}</span><b>${title}</b>${sub ? `<small>${sub}</small>` : ""}${soon ? `<span class="tag">${t("soon")}</span>` : ""}</a>`;
      const offer = (cls, art, title, sub, cta, href) => `<a class="offer ${cls}" href="${href}"><div><b>${title}</b><span>${sub}</span></div><span class="go">${cta} ›</span><svg class="i art" viewBox="0 0 24 24">${ICONS[art]}</svg></a>`;
      const mini = (s) => `<a class="mini" href="#/shop/${s.id}">${avatar(s)}<b>${esc(s.name)}</b><span>${esc(s.area)}</span>${s.price_from ? `<div class="p">${esc(s.price_from)}</div>` : ""}</a>`;
      page(homeTop() + `<main>
        ${LS.get("introSeen", 0) ? "" : `<div class="intro"><b>${t("introT")}</b><p>${t("introP")}</p><button class="chip on" onclick="BZ.introOk(this)">${t("introOk")}</button></div>`}
        <div class="offers">
          ${offer("o1", "tag", t("o1T"), t("o1S"), t("startSelling"), "#/sell")}
          ${offer("o2", "pot", t("o2T"), t("o2S"), t("seeAll"), "#/homemade?f=visit")}
          ${offer("o3", "house", t("o3T"), t("o3S"), t("seeAll"), "#/property")}
        </div>
        ${installCard()}
        <h2>${t("shopBy")}</h2>
        <div class="cats">
          ${cat("#/grocery", "cart", "t-gr", t("grocery"), "")}
          ${cat("#/property", "house", "t-bl", t("estate"), "")}
          ${cat("#/homemade", "pot", "t-or", t("homemade"), "")}
          ${cat("", "scissors", "t-pk", t("beauty"), "", true)}
          ${cat("", "food", "t-pe", t("food"), "", true)}
          ${cat("", "ball", "t-vi", t("classes"), "", true)}
        </div>
        <h2>${t("shopsNear")} <a href="#/grocery">${t("seeAll")}</a></h2>
        <div class="hscroll">${shops.items.map(mini).join("") || `<div class="empty">${t("empty")}</div>`}</div>
        <h2>${t("homeNear")} <a href="#/homemade">${t("seeAll")}</a></h2><div class="hint">${t("homeNearS")}</div>
        <div class="hscroll">${homes.items.map(mini).join("") || `<div class="empty">${t("empty")}</div>`}</div>
        <h2>${t("newListings")} <a href="#/property">${t("seeAll")}</a></h2>
        ${props.items.map(propCard).join("") || `<div class="empty">${t("empty")}</div>`}
        <div class="banner"><b>${t("sellT")}</b><p>${t("sellP")}</p><a class="btn" style="display:inline-flex;width:auto;padding:10px 18px" href="#/sell">${t("startSelling")}</a></div>
        <div class="trust"><div>${icon("tag")}${t("freeAll")}</div><div>${icon("chat")}${t("payDirect")}</div><div>${icon("shield")}${t("checked")}</div></div>
      </main>` + nav("home"));
    } catch (e) { fail(e); }
  }

  async function areaPick(q) {
    const back = q.back || "#/grocery";
    try {
      const [a, b] = await Promise.all([pb.collection("shops").getFullList({ filter: "status='approved'", fields: "area" }), pb.collection("properties").getFullList({ filter: "status='approved'", fields: "area" })]);
      const areas = [...new Set([...a, ...b].map((x) => x.area.trim()).filter(Boolean))].sort();
      const cur = myArea();
      BZ.areaBack = back;
      page(top(t("chooseArea"), esc(cityName())) + `<main><div class="areas">
        <button class="${cur ? "" : "on"}" onclick="BZ.setArea('')">${icon("pin")}${t("allAreas")}</button>
        ${areas.map((x) => `<button class="${cur === x ? "on" : ""}" onclick="BZ.setArea(this.dataset.a)" data-a="${esc(x)}">${icon("pin")}${esc(x)}</button>`).join("")}</div></main>` + nav("home"));
    } catch (e) { fail(e); }
  }
  BZ.introOk = (el) => { LS.set("introSeen", 1); const c = el.closest(".intro"); if (c) c.remove(); };
  BZ.setArea = (a) => { LS.set("area", a); location.hash = BZ.areaBack || "#/grocery"; };
  function cityPick() {
    page(top(t("chooseCity"), "") + `<main><div class="areas">
      ${CITIES.map((c) => `<button class="${myCity().id === c.id ? "on" : ""}" onclick="BZ.setCity('${c.id}')">${icon("pin")}<span style="flex:1">${esc(lang === "kn" ? c.kn : c.id)}</span><span class="bd">${t("liveCity")}</span></button>`).join("")}
      </div><div class="note" style="margin-top:16px">${t("moreCities")}</div></main>` + nav("home"));
  }
  BZ.setCity = (c) => { LS.set("city", c); LS.set("area", ""); location.hash = "#/"; };

  async function search(q) {
    const term = (q.q || "").trim();
    page(top(t("search"), "") + `<main>${searchBox(term)}<div id="res" class="loading">${term ? "…" : ""}</div></main>` + nav("search"));
    const input = document.querySelector(".search input"); if (!term) { input.focus(); document.getElementById("res").innerHTML = `<h2>${t("popular")}</h2><div class="chips" style="flex-wrap:wrap">${["rotti", "rice", "dal", "pickle", "catering", "mehendi", "2 BHK", "plot"].map((w) => `<a class="chip" href="#/search?q=${encodeURIComponent(w)}">${esc(w)}</a>`).join("")}</div>`; return; }
    try {
      const like = (fields) => pb.filter(fields.map((f) => f + "~{:q}").join(" || "), { q: term });
      const [shops, items, props] = await Promise.all([
        pb.collection("shops").getList(1, 20, { filter: "status='approved' && (" + like(["name", "tagline", "area", "about"]) + ")" }),
        pb.collection("items").getList(1, 30, { filter: "shop.status='approved' && (" + like(["name", "name_kn", "section"]) + ")", expand: "shop" }),
        pb.collection("properties").getList(1, 20, { filter: "status='approved' && (" + like(["title", "area", "about"]) + ")" }),
      ]);
      const seen = new Set(shops.items.map((x) => x.id));
      const viaItems = []; items.items.forEach((it) => { const sh = it.expand && it.expand.shop; if (sh && !seen.has(sh.id)) { seen.add(sh.id); viaItems.push(Object.assign({}, sh, { tagline: it.name + " · " + money(it.price) + (it.unit ? " / " + it.unit : "") })); } });
      const all = [...shops.items, ...viaItems];
      document.getElementById("res").className = "";
      document.getElementById("res").innerHTML = (all.length ? `<h2>${t("shops")}</h2>` + all.map(shopCard).join("") : "") +
        (props.items.length ? `<h2>${t("estate")}</h2>` + props.items.map(propCard).join("") : "") +
        (all.length || props.items.length ? "" : `<div class="empty">${t("noResults")}</div>`);
    } catch (e) { fail(e); }
  }

  async function grocery(q) {
    const f = q.f || "all";
    try {
      const r = await list("shops", { filter: "status='approved' && kind='shop'", sort: "name" });
      const items = inArea(r.items).filter((s) => f === "all" || (f === "delivery" && s.delivery) || (f === "pickup" && s.pickup) || (f === "upi" && s.upi_id));
      const chip = (k) => `<a class="chip ${f === k ? "on" : ""}" href="#/grocery?f=${k}">${t(k)}</a>`;
      page(top(t("grocery"), t("groceryS")) + `<main><div class="chips">${areaChip("#/grocery")}${["all", "delivery", "pickup", "upi"].map(chip).join("")}</div>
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
      page(top(t("homemade"), t("homeNearS")) + `<main><div class="chips">${areaChip("#/homemade")}${Object.keys(match).map(chip).join("")}</div>
        ${inArea(r.items).filter(match[f] || match.all).map(shopCard).join("") || `<div class="empty">${t("empty")}</div>`}
        <div class="banner"><b>${t("kHome")}?</b><p>${t("sellP")}</p><a class="btn" style="display:inline-flex;width:auto;padding:10px 18px" href="#/sell?k=home">${t("startSelling")}</a></div></main>` + nav("home"));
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
        <h2>${t("question")}</h2>
        ${BZ.qSent === s.id ? `<div class="note ok"><b>${t("sent")}</b><br>${t("sentP")}</div>` : `<form class="card" onsubmit="BZ.ask(event,'${s.id}')"><p class="hint" style="margin:0 0 10px">${t("questionS")}</p>
          ${custFields()}${prefField()}<label class="f">${t("message")} *<textarea name="message" rows="2" required maxlength="400"></textarea></label>
          <button class="btn alt" id="go">${t("sendMsg")}</button></form>`}
        <div style="height:70px"></div></main>
        ${n ? `<a class="btn cartbar" href="#/checkout/${s.id}"><span>${n} ${t(n === 1 ? "item" : "items")} · ${money(total)}</span><span>${t("viewCart")} ›</span></a>` : ""}` + nav("home"));
    };
    BZ.ask = async (ev, sid) => { ev.preventDefault(); const f = ev.target; const c = custValues(f); if (!c) return;
      document.getElementById("go").disabled = true;
      try { await pb.collection("enquiries").create({ shop: sid, name: c.name, phone: c.phone, message: reqMessage(f.message.value) }); BZ.qSent = sid; const y = scrollY; draw(); scrollTo(0, y); }
      catch (e) { document.getElementById("go").disabled = false; alertBox(errMsg(e)); } };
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
          ${prefField()}
          <label class="f">${t("message")}<textarea name="message" rows="2"></textarea></label>
          <button class="btn" id="go">${t("sendReq")}</button></form>
        ${directLinks(s.whatsapp, "Hello " + s.name + ", I found you on GoBaz.")}`}
        ${["home_food", "pickles", "catering"].includes(s.category) ? `<div class="note">${t("fssai")}${s.fssai ? " FSSAI: " + esc(s.fssai) : ""}</div>` : ""}
      </main>` + nav("home"));
    };
    BZ.when = (w) => { const f = document.querySelector("form"); st.qty = f ? f.qty.value : st.qty; st.when = w; draw(); };
    BZ.sendQuote = async (ev) => {
      ev.preventDefault(); const f = ev.target;
      const c = custValues(f); if (!c) return;
      document.getElementById("go").disabled = true;
      try { await pb.collection("enquiries").create({ shop: s.id, name: c.name, phone: c.phone, qty: Number(f.qty.value) || 0, when: T.en[st.when], message: reqMessage(f.message.value) }); st.sent = true; draw(); }
      catch (e) { document.getElementById("go").disabled = false; alertBox(errMsg(e)); }
    };
    draw();
  }

  // contact preference + optional direct links (WhatsApp / call) shown under request forms
  const prefField = () => { const p = LS.get("pref", "call"); return `<div style="font-size:13px;font-weight:600;color:var(--muted);margin-bottom:6px">${t("contactPref")}</div>
    <div class="seg"><button type="button" class="${p === "call" ? "on" : ""}" onclick="BZ.pref('call')">${t("byCall")}</button><button type="button" class="${p === "whatsapp" ? "on" : ""}" onclick="BZ.pref('whatsapp')">${t("byWa")}</button></div>`; };
  BZ.pref = (p) => { LS.set("pref", p); document.querySelectorAll(".seg button").forEach((b) => { if (b.getAttribute("onclick") && b.getAttribute("onclick").includes("BZ.pref")) b.classList.toggle("on", b.getAttribute("onclick").includes("'" + p + "'")); }); };
  const directLinks = (num, text) => `<p class="hint" style="margin:14px 0 8px;text-align:center">${t("orDirect")}</p>
    <div class="btnrow"><a class="btn alt" href="tel:+${esc(waNum(num))}">${t("call")}</a><a class="btn alt" href="${esc(waLink(num, text))}" target="_blank" rel="noopener">WhatsApp</a></div>`;
  const reqMessage = (msg) => { const p = LS.get("pref", "call"); return (msg ? msg + "\n" : "") + "[Contact by " + (p === "whatsapp" ? "WhatsApp" : "phone call") + "]"; };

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
          const upi = st.pay === "upi" && s.upi_id ? `upi://pay?pa=${encodeURIComponent(s.upi_id)}&pn=${encodeURIComponent(s.name)}&am=${st.done.total}&cu=INR&tn=${encodeURIComponent("GoBaz order")}` : "";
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
          <p class="hint" style="margin:0 0 12px">${t("payNote")}</p>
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
          const text = `New order from GoBaz (#${o.id.slice(-6)})\n` + o.lines.map((l) => `• ${l.name} × ${l.qty} = ₹${l.price * l.qty}`).join("\n") +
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
      page(top(t("estate"), t("estateS")) + `<main><div class="chips">${areaChip("#/property?d=" + d)}${["rent", "buy", "plot"].map((k) => `<a class="chip ${d === k ? "on" : ""}" href="#/property?d=${k}">${t(k)}</a>`).join("")}</div>
        ${inArea(r.items).map(propCard).join("") || `<div class="empty">${t("empty")}</div>`}</main>` + nav("home"));
    } catch (e) { fail(e); }
  }

  async function property(id) {
    try {
      const p = await pb.collection("properties").getOne(id);
      let sent = false;
      const draw = () => page(top(esc(p.title), esc(p.area)) + `<main>
        ${p.photos && p.photos.length ? `<div class="hscroll">${p.photos.map((f) => `<img class="photo" style="width:85%" src="${esc(fileUrl(p, f, "600x400"))}" alt="">`).join("")}</div>` : `<div class="photo">${icon("house")}</div>`}
        <div style="margin-top:12px"><span class="bd o">${t(p.deal)}</span>${p.verified ? ` <span class="bd grey">✓ ${t("verified")}</span>` : ""}</div>
        <div style="font-size:22px;font-weight:800;color:var(--orange-dark);margin-top:6px">${propPrice(p)}</div>
        <div class="kv">${p.bedrooms ? `<div>${t("bhk")}<b>${p.bedrooms}</b></div>` : ""}${p.size_sqft ? `<div>${t("sqft")}<b>${p.size_sqft.toLocaleString("en-IN")}</b></div>` : ""}</div>
        ${p.about ? `<p>${esc(p.about)}</p>` : ""}
        ${sent ? `<div class="note ok"><b>${t("sent")}</b><br>${t("sentP")}</div>` : `
        <form class="card" onsubmit="BZ.interest(event)"><b>${t("interested")}</b><div style="height:10px"></div>${custFields()}
          ${prefField()}
          <label class="f">${t("message")}<textarea name="message" rows="2"></textarea></label>
          <button class="btn" id="go">${t("sendReq")}</button></form>
        ${directLinks(p.whatsapp, "Hello, I saw your " + p.title + " in " + p.area + " on GoBaz. Is it available?")}`}
      </main>` + nav("home"));
      BZ.interest = async (ev) => {
        ev.preventDefault(); const f = ev.target; const c = custValues(f); if (!c) return;
        document.getElementById("go").disabled = true;
        try { await pb.collection("enquiries").create({ property: p.id, name: c.name, phone: c.phone, message: reqMessage(f.message.value) }); sent = true; draw(); }
        catch (e) { document.getElementById("go").disabled = false; alertBox(errMsg(e)); }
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
      <p style="text-align:center"><a style="color:var(--orange-dark);font-weight:600" href="#/${next}?auth=${mode === "signup" ? "login" : "signup"}">${mode === "signup" ? t("haveAcc") : t("noAcc")}</a></p>
      ${canOfferInstall() ? `<button class="btn alt" onclick="BZ.install()">${t("inst")}</button>` : ""}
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
      const kind = (key, ic, tone, title, sub, soon) => `<a class="cat ${soon ? "soon" : ""}" ${soon ? "" : `href="#/sell?k=${key}"`}><span class="ic ${tone}">${icon(ic)}</span><b>${t(title)}</b><small>${t(sub)}</small>${soon ? `<span class="tag">${t("soon")}</span>` : ""}</a>`;
      return page(top(t("sell"), t("free")) + `<main><h2>${t("whatSell")}</h2><div class="cats" style="grid-template-columns:1fr 1fr">
        ${kind("shop", "store", "t-gr", "kShop", "kShopS")}${kind("home", "pot", "t-or", "kHome", "kHomeS")}${kind("property", "house", "t-bl", "kProp", "kPropS")}${kind("", "megaphone", "t-vi", "kAd", "kAdS", true)}</div>
        <div class="trust"><div>${icon("tag")}${t("freeAll")}</div><div>${icon("chat")}${t("payDirect")}</div><div>${icon("shield")}${t("checked")}</div></div></main>` + nav("sell"));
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
        list("enquiries", { filter: pb.filter("shop.owner={:u} || property.owner={:u}", { u: u.id }), per: 50, expand: "shop,property", sort: "-created" }),
      ]);
      const newEnq = enq.items.filter((e) => (e.status || "new") === "new").length;
      const stat = (s) => `<span class="bd ${s === "approved" ? "" : "o"}">${t(s || "pending")}</span>`;
      const ordBtns = (o) => ["accepted", "ready", "done", "cancelled"].map((s) => `<button class="chip ${o.status === s ? "on" : ""}" onclick="BZ.ostat('${o.id}','${s}')">${t(s === "accepted" ? "accept" : s === "cancelled" ? "cancel" : s)}</button>`).join("");
      page(top(t("me"), esc(u.name || u.email)) + `<main>
        ${q.new ? `<div class="note ok">${t("submitted")}</div>` : ""}
        ${newEnq ? `<div class="note" style="font-weight:700">${newEnq} ${t(newEnq === 1 ? "newOne" : "newCount")}</div>` : ""}
        ${enq.items.length ? `<h2>${t("enquiries")}</h2>` + enq.items.map((e) => { const tgt = e.expand && (e.expand.shop ? e.expand.shop.name : e.expand.property ? e.expand.property.title : ""); const st = e.status || "new";
          return `<div class="card" style="${st === "new" ? "border-color:var(--orange)" : ""}"><div class="head"><div style="flex:1"><div class="t">${esc(e.name)}</div>
          <div class="m">${esc(tgt || "")} · ${new Date(e.created.replace(" ", "T")).toLocaleString("en-IN")}</div>
          ${e.qty ? `<div class="m">${t("howMany")} ${e.qty}</div>` : ""}${e.when ? `<div class="m">${t("when")} ${esc(e.when)}</div>` : ""}
          ${e.message ? `<div style="margin-top:6px;white-space:pre-line">${esc(e.message)}</div>` : ""}</div>
          <span class="bd ${st === "new" ? "o" : "grey"}">${t(st === "new" ? "newReq" : st)}</span></div>
          <div class="chips" style="margin:10px 0 0;flex-wrap:wrap"><a class="chip" href="tel:+${esc(waNum(e.phone))}">${t("call")} ${esc(e.phone)}</a>
          <a class="chip" href="${esc(waLink(e.phone, "Hello " + e.name + ", thanks for your request on GoBaz."))}" target="_blank" rel="noopener">WhatsApp</a>
          ${st !== "replied" ? `<button class="chip" onclick="BZ.estat('${e.id}','replied')">${t("markReplied")}</button>` : ""}
          ${st !== "closed" ? `<button class="chip" onclick="BZ.estat('${e.id}','closed')">${t("markClosed")}</button>` : ""}</div></div>`; }).join("") : ""}
        <h2>${t("myListings")}</h2>
        ${shops.map((s) => `<div class="card"><div class="head">${avatar(s)}<div style="flex:1"><div class="t">${esc(s.name)}</div><div class="m">${esc(catName(s.category))} · ${esc(s.area)}</div></div>${stat(s.status)}</div>
          <div style="margin-top:10px"><a class="chip" href="#/items/${s.id}">${t("priceList")} ›</a> ${s.status === "approved" ? `<a class="chip" href="#/shop/${s.id}">GoBaz ›</a>` : ""}</div></div>`).join("")}
        ${props.map((p) => `<div class="card"><div class="head"><span class="av">${icon("house")}</span><div style="flex:1"><div class="t">${esc(p.title)}</div><div class="m">${t(p.deal)} · ${propPrice(p)}</div></div>${stat(p.status)}</div></div>`).join("")}
        ${shops.length || props.length ? "" : `<div class="empty">${t("noListings")}<br><br><a class="btn" href="#/sell">${t("startSelling")}</a></div>`}
        ${orders.items.length ? `<h2>${t("orders")}</h2>` + orders.items.map((o) => `<div class="card"><div class="head"><div style="flex:1"><div class="t">${esc(o.name)} · ${esc(o.phone)}</div>
          <div class="m">${esc(o.expand && o.expand.shop ? o.expand.shop.name : "")} · ${new Date(o.created.replace(" ", "T")).toLocaleString("en-IN")}</div>
          <div class="m">${(o.lines || []).map((l) => esc(l.name) + " × " + l.qty).join(", ")}</div><div class="m">${o.mode === "delivery" ? "→ " + esc(o.address) : t("pickup")}</div></div>
          <div class="price">${money(o.total)}</div></div><div class="chips" style="margin:10px 0 0">${ordBtns(o)}<a class="chip" href="${esc(waLink(o.phone, "Hello " + o.name + ", about your GoBaz order:"))}" target="_blank">WhatsApp</a></div></div>`).join("") : ""}

        <div style="height:16px"></div>${canOfferInstall() ? `<button class="btn alt" style="margin-bottom:10px" onclick="BZ.install()">${t("inst")}</button>` : ""}<button class="btn alt" onclick="BZ.logout()">${t("logout")}</button>
      </main>` + nav("me"));
    } catch (e) { fail(e); }
  }
  BZ.estat = async (id, s) => { try { await pb.collection("enquiries").update(id, { status: s }); me({}); } catch (e) { alertBox(errMsg(e)); } };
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

  // ---------- "Install app" (Android: real one-tap prompt; iPhone: 2-tap guide; in-app browsers: open in browser) ----------
  let deferredPrompt = null;
  const ua = navigator.userAgent || "";
  const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isInApp = /FBAN|FBAV|FB_IAB|Instagram|WhatsApp|Line\/|; wv\)|GSA\//.test(ua);
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; document.querySelectorAll(".inst-card").forEach((n) => (n.hidden = false)); });
  window.addEventListener("appinstalled", () => { deferredPrompt = null; LS.set("installed", 1); document.querySelectorAll(".inst-card").forEach((n) => n.remove()); toast(t("installed")); });
  const canOfferInstall = () => !isStandalone() && !LS.get("installed", 0);
  const installCard = () => canOfferInstall() && (Date.now() - LS.get("instHide", 0) > 3 * 864e5) ? `<div class="inst-card">
      <img src="icons/icon-192.png" width="52" height="52" alt="">
      <div style="flex:1;min-width:0"><b>${t("instT")}</b><span>${t("instS")}</span>
      <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" style="width:auto;padding:9px 16px;font-size:14px" onclick="BZ.install()">${t("instNow")}</button>
      <button class="chip" onclick="BZ.instHide(this)">${t("later")}</button></div></div></div>` : "";
  BZ.instHide = (el) => { LS.set("instHide", Date.now()); const c = el.closest(".inst-card"); if (c) c.remove(); };
  const sheet = (html) => {
    const o = document.createElement("div"); o.className = "sheet-bg"; o.onclick = (e) => { if (e.target === o) o.remove(); };
    o.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}<button class="btn alt" style="margin-top:14px" onclick="this.closest('.sheet-bg').remove()">OK</button></div>`;
    document.body.appendChild(o);
  };
  const steps = (arr) => `<ol class="steps">${arr.map(([a, b, ic]) => `<li><span class="n">${ic || ""}</span><div><b>${a}</b>${b ? `<small>${b}</small>` : ""}</div></li>`).join("")}</ol>`;
  const SHARE = `<svg class="i" viewBox="0 0 24 24"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 11v9h14v-9"/></svg>`;
  const ADD = `<svg class="i" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/></svg>`;
  const DOTS = `<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/></svg>`;
  function toast(m) { const n = document.createElement("div"); n.className = "toast"; n.textContent = m; document.body.appendChild(n); setTimeout(() => n.remove(), 2600); }
  BZ.install = async () => {
    if (isStandalone()) return toast(t("already"));
    if (deferredPrompt) {                       // Android Chrome / Edge / Samsung: real install dialog
      deferredPrompt.prompt();
      const res = await deferredPrompt.userChoice.catch(() => ({}));
      deferredPrompt = null;
      if (res && res.outcome === "accepted") LS.set("installed", 1);
      return;
    }
    if (isInApp) return sheet(`<h2 style="margin-top:4px">${t("wvT")}</h2><p class="m">${t("wvP")}</p>
      <button class="btn" onclick="navigator.clipboard&&navigator.clipboard.writeText(location.origin+location.pathname).then(()=>this.textContent='${t("copied")}')">${t("copy")}</button>`);
    if (isIOS) return sheet(`<div style="display:flex;gap:12px;align-items:center"><img src="icons/icon-192.png" width="48" height="48" alt="" style="border-radius:12px"><h2 style="margin:0">${t("iosT")}</h2></div>
      ${steps([[t("ios1"), t("ios1s"), SHARE], [t("ios2"), t("ios2s"), ADD], [t("ios3"), t("ios3s"), "✓"]])}<div class="pointer">↓</div>`);
    sheet(`<div style="display:flex;gap:12px;align-items:center"><img src="icons/icon-192.png" width="48" height="48" alt="" style="border-radius:12px"><h2 style="margin:0">${t("andT")}</h2></div>
      ${steps([[t("and1"), t("and1s"), DOTS], [t("and2"), "", ADD], [t("and3"), "", "✓"]])}`);
  };

  // ---------- router ----------
  BZ.toggleLang = () => { lang = lang === "en" ? "kn" : "en"; LS.set("lang", lang); document.documentElement.lang = lang; route(); };
  function route() {
    const [path, qs] = (location.hash.slice(1) || "/").split("?");
    const q = Object.fromEntries(new URLSearchParams(qs || ""));
    const [, a, b] = path.split("/");
    document.documentElement.lang = lang;
    if (!a) return home();
    if (a === "grocery") return grocery(q);
    if (a === "search") return search(q);
    if (a === "area") return areaPick(q);
    if (a === "city") return cityPick();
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
  if (new URLSearchParams(location.search).get("install")) {
    history.replaceState(null, "", location.pathname + location.hash);
    setTimeout(() => BZ.install(), deferredPrompt ? 0 : 1200);   // give Chrome a moment to offer the install prompt
  }
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
