/* PAGE STAGE: page to page inside the square. From: PORTFOLIO.
   MARKUP
   <div class="ovi-stage">
     <section class="page" id="one">...</section>  <section class="page" id="two">...</section>
     <footer class="ovi-bot"><button class="prev">BACK</button><div class="tag">MADE BY OVI</div><button class="next">NEXT</button></footer>
   </div>
   <script src="pages/page-stage.js"></script>
   Any element with data-go="pageid" jumps to that page; add data-warp="1" for the portal spin.
   It wraps round both ways (last page -> first, first -> last): a Möbius loop. #pageid in the address opens that page.
   Listen for page changes:  stage.addEventListener('ovi-page', e => e.detail = {n, id, total}) */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  function defs() {   // the glass fill all glass shapes use
    if (document.getElementById("ovi-glassfill")) return;
    var s = document.createElementNS(NS, "svg"); s.setAttribute("width", "0"); s.setAttribute("height", "0"); s.setAttribute("aria-hidden", "true"); s.style.position = "absolute";
    s.innerHTML = '<defs><linearGradient id="ovi-glassfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient></defs>';
    document.body.appendChild(s);
  }
  function shape(d) { return '<svg class="shape" viewBox="0 0 250 90" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function init(st) {
    defs();
    var pages = [].slice.call(st.querySelectorAll(":scope > .page")), ids = pages.map(function (p) { return p.id; }), cur = -1, last = pages.length - 1;
    var prev = st.querySelector(".ovi-bot .prev"), next = st.querySelector(".ovi-bot .next");
    if (prev && !prev.querySelector(".shape")) prev.insertAdjacentHTML("afterbegin", shape("M249 1H38L1 45L38 89H249Z"));
    if (next && !next.querySelector(".shape")) next.insertAdjacentHTML("afterbegin", shape("M1 1H212L249 45L212 89H1Z"));
    function show(n, how) {
      if (n < 0 || n > last || n === cur) return;
      var p = pages[n]; p.classList.remove("from-right", "from-left", "warp"); p.classList.add(how === "warp" ? "warp" : n > cur ? "from-right" : "from-left");
      void p.offsetWidth; if (cur >= 0) pages[cur].classList.remove("on"); p.classList.add("on"); p.classList.remove("from-right", "from-left", "warp");
      cur = n; if (ids[n] && location.hash !== "#" + ids[n]) history.replaceState(null, "", "#" + ids[n]);
      st.oviCurrent = { n: n, id: ids[n], total: pages.length }; st.dispatchEvent(new CustomEvent("ovi-page", { detail: st.oviCurrent }));
    }
    function fwd() { show(cur === last ? 0 : cur + 1); }
    function back() { show(cur === 0 ? last : cur - 1); }
    function go(id, how) { var n = ids.indexOf(id); if (n > -1) show(n, how); }
    if (next) next.addEventListener("click", fwd); if (prev) prev.addEventListener("click", back);
    st.addEventListener("click", function (e) { var a = e.target.closest("[data-go]"); if (!a || !st.contains(a)) return; e.preventDefault(); go(a.dataset.go, a.dataset.warp ? "warp" : null); });
    document.addEventListener("keydown", function (e) {
      if (/input|textarea/i.test(e.target.tagName)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); fwd(); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); back(); }
    });
    var sx = null, sy = 0;
    st.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    st.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) { dx < 0 ? fwd() : back(); } sx = null; }, { passive: true });
    addEventListener("hashchange", function () { go(location.hash.slice(1)); });
    st.oviStage = { go: go, fwd: fwd, back: back, reload: function () { var p = pages[cur]; p.classList.remove("on"); void p.offsetWidth; p.classList.add("on"); } };
    var start = ids.indexOf(location.hash.slice(1)); show(start > -1 ? start : 0);
  }
  function boot() { document.querySelectorAll(".ovi-stage").forEach(init); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
