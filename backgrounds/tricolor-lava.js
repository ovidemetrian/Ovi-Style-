/* TRICOLOR LAVA: the Romanian lava lamp from MAKE-IT-WAVE. Nine soft blobs, three red, three yellow, three blue,
   drifting on their own slow paths and melting into each other. Where one colour crowds together it glows full;
   at the edges it sinks to dark, so red runs from deep wine to bright flag red.

   HOW TO USE
   <canvas class="ovi-lava" aria-hidden="true"></canvas>   (full screen, behind everything)
   <style>.ovi-lava{position:fixed;inset:0;width:100%;height:100%;z-index:0}</style>
   <script src="tricolor-lava.js" defer></script>
   Optional pulse with the music: set window.OVI_LAVA_PULSE to a number 0..1 (e.g. the bass level) every frame. */
(function () {
  "use strict";
  var cv = document.querySelector("canvas.ovi-lava"); if (!cv) return;
  var cx = cv.getContext("2d"), TAU = Math.PI * 2;
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  var TRI = [[206, 17, 38], [252, 209, 22], [18, 64, 190]], DEEP = [[60, 0, 12], [90, 60, 0], [0, 12, 60]];
  var LB = Array.from({ length: 9 }, function (_, i) { return { c: i % 3, a: .07 + rnd(i + 31) * .09, b: .06 + rnd(i + 57) * .1, p: rnd(i + 5) * TAU, q: rnd(i + 77) * TAU, r: .2 + rnd(i + 13) * .12 }; });
  var L = null;
  function frame(ms) {
    var w = cv.width = innerWidth, h = cv.height = innerHeight, t = ms / 1000;
    var lw = Math.round(w >= h ? 192 : 192 * w / h), lh = Math.round(w >= h ? 192 * h / w : 192);   // worked out small, smoothed up: soft edges
    if (!L || L.w !== lw || L.h !== lh) { var c = document.createElement("canvas"); c.width = lw; c.height = lh; L = { w: lw, h: lh, c: c, x: c.getContext("2d") }; L.img = L.x.createImageData(lw, lh); }
    var d = L.img.data, asp = lw / lh, pulse = 1 + (window.OVI_LAVA_PULSE || 0) * .25;
    var B = LB.map(function (o) { return { c: o.c, x: (.5 + .45 * Math.sin(t * o.a + o.p) * Math.cos(t * o.a * .37 + o.q)) * asp, y: .5 + .45 * Math.sin(t * o.b + o.q), rr: Math.pow(o.r * pulse, 2) }; });
    var F = [0, 0, 0];
    for (var y = 0, k = 0; y < lh; y++) for (var x = 0; x < lw; x++, k += 4) {
      var px = x / lh, py = y / lh; F[0] = F[1] = F[2] = 0;
      for (var j = 0; j < B.length; j++) { var o = B[j], dx = px - o.x, dy = py - o.y; F[o.c] += o.rr / (dx * dx + dy * dy + .002); }
      var p0 = Math.pow(F[0], 4), p1 = Math.pow(F[1], 4), p2 = Math.pow(F[2], 4), ps = p0 + p1 + p2 + 1e-9, m = Math.max(F[0], F[1], F[2]);
      var I = Math.min(1, Math.max(0, (m - .5) / 1.6)), e = I * I * (3 - 2 * I), r = 0, g = 0, bl = 0;
      for (var cc = 0; cc < 3; cc++) { var wgt = (cc === 0 ? p0 : cc === 1 ? p1 : p2) / ps, T = TRI[cc], D = DEEP[cc];
        r += wgt * (D[0] + (T[0] - D[0]) * e); g += wgt * (D[1] + (T[1] - D[1]) * e); bl += wgt * (D[2] + (T[2] - D[2]) * e); }
      var dark = .15 + .85 * Math.min(1, m / .9);
      d[k] = r * dark; d[k + 1] = g * dark; d[k + 2] = bl * dark; d[k + 3] = 255;
    }
    L.x.putImageData(L.img, 0, 0);
    cx.imageSmoothingEnabled = true; cx.imageSmoothingQuality = "high"; cx.drawImage(L.c, 0, 0, w, h);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
