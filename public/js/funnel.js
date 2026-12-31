// Shared by every page on play.mellovibes.io.
//  1. Tags App Store links with where the visitor came from, so App Store Connect can tell installs apart.
//  2. Counts the steps (store, play, game page, newsletter) in Vercel Web Analytics. No cookies, no personal data.
//
// Incoming links:
//  ?ct=meta_jumpshop_a   an ad's own tag. Used exactly as it is on the page it lands on.
//  ?utm_source=tiktok    a post or a bio. Added in front of the link's own tag: tiktok_links, tiktok_landing...
// The source is remembered until the tab closes, so it survives moving between pages.
(function () {
  var GAMES = {
    6850488758: "jump-shop", 6849727998: "mendwell", 6848456851: "orbit-depot",
    6851913691: "kind-regards", 6852853619: "wide-awake"
  };
  var VALID = /^[A-Za-z0-9_-]{1,40}$/;
  var MAX = 40; // Apple's limit for a campaign tag

  var query = new URLSearchParams(location.search);
  var adTag = query.get("ct");
  if (!VALID.test(adTag || "")) adTag = "";
  var source = adTag || (query.get("utm_source") || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, MAX);
  try {
    if (source) sessionStorage.setItem("mv:source", source);
    else source = sessionStorage.getItem("mv:source") || "";
  } catch (e) { /* storage blocked: this page still works, the source is just not remembered */ }
  if (!VALID.test(source)) source = "";

  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var script = document.createElement("script");
  script.defer = true;
  script.src = "/_vercel/insights/script.js";
  document.head.appendChild(script);

  function track(name, data) {
    data.source = source || "direct";
    window.va("event", { name: name, data: data });
  }

  function isStore(a) { return a.hostname === "apps.apple.com"; }

  function tag(a) {
    if (!isStore(a) || a.dataset.tagged) return;
    a.dataset.tagged = "1";
    var url = new URL(a.href);
    var own = url.searchParams.get("ct") || "web";
    if (adTag) url.searchParams.set("ct", adTag);
    else if (source) url.searchParams.set("ct", (source + "_" + own).slice(0, MAX));
    a.href = url.toString();
  }

  function onClick(e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || (e.type === "auxclick" && e.button !== 1)) return;
    var place = a.closest("[data-place]");
    place = place ? place.dataset.place : "page";
    if (isStore(a)) {
      tag(a);
      var id = (a.pathname.match(/id(\d+)/) || [])[1];
      track("store_click", { game: GAMES[id] || "unknown", place: place });
    } else if (a.dataset.game) {
      track("play_click", { game: a.dataset.game, place: place });
    } else if (a.hostname === "www.thegamerscene.news") {
      if (source) {
        var url = new URL(a.href);
        url.searchParams.set("utm_term", source); // so a signup can be traced to the first post or ad
        a.href = url.toString();
      }
      track("newsletter_click", { place: place });
    } else if (a.dataset.page) {
      track("game_page_click", { game: a.dataset.page, place: place });
    }
  }
  // Capture phase, so the link is tagged before the browser follows it. Also covers links added later.
  document.addEventListener("click", onClick, true);
  document.addEventListener("auxclick", onClick, true);

  function tagAll() { document.querySelectorAll("a[href]").forEach(tag); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tagAll);
  else tagAll();
})();
