/* DOOR NUMBERS: puts the big outlined number on every page marked class="page door", counting pages in order (01, 02...).
   USE: <script src="pages/door-numbers.js"></script> after the pages. */
(function () {
  function run() { document.querySelectorAll(".ovi-stage").forEach(function (st) {
    st.querySelectorAll(":scope > .page").forEach(function (p, k) { if (!p.classList.contains("door") || p.querySelector(".bignum")) return;
      var d = document.createElement("div"); d.className = "bignum"; d.setAttribute("aria-hidden", "true"); d.textContent = String(k + 1).padStart(2, "0"); p.insertBefore(d, p.firstChild); }); }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
