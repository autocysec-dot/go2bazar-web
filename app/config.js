// Where the BazGo backend (PocketBase) lives.
// - On your PC, PocketBase serves this app itself, so the same address is used.
// - On GitHub Pages / Cloudflare Pages, the app talks to your backend through the Cloudflare Tunnel.
// Change PUBLIC_API to your real backend address before going live.
(function () {
  var PUBLIC_API = "https://api.bazgo.in";
  var h = location.hostname;
  var local = h === "localhost" || h === "127.0.0.1" || /^192\.168\.|^10\.|\.local$/.test(h) || location.port === "8090";
  window.BAZGO_API = local ? location.origin : PUBLIC_API;
})();
