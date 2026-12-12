/* NEON GRID: the Director's Desk space. An endless floor of icy tiles rolling toward you, mirrored as a ceiling,
   meeting at a glowing horizon like the last light of a sunset. Used in: DIRECTORS-DESK splash, SOUND-IN-SPACE.

   HOW TO USE
   <div class="ovi-space" aria-hidden="true"><canvas></canvas><div class="hz"></div></div>
   <link rel="stylesheet" href="neon-grid.css">  <script src="neon-grid.js" defer></script>
   Optional: give any element data-horizon and the horizon runs through its centre (in SOUND-IN-SPACE: the listening circle).
   Other drawings can ride on it: set window.OVI_GRID_OVERLAY = function(ctx, W, H, horizonY, ms){ ... } */
(function () {
  "use strict";
  var wrap = document.querySelector(".ovi-space"); if (!wrap) return;
  var cv = wrap.querySelector("canvas"), gx = cv.getContext("2d"), hzl = wrap.querySelector(".hz");
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, DPR = 1, W = 0, H = 0, HZ = 0;
  function fit() {
    DPR = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    var a = document.querySelector("[data-horizon]"), r = a ? a.getBoundingClientRect() : null;
    HZ = Math.round(r && r.height ? r.top + r.height / 2 : H / 2);
    if (hzl) hzl.style.top = HZ + "px";
    cv.width = W * DPR; cv.height = H * DPR;
  }
  function draw(ms) {
    gx.setTransform(DPR, 0, 0, DPR, 0, 0); gx.clearRect(0, 0, W, H);
    var cx = W / 2, hz = HZ, deep = Math.max(H - hz, hz); if (deep < 8) return;
    var f = deep, sq = 91 / deep, ph = still ? 0 : (ms / 2600) % 1; gx.lineWidth = 1.3;
    function line(x1, y1, x2, y2, a) {
      gx.strokeStyle = "rgba(170,235,255," + Math.min(1, a * 1.7).toFixed(3) + ")"; gx.beginPath(); gx.moveTo(x1, y1); gx.lineTo(x2, y2); gx.stroke();
      gx.strokeStyle = "rgba(170,235,255," + Math.min(1, a * 1.7 * .6).toFixed(3) + ")"; gx.beginPath(); gx.moveTo(x1, 2 * hz - y1); gx.lineTo(x2, 2 * hz - y2); gx.stroke();
    }
    for (var k = -160; k <= 160; k++) { var X = k * sq; line(cx, hz, cx + f * X / .5, hz + f / .5, .34); }
    for (var n = 0; n < 400; n++) {
      var Z = 1 + (n - ph) * sq; if (Z <= .05) continue; var y = hz + f / Z; if (y > H + 2 && 2 * hz - y < -2) continue; if (y - hz < .7) break;
      line(0, y, W, y, Math.min(.5, (y - hz) / deep * 1.2));
    }
    // the horizon glows: pale light where floor and sky meet
    var d = Math.min(deep, 110), dn = gx.createLinearGradient(0, hz, 0, hz + d), up = gx.createLinearGradient(0, hz, 0, hz - d);
    [dn, up].forEach(function (g) { g.addColorStop(0, "rgba(225,244,255,.42)"); g.addColorStop(.22, "rgba(160,220,255,.16)"); g.addColorStop(.6, "rgba(90,170,255,.05)"); g.addColorStop(1, "rgba(0,0,0,0)"); });
    gx.fillStyle = dn; gx.fillRect(0, hz, W, d); gx.fillStyle = up; gx.fillRect(0, hz - d, W, d);
    if (typeof window.OVI_GRID_OVERLAY === "function") window.OVI_GRID_OVERLAY(gx, W, H, hz, ms);
  }
  function tick(now) { draw(now); requestAnimationFrame(tick); }
  fit(); addEventListener("resize", fit); requestAnimationFrame(tick);
})();
