/* Pointer spotlight: a soft gradient glow that trails the mouse.
   Native cursor stays normal. Mouse-only. Vanilla JS. */
(function () {
  "use strict";
  if (!window.matchMedia || !window.matchMedia("(pointer: fine)").matches) return;

  function init() {
    var glow = document.createElement("div");
    glow.id = "cursor-glow";
    document.body.appendChild(glow);

    var mx = window.innerWidth / 2, my = window.innerHeight / 2;
    var gx = mx, gy = my, shown = false;
    var HALF = 180; // half of the 360px glow

    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (!shown) { glow.style.opacity = 1; shown = true; }
    });

    (function loop() {
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      glow.style.transform = "translate(" + (gx - HALF) + "px," + (gy - HALF) + "px)";
      requestAnimationFrame(loop);
    })();

    document.addEventListener("mouseleave", function () { glow.style.opacity = 0; });
    document.addEventListener("mouseenter", function () { glow.style.opacity = 1; });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
