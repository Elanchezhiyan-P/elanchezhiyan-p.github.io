// Microsoft Clarity, deferred until the visitor interacts (or 10s pass) so it
// never competes with first load: less main-thread work, and no third-party
// cookies set during the initial page load.
(function (c, l, a, r, i) {
  var started = false;
  function start() {
    if (started) return;
    started = true;
    ["pointerdown", "keydown", "scroll", "touchstart"].forEach(function (e) {
      window.removeEventListener(e, start);
    });
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    var t = l.createElement(r);
    t.async = 1;
    t.src = "https://www.clarity.ms/tag/" + i + "?ref=bwt";
    var y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  }
  ["pointerdown", "keydown", "scroll", "touchstart"].forEach(function (e) {
    window.addEventListener(e, start, { passive: true, once: true });
  });
  setTimeout(start, 10000);
})(window, document, "clarity", "script", "wavpr2530j");
