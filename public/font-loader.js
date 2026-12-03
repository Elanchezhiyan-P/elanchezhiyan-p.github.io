// Loads Google Fonts without blocking first paint. External file (not an inline
// onload handler) so the CSP does not need 'unsafe-inline' for scripts.
(function () {
  var l = document.createElement("link");
  l.rel = "stylesheet";
  l.href =
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap";
  document.head.appendChild(l);
})();
