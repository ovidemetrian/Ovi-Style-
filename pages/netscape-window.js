/* NETSCAPE WINDOW: builds the NoEscape Navigator frame inside a PAGE STAGE and keeps it in step with the pages.
   USE: <div class="ovi-stage" data-window="PORTFOLIO" data-scheme="portfolio://ovi/" data-home="cover" data-map="map"> ... </div>
        <script src="pages/page-stage.js"></script> <script src="pages/netscape-window.js"></script>
   data-window = the title after the dash · data-scheme = start of the Location line · data-home / data-map = page ids for Home and Map (and the throbber). */
(function () {
  "use strict";
  function tag(d) { return '<svg class="shape" viewBox="0 0 160 46" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var BOX = "M1 1H159V45H1Z", actx = null;
  function buzz() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); var t = actx.currentTime;
    [[196, 0, .28], [147, .3, .55]].forEach(function (n) { var o = actx.createOscillator(), g = actx.createGain(); o.type = "square"; o.frequency.setValueAtTime(n[0], t + n[1]);
      o.frequency.linearRampToValueAtTime(n[0] * .94, t + n[1] + n[2]); g.gain.setValueAtTime(.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(.18, t + n[1] + .02);
      g.gain.setValueAtTime(.18, t + n[1] + n[2] - .05); g.gain.exponentialRampToValueAtTime(.0001, t + n[1] + n[2]); o.connect(g); g.connect(actx.destination); o.start(t + n[1]); o.stop(t + n[1] + n[2] + .02); }); } catch (e) {} }
  function init(st) {
    var title = st.dataset.window || "PORTFOLIO", scheme = st.dataset.scheme || "ovi://", home = st.dataset.home || "", map = st.dataset.map || "";
    var top = document.createElement("header"); top.className = "ovi-top";
    top.innerHTML = '<div class="tbar"><span class="nico" aria-hidden="true">N</span><span class="wt">N<span class="melt"><span class="a">et</span><span class="b">oE</span></span>scape Navigator <span class="sep">—</span> ' + title + '</span>' +
      '<span class="wbtns"><button class="wb" data-w="min" aria-label="Minimize"><svg viewBox="0 0 12 12"><path d="M2 9.5h6.5"/></svg></button><button class="wb" data-w="max" aria-label="Maximize"><svg viewBox="0 0 12 12"><path d="M2 2.5h8v7.5H2z M2 3.5h8"/></svg></button><button class="wb wx" data-w="close" aria-label="Close"><svg viewBox="0 0 12 12"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"/></svg></button></span></div>' +
      '<nav class="tools"><button class="rl">' + tag(BOX) + 'Reload</button>' + (home ? '<button data-go="' + home + '">' + tag(BOX) + 'Home</button>' : '') + (map ? '<button data-go="' + map + '">' + tag(BOX) + 'Map</button>' : '') + '</nav>' +
      '<div class="loc"><span class="ll">Location:</span><span class="lf"></span><b class="count"></b></div>' +
      '<a class="throb"' + (map ? ' data-go="' + map + '"' : '') + ' aria-label="NoEscape Navigator"><span class="met"></span><span class="met"></span><span class="met"></span><span class="N">N</span><span class="hz"></span></a>';
    st.insertBefore(top, st.firstChild); st.classList.add("has-window");
    var lf = top.querySelector(".lf"), count = top.querySelector(".count"), throb = top.querySelector(".throb");
    function paint(d) { if (!d) return; var nn = String(d.n + 1).padStart(2, "0"); lf.textContent = scheme + nn + "-" + d.id; count.textContent = nn + " / " + String(d.total).padStart(2, "0");
      throb.classList.remove("busy"); void throb.offsetWidth; throb.classList.add("busy"); }
    st.addEventListener("ovi-page", function (e) { paint(e.detail); }); paint(st.oviCurrent);
    top.querySelector(".rl").addEventListener("click", function () { if (st.oviStage) st.oviStage.reload(); paint(st.oviCurrent); });
    top.querySelectorAll(".wb").forEach(function (b) { b.addEventListener("click", function (e) { e.stopPropagation();
      var k = b.dataset.w === "close" ? "glitch" : "shake"; st.classList.remove("glitch", "shake"); void st.offsetWidth; st.classList.add(k);
      if (k === "glitch") { buzz(); if (navigator.vibrate) navigator.vibrate([120, 60, 220]); } setTimeout(function () { st.classList.remove(k); }, 950); }); });
    setInterval(function () { top.classList.toggle("melted"); }, 3800);
  }
  function boot() { document.querySelectorAll(".ovi-stage[data-window]").forEach(init); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
