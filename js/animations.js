/* Motion & micro-interactions: scroll progress, typewriter, reveal-on-scroll.
   Vanilla JS. Content stays visible if JS is disabled (reveal only hides
   once body.js-anim is added by this script). Remove to revert. */
(function () {
  "use strict";

  function init() {
    document.body.classList.add("js-anim");

    /* 1) Scroll progress bar */
    var bar = document.createElement("div");
    bar.id = "scroll-progress";
    document.body.appendChild(bar);
    function onScroll() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* 2) Typewriter for the hero role */
    var el = document.getElementById("typed-role");
    if (el) {
      var phrases = [
        "A Software Engineer",
        "an Angular Developer",
        "a Node.js Developer",
        "a Full-Stack Engineer",
      ];
      var pi = 0, ci = 0, deleting = false;
      el.textContent = "";
      function tick() {
        var full = phrases[pi];
        if (!deleting) {
          ci++;
          if (ci === full.length) { deleting = true; el.textContent = full; setTimeout(tick, 1500); return; }
        } else {
          ci--;
          if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
        }
        el.textContent = full.substring(0, ci);
        setTimeout(tick, deleting ? 45 : 85);
      }
      setTimeout(tick, 600);
    }

    /* 3) Reveal-on-scroll + staggered skill pills */
    var targets = [].slice.call(
      document.querySelectorAll(
        ".skill-card, #projects-section .ent-card, .contact-info .box"
      )
    );
    targets.forEach(function (t) { t.setAttribute("data-anim", ""); });

    var pills = [].slice.call(document.querySelectorAll(".skill-pill"));

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.add("in");
            if (e.target.classList.contains("skill-card")) {
              var ps = e.target.querySelectorAll(".skill-pill");
              [].forEach.call(ps, function (p, i) {
                p.style.transitionDelay = i * 65 + "ms";
                p.classList.add("in");
              });
            }
            io.unobserve(e.target);
          });
        },
        { threshold: 0.15 }
      );
      targets.forEach(function (t) { io.observe(t); });
    } else {
      targets.forEach(function (t) { t.classList.add("in"); });
      pills.forEach(function (p) { p.classList.add("in"); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
