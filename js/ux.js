/* UX: frosted navbar on scroll + back-to-top button. Vanilla JS. */
(function () {
  "use strict";
  function init() {
    var nav = document.getElementById("ftco-navbar");

    var toTop = document.createElement("button");
    toTop.id = "to-top";
    toTop.setAttribute("aria-label", "Back to top");
    toTop.innerHTML = "&#8593;";
    document.body.appendChild(toTop);
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (nav) nav.classList.toggle("scrolled", y > 80);
      toTop.classList.toggle("show", y > 500);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
