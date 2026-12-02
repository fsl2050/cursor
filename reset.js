// Runs before the app: "?demo&reset" clears saved data so the demo tour starts clean.
// Kept in its own file because the page's Content-Security-Policy (script-src 'self')
// blocks inline scripts, so this code never ran when it was inline in index.html.
(function () {
  var p = new URLSearchParams(location.search);
  if (p.has("demo") && p.has("reset")) {
    ["roommate-arbiter-v5", "roommate-arbiter-checkin", "roommate-arbiter-v4", "roommate-arbiter-v3", "roommate-arbiter-v2", "roommate-arbiter-v1"].forEach(function (k) {
      localStorage.removeItem(k);
    });
  }
})();
