/* Dark / light theme toggle. Default dark; preference saved in localStorage.
   The early inline script in <head> applies the saved theme to avoid FOUC;
   this wires the toggle button and keeps the icon in sync. */
(function () {
  "use strict";
  function getTheme() {
    try { return localStorage.getItem("theme") || "dark"; } catch (e) { return "dark"; }
  }
  function apply(theme) {
    var root = document.documentElement;
    if (theme === "light") root.classList.add("light");
    else root.classList.remove("light");
    var ico = document.getElementById("theme-ico");
    if (ico) ico.textContent = theme === "light" ? "☀️" : "🌙";
  }
  function init() {
    apply(getTheme());
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var next = getTheme() === "light" ? "dark" : "light";
      try { localStorage.setItem("theme", next); } catch (err) {}
      apply(next);
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
