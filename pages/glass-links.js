/* GLASS ARROW LINKS: adds the glass tag shape to every link in a .rows list. Load after page-stage.js (it holds the glass fill). */
(function () {
  function run() { document.querySelectorAll(".rows a").forEach(function (a) { if (a.querySelector(".shape")) return;
    a.insertAdjacentHTML("afterbegin", '<svg class="shape" viewBox="0 0 880 70" preserveAspectRatio="none" aria-hidden="true"><path d="M1 1H842L879 35L842 69H1Z"/></svg>'); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
