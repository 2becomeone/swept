/* Live project counters for the Swept homepage.
 * - Downloads, stars, latest release: GitHub public API (no auth needed).
 * - Page views: own Cloudflare Worker /stats endpoint (KV-backed).
 * Everything degrades silently — a failed fetch just leaves the placeholder. */
(function () {
  "use strict";

  var WORKER = "https://swept-license-delivery.g72gjskh7p.workers.dev";
  var REPO_API = "https://api.github.com/repos/2becomeone/swept";
  var RELEASES_API = "https://api.github.com/repos/2becomeone/swept/releases?per_page=100";
  var GH_HEADERS = { Accept: "application/vnd.github+json" };
  var numFmt = new Intl.NumberFormat("en-US");

  function setStat(name, text) {
    document.querySelectorAll('[data-stat="' + name + '"]').forEach(function (el) {
      el.textContent = text;
    });
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  /* One counted view per browser session — refreshes don't inflate it. */
  function countView() {
    try {
      if (window.sessionStorage && sessionStorage.getItem("swept_view_counted")) return;
      if (window.sessionStorage) sessionStorage.setItem("swept_view_counted", "1");
    } catch (e) { /* storage blocked — count anyway, once per page load */ }
    fetch(WORKER + "/stats", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && typeof d.views === "number") setStat("views", numFmt.format(d.views));
      })
      .catch(function () { /* worker unreachable — leave placeholder */ });
  }

  function loadGitHub() {
    fetch(REPO_API, { headers: GH_HEADERS })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (repo) {
        if (repo && typeof repo.stargazers_count === "number") {
          setStat("stars", numFmt.format(repo.stargazers_count));
        }
      })
      .catch(function () {});

    fetch(RELEASES_API, { headers: GH_HEADERS })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (releases) {
        if (!Array.isArray(releases)) return;
        var downloads = 0;
        releases.forEach(function (rel) {
          (rel.assets || []).forEach(function (a) {
            downloads += a.download_count || 0;
          });
        });
        setStat("downloads", numFmt.format(downloads));

        var latest = releases.filter(function (r) { return r.tag_name; })[0];
        if (latest) {
          setStat("latest", latest.tag_name);
          var d = latest.published_at ? new Date(latest.published_at) : null;
          if (d && !isNaN(d.getTime())) {
            setText("stat-latest-date", d.toLocaleDateString("en-US", {
              month: "short", day: "numeric", year: "numeric"
            }));
          }
        }
      })
      .catch(function () {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { countView(); loadGitHub(); });
  } else {
    countView();
    loadGitHub();
  }
})();
