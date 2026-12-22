// Applies the saved theme before first paint so the pre-rendered home hero
// does not flash light for visitors who chose dark or the green accent.
// The build puts this inside each page and adds its hash to the CSP
// (scripts/prerender.mjs).
// Keep in sync with the theme effects in src/components/Layout.tsx.
(function () {
  try {
    var root = document.documentElement;
    if (localStorage.getItem("theme") === "dark") root.classList.add("dark");
    if (localStorage.getItem("themeColor") === "green") {
      root.style.setProperty("--primary", "142 69% 58%");
      root.style.setProperty("--primary-foreground", "355 7% 97%");
      root.classList.add("theme-green");
    } else {
      root.style.setProperty("--primary", "217.2 91.2% 59.8%");
      root.style.setProperty("--primary-foreground", "222.2 84% 4.9%");
      root.classList.add("theme-blue");
    }
  } catch (e) {
    /* storage unavailable: keep defaults */
  }
})();
